// Viburency service worker. Existing USD storage keys remain compatible.
// Firefox has no importScripts here: its manifest lists these files as background scripts instead
if (typeof importScripts === 'function') importScripts('shared/crypto-currencies.js', 'shared/commodity-currencies.js');
const API_BASE = 'https://api.frankfurter.dev/v1';
const API_FALLBACK = 'https://api.frankfurter.app';
const COINGECKO_API = 'https://api.coingecko.com/api/v3';
const XAUS_SPOT_API = 'https://xaus.com/api/v1/spot';
const CACHE_TTL_MS = 60 * 60 * 1000;
const FALLBACK_LATEST_RATE = 0.02035;
const inFlightRates = new Map();
let cacheWriteQueue = Promise.resolve();

const DEFAULT_CURRENCIES = {
  AUD: 'Australian Dollar', BRL: 'Brazilian Real', CAD: 'Canadian Dollar', CHF: 'Swiss Franc',
  CNY: 'Chinese Renminbi Yuan', CZK: 'Czech Koruna', DKK: 'Danish Krone', EUR: 'Euro',
  GBP: 'British Pound', HKD: 'Hong Kong Dollar', HUF: 'Hungarian Forint', IDR: 'Indonesian Rupiah',
  ILS: 'Israeli New Shekel', INR: 'Indian Rupee', ISK: 'Icelandic Króna', JPY: 'Japanese Yen',
  KRW: 'South Korean Won', MXN: 'Mexican Peso', MYR: 'Malaysian Ringgit', NOK: 'Norwegian Krone',
  NZD: 'New Zealand Dollar', PHP: 'Philippine Peso', PLN: 'Polish Złoty', RON: 'Romanian Leu',
  SEK: 'Swedish Krona', SGD: 'Singapore Dollar', THB: 'Thai Baht', TRY: 'Turkish Lira',
  USD: 'United States Dollar', ZAR: 'South African Rand'
};
const CURRENCIES_CACHE_TTL_MS = 24 * 60 * 60 * 1000;

function normalizeCurrency(currency, fallback = 'USD') {
  if (typeof currency === 'string') {
    const upper = currency.trim().toUpperCase();
    if (/^[A-Z]{3}$/.test(upper)) return upper;
  }
  return fallback;
}

function rateKeys(currency, base = 'TRY') {
  if (base === 'TRY') {
    const suffix = currency === 'USD' ? '' : currency;
    return {
      rate: `latestRate${suffix}`, date: `latestRateDate${suffix}`,
      time: `latestRateTime${suffix}`, history: `historicalRates${suffix}`
    };
  }
  const pair = `${base}_${currency}`;
  return {
    rate: `latestRate_${pair}`, date: `latestRateDate_${pair}`,
    time: `latestRateTime_${pair}`, history: `historicalRates_${pair}`
  };
}

chrome.runtime.onInstalled.addListener(async () => {
  const settings = await chrome.storage.local.get(['enabled', 'displayMode', 'decimals', 'sourceCurrency', 'targetCurrency']);
  const defaults = {};
  if (typeof settings.enabled === 'undefined') defaults.enabled = true;
  if (!settings.displayMode) defaults.displayMode = 'replace';
  if (typeof settings.decimals === 'undefined') defaults.decimals = 2;
  if (!/^[A-Z]{3}$/.test(settings.sourceCurrency || '')) defaults.sourceCurrency = 'TRY';
  if (!/^[A-Z]{3}$/.test(settings.targetCurrency || '')) defaults.targetCurrency = 'USD';
  if (Object.keys(defaults).length) await chrome.storage.local.set(defaults);
  await chrome.alarms.create('refresh_latest_rate', { periodInMinutes: 60 });
  await fetchAndCacheLatestRate(normalizeCurrency(settings.targetCurrency), normalizeCurrency(settings.sourceCurrency, 'TRY'));
});

chrome.alarms.onAlarm.addListener(async alarm => {
  if (alarm.name === 'refresh_latest_rate') {
    const { sourceCurrency, targetCurrency } = await chrome.storage.local.get(['sourceCurrency', 'targetCurrency']);
    await fetchAndCacheLatestRate(normalizeCurrency(targetCurrency), normalizeCurrency(sourceCurrency, 'TRY'));
  }
});

async function getCurrencies() {
  const cached = await chrome.storage.local.get(['supportedCurrencies', 'supportedCurrenciesTime']);
  if (cached.supportedCurrencies && cached.supportedCurrenciesTime &&
      Date.now() - cached.supportedCurrenciesTime < CURRENCIES_CACHE_TTL_MS) {
    return { ...cached.supportedCurrencies, ...cryptoNameMap(), ...commodityNameMap() };
  }
  for (const base of [API_BASE, API_FALLBACK]) {
    try {
      const response = await fetch(`${base}/currencies`);
      if (!response.ok) throw new Error(`HTTP error ${response.status}`);
      const data = await response.json();
      if (data && typeof data === 'object' && Object.keys(data).length > 0) {
        await chrome.storage.local.set({ supportedCurrencies: data, supportedCurrenciesTime: Date.now() });
        return { ...data, ...cryptoNameMap(), ...commodityNameMap() };
      }
    } catch (error) {
      // Try next host or fall back to built-in list
    }
  }
  return { ...(cached.supportedCurrencies || DEFAULT_CURRENCIES), ...cryptoNameMap(), ...commodityNameMap() };
}

// CoinGecko returns the price of one coin in a vs currency (fiat code or coin id, lowercase).
// Latest uses /simple/price; a past date uses /coins/{id}/history, which needs dd-mm-yyyy.
async function fetchCryptoPrice(code, vs, dateStr) {
  const coin = CRYPTO_CURRENCIES[code];
  const vsKey = vs.toLowerCase();
  let url;
  if (dateStr === 'latest') {
    url = `${COINGECKO_API}/simple/price?ids=${coin.id}&vs_currencies=${vsKey}`;
  } else {
    const [y, m, d] = dateStr.split('-');
    url = `${COINGECKO_API}/coins/${coin.id}/history?date=${d}-${m}-${y}&localization=false`;
  }
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP error ${response.status}`);
  const data = await response.json();
  const price = dateStr === 'latest'
    ? data?.[coin.id]?.[vsKey]
    : data?.market_data?.current_price?.[vsKey];
  if (!Number.isFinite(price) || price <= 0) throw new Error(`Missing ${code} price in ${vs.toUpperCase()}`);
  return price;
}

// Rate means units of `currency` per 1 `base`, the same convention as the fiat rates.
async function fetchCryptoRate(date, currency, base) {
  const day = date === 'latest' ? new Date().toISOString().split('T')[0] : date;
  if (isCryptoCurrency(currency) && isCryptoCurrency(base)) {
    const basePrice = await fetchCryptoPrice(base, 'usd', date);
    const currencyPrice = await fetchCryptoPrice(currency, 'usd', date);
    return { rate: basePrice / currencyPrice, date: day };
  }
  if (isCryptoCurrency(currency)) {
    // Fiat base: price of one coin in fiat, inverted to fiat per coin
    const price = await fetchCryptoPrice(currency, base, date);
    return { rate: 1 / price, date: day };
  }
  const price = await fetchCryptoPrice(base, currency, date);
  return { rate: price, date: day };
}

// XAUS quotes gold and silver per troy ounce in any supported currency. Silver is returned in USD,
// so it is converted with the fx_rate that the same response gives for the requested currency.
// Gram codes divide the ounce price by the grams in a troy ounce.
async function fetchCommodityPrice(code, vs) {
  const info = COMMODITY_CURRENCIES[code];
  const response = await fetch(`${XAUS_SPOT_API}?currency=${vs}&compact=1`);
  if (!response.ok) throw new Error(`HTTP error ${response.status}`);
  const data = await response.json();
  const perOunce = info.metal === 'XAU'
    ? data?.xau?.price
    : data?.silver_usd_oz * data?.fx_rate;
  const price = info.perGram ? perOunce / TROY_OUNCE_GRAMS : perOunce;
  if (!Number.isFinite(price) || price <= 0) throw new Error(`Missing ${code} price in ${vs}`);
  const date = (data.price_as_of || data.updated_at || '').slice(0, 10) || new Date().toISOString().split('T')[0];
  return { price, date };
}

// Rate means units of `currency` per 1 `base`, the same convention as the other rates.
// Only live prices are available, so historical dates throw and the caller falls back to the latest rate.
async function fetchCommodityRate(date, currency, base) {
  if (date !== 'latest') throw new Error('Historical commodity rates are not available');
  if (isCommodityCurrency(currency) && isCommodityCurrency(base)) {
    const basePrice = await fetchCommodityPrice(base, 'USD');
    const currencyPrice = await fetchCommodityPrice(currency, 'USD');
    return { rate: basePrice.price / currencyPrice.price, date: basePrice.date };
  }
  if (isCommodityCurrency(currency)) {
    // Fiat base: price of one ounce in fiat, inverted to ounces per unit of fiat
    const { price, date: priceDate } = await fetchCommodityPrice(currency, base);
    return { rate: 1 / price, date: priceDate };
  }
  const { price, date: priceDate } = await fetchCommodityPrice(base, currency);
  return { rate: price, date: priceDate };
}

async function fetchRate(date, currency, base = 'TRY') {
  if (currency === base) {
    return { rate: 1, date: new Date().toISOString().split('T')[0] };
  }
  if (isCommodityCurrency(currency) || isCommodityCurrency(base)) {
    return fetchCommodityRate(date, currency, base);
  }
  if (isCryptoCurrency(currency) || isCryptoCurrency(base)) {
    return fetchCryptoRate(date, currency, base);
  }
  let lastError;
  for (const host of [API_BASE, API_FALLBACK]) {
    try {
      const response = await fetch(`${host}/${date}?base=${base}&symbols=${currency}`);
      if (!response.ok) throw new Error(`HTTP error ${response.status}`);
      const data = await response.json();
      const rate = data?.rates?.[currency];
      if (!Number.isFinite(rate) || rate <= 0) throw new Error(`Missing ${currency} rate`);
      return { rate, date: data.date };
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

async function fetchAndCacheLatestRate(currency = 'USD', base = 'TRY') {
  currency = normalizeCurrency(currency);
  base = normalizeCurrency(base, 'TRY');
  const keys = rateKeys(currency, base);
  try {
    const fresh = await fetchRate('latest', currency, base);
    const timestamp = Date.now();
    await chrome.storage.local.set({ [keys.rate]: fresh.rate, [keys.date]: fresh.date, [keys.time]: timestamp });
    return { latestRate: fresh.rate, latestRateDate: fresh.date, latestRateTime: timestamp, currency, base };
  } catch (error) {
    console.warn(`[Viburency] Latest ${base}->${currency} rate unavailable:`, error);
  }
  const cached = await chrome.storage.local.get([keys.rate, keys.date, keys.time]);
  // Never relabel a USD rate as EUR. With no cache, leave prices unconverted.
  const rate = cached[keys.rate] || (base === 'TRY' && currency === 'USD' ? FALLBACK_LATEST_RATE : null);
  return {
    latestRate: rate, latestRateDate: cached[keys.date] || null,
    latestRateTime: cached[keys.time] || null, currency, base, isFallback: true
  };
}

async function getLatestRate(currency = 'USD', base = 'TRY') {
  currency = normalizeCurrency(currency);
  base = normalizeCurrency(base, 'TRY');
  const keys = rateKeys(currency, base);
  const cached = await chrome.storage.local.get([keys.rate, keys.date, keys.time]);
  if (cached[keys.rate] > 0 && cached[keys.time] && Date.now() - cached[keys.time] < CACHE_TTL_MS) {
    return { rate: cached[keys.rate], date: cached[keys.date], timestamp: cached[keys.time], currency, base };
  }
  const fresh = await fetchAndCacheLatestRate(currency, base);
  return { rate: fresh.latestRate, date: fresh.latestRateDate, timestamp: fresh.latestRateTime, currency, base, isFallback: fresh.isFallback };
}

function cacheHistoricalRate(key, date, rate) {
  const write = cacheWriteQueue.then(async () => {
    const cached = await chrome.storage.local.get(key);
    await chrome.storage.local.set({ [key]: { ...(cached[key] || {}), [date]: rate } });
  });
  cacheWriteQueue = write.catch(() => {});
  return write;
}

async function getHistoricalRate(dateStr, currency = 'USD', base = 'TRY') {
  currency = normalizeCurrency(currency);
  base = normalizeCurrency(base, 'TRY');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const today = new Date().toISOString().split('T')[0];
  if (dateStr > today) dateStr = today;
  const key = rateKeys(currency, base).history;
  const cached = await chrome.storage.local.get(key);
  if (typeof cached[key]?.[dateStr] === 'number') {
    return { date: dateStr, rate: cached[key][dateStr], currency, base, source: 'cache' };
  }
  const requestKey = `${base}:${currency}:${dateStr}`;
  if (inFlightRates.has(requestKey)) return inFlightRates.get(requestKey);
  const request = (async () => {
    try {
      const fresh = await fetchRate(dateStr, currency, base);
      await cacheHistoricalRate(key, dateStr, fresh.rate);
      return { date: dateStr, rate: fresh.rate, actualDate: fresh.date, currency, base, source: 'network' };
    } catch (error) {
      console.warn(`[Viburency] Historical ${base}->${currency} fetch failed for ${dateStr}:`, error);
      const latest = await getLatestRate(currency, base);
      return { date: dateStr, rate: latest.rate, currency, base, isFallback: true };
    }
  })();
  inFlightRates.set(requestKey, request);
  try { return await request; }
  finally { inFlightRates.delete(requestKey); }
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  (async () => {
    try {
      const currency = normalizeCurrency(message.currency);
      const base = normalizeCurrency(message.base, 'TRY');
      switch (message.type) {
        case 'GET_LATEST_RATE':
          sendResponse({ success: true, data: await getLatestRate(currency, base) });
          break;
        case 'FORCE_REFRESH_RATE':
          sendResponse({ success: true, data: await fetchAndCacheLatestRate(currency, base) });
          break;
        case 'GET_HISTORICAL_RATE':
          sendResponse({ success: true, data: await getHistoricalRate(message.date, currency, base) });
          break;
        case 'BATCH_GET_RATES': {
          const dates = [...new Set(Array.isArray(message.dates) ? message.dates : [])];
          const results = {};
          for (let i = 0; i < dates.length; i += 5) {
            await Promise.all(dates.slice(i, i + 5).map(async date => {
              const result = await getHistoricalRate(date, currency, base);
              if (result?.rate > 0) results[date] = result.rate;
            }));
          }
          sendResponse({ success: true, data: results });
          break;
        }
        case 'GET_CURRENCIES':
          sendResponse({ success: true, data: await getCurrencies() });
          break;
        case 'CLEAR_CACHE': {
          await cacheWriteQueue;
          const cleared = { historicalRates: {}, historicalRatesEUR: {} };
          for (const code of Object.keys(DEFAULT_CURRENCIES)) {
            if (code !== 'USD') cleared[`historicalRates${code}`] = {};
          }
          try {
            const all = await chrome.storage.local.get(null);
            for (const k of Object.keys(all || {})) {
              if (k.startsWith('historicalRates')) cleared[k] = {};
            }
          } catch {
            // Mock storage implementations that only accept array/string keys
          }
          await chrome.storage.local.set(cleared);
          sendResponse({ success: true });
          break;
        }
        case 'GET_CACHE_STATS': {
          const keys = rateKeys(currency, base);
          const cached = await chrome.storage.local.get([keys.history, keys.rate, keys.date, keys.time]);
          sendResponse({ success: true, data: {
            cachedHistoricalDatesCount: Object.keys(cached[keys.history] || {}).length,
            latestRate: cached[keys.rate], latestRateDate: cached[keys.date], latestRateTime: cached[keys.time], currency
          } });
          break;
        }
        default:
          sendResponse({ success: false, error: 'Unknown message type' });
      }
    } catch (error) {
      console.error('[Viburency] Error handling message:', error);
      sendResponse({ success: false, error: error.message });
    }
  })();
  return true;
});

// Popup controls with searchable multi-currency selection and bidirectional test.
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

document.addEventListener('DOMContentLoaded', async () => {
  const byId = id => document.getElementById(id);
  const toggleEnabled = byId('toggle-enabled');
  const currencyDropdown = byId('currency-dropdown');
  const currencyDropdownBtn = byId('currency-dropdown-btn');
  const currencyDropdownLabel = byId('currency-dropdown-label');
  const currencyDropdownPanel = byId('currency-dropdown-panel');
  const currencySearchInput = byId('currency-search-input');
  const currencyOptionsList = byId('currency-options-list');
  const selectDisplayMode = byId('select-display-mode');
  const selectDecimals = byId('select-decimals');
  const liveRateDisplay = byId('live-rate-display');
  const liveRateDate = byId('live-rate-date');
  const btnRefreshRate = byId('btn-refresh-rate');
  const cacheStatsText = byId('cache-stats-text');
  byId('extension-version').textContent = `v${chrome.runtime.getManifest().version}`;
  const testTryInput = byId('test-try-input');
  const testDateInput = byId('test-date-input');
  const btnSwapDirection = byId('btn-swap-direction');
  const btnSwapCurrencies = byId('btn-swap-currencies');
  const btnToggleSettings = byId('btn-toggle-settings');
  const btnReloadExtension = byId('btn-reload-extension');
  const settingsPanel = byId('settings-panel');
  const btnLanguage = byId('btn-language');
  const languagePanel = byId('language-panel');
  const languageSearch = byId('language-search-input');
  const languageOptions = byId('language-options');
  // Ignores case and accents, so "turkce" finds Türkçe
  const foldText = text => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  const filterLanguages = () => {
    const query = foldText(languageSearch.value.trim());
    let shown = 0;
    for (const option of languageOptions.children) {
      option.hidden = !option.dataset.search.includes(query);
      if (!option.hidden) shown++;
    }
    byId('language-no-match').hidden = shown > 0;
    languageOptions.scrollTop = 0;
  };
  languageSearch.addEventListener('input', filterLanguages);
  languageSearch.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing && languageSearch.value.trim()) {
      languageOptions.querySelector('.language-option:not([hidden])')?.click();
    }
  });
  let language = 'en';
  let t = createTranslator(language);
  const setLanguageListOpen = open => {
    languagePanel.classList.toggle('hidden', !open);
    btnLanguage.setAttribute('aria-expanded', String(open));
    if (!open) return;
    languageSearch.value = '';
    filterLanguages();
    const selected = languageOptions.querySelector('.selected');
    if (selected) languageOptions.scrollTop = selected.offsetTop - languageOptions.clientHeight / 2;
    languageSearch.focus({ preventScroll: true });
  };
  // Settings start collapsed every time the popup opens; the arrow under the rate card shows or hides them
  const setSettingsOpen = open => {
    settingsPanel.classList.toggle('hidden', !open);
    btnToggleSettings.classList.toggle('open', open);
    btnToggleSettings.setAttribute('aria-expanded', String(open));
    btnToggleSettings.title = t(open ? 'hideSettings' : 'showSettings');
    btnToggleSettings.setAttribute('aria-label', btnToggleSettings.title);
    // Reload sits beside the arrow only in the basic (collapsed) view
    btnReloadExtension.classList.toggle('hidden', open);
    btnLanguage.classList.toggle('hidden', open);
    if (open) setLanguageListOpen(false);
  };
  btnLanguage.addEventListener('click', () => setLanguageListOpen(languagePanel.classList.contains('hidden')));
  document.addEventListener('click', event => {
    if (!languagePanel.contains(event.target) && !btnLanguage.contains(event.target)) setLanguageListOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !languagePanel.classList.contains('hidden')) {
      event.preventDefault(); // otherwise Escape also closes the whole popup
      setLanguageListOpen(false);
      btnLanguage.focus();
    }
  });
  btnToggleSettings.addEventListener('click', () => setSettingsOpen(settingsPanel.classList.contains('hidden')));
  btnReloadExtension.addEventListener('click', () => chrome.runtime.reload());
  let refreshDetectedButtons = null; // set once the detected-currency banner is built
  const btnTestConvert = byId('btn-test-convert');
  const testResult = byId('test-result');
  const pinDelay = byId('pin-delay');
  const pinTrigger = byId('pin-trigger');
  const pinShortcut = byId('pin-shortcut');
  const shortcutHelp = byId('pin-shortcut-help');
  let shortcut = null;
  let sourceCurrency = 'TRY';
  let currency = 'USD';
  let currenciesMap = { ...DEFAULT_CURRENCIES, ...cryptoNameMap(), ...commodityNameMap() };
  let testDirection = 'to_target'; // 'to_target' (sourceCurrency -> currency) or 'to_source' (currency -> sourceCurrency)
  let resultVersion = 0;

  const getCurrencySymbol = (code = currency) => {
    try {
      const parts = new Intl.NumberFormat('en-US', { style: 'currency', currency: code }).formatToParts(0);
      return parts.find(p => p.type === 'currency')?.value || code;
    } catch {
      return code;
    }
  };
  const symbol = (code = currency) => getCurrencySymbol(code);
  const hasNonFiat = () => isNonFiatCurrency(sourceCurrency) || isNonFiatCurrency(currency);
  // Crypto and metal rates are often tiny or huge, so they show significant digits instead of fixed decimals
  const fmtRate = (value, fixedDigits) => hasNonFiat()
    ? value.toLocaleString('en-US', { maximumSignificantDigits: 6 })
    : value.toFixed(fixedDigits);
  // Fiat gets a symbol prefix (₺850), coins get a code suffix (850 BTC)
  const withCode = (text, code) => isNonFiatCurrency(code) ? `${text} ${code}` : `${symbol(code)}${text}`;
  const format = (amount, digits = 2, code = currency) => {
    const crypto = isNonFiatCurrency(code);
    try {
      return new Intl.NumberFormat('en-US', {
        style: 'currency', currency: code,
        minimumFractionDigits: crypto ? 2 : digits,
        maximumFractionDigits: crypto ? 8 : digits
      }).format(amount);
    } catch {
      return `${amount.toFixed(digits)} ${code}`;
    }
  };
  let displayNames = null; // localized currency names, for languages other than English
  const currencyName = code => {
    if (VIBURENCY_METALS[code]) return t(VIBURENCY_METALS[code]);
    const english = currenciesMap[code] || code;
    if (!displayNames || isCryptoCurrency(code)) return english;
    try {
      const name = displayNames.of(code);
      return name && name !== code ? name : english;
    } catch {
      return english;
    }
  };

  function applyLanguage() {
    document.documentElement.lang = language;
    for (const element of document.querySelectorAll('[data-i18n]')) element.textContent = t(element.dataset.i18n);
    for (const element of document.querySelectorAll('[data-i18n-title]')) element.title = t(element.dataset.i18nTitle);
    for (const element of document.querySelectorAll('[data-i18n-placeholder]')) element.placeholder = t(element.dataset.i18nPlaceholder);
    for (const element of document.querySelectorAll('[data-i18n-aria]')) element.setAttribute('aria-label', t(element.dataset.i18nAria));
    // Only the text blocks flip for right-to-left languages; the header and button row keep their places
    for (const element of [document.querySelector('.rate-card'), settingsPanel]) element.dir = textDirection(language);
    byId('source-currency-search-input').placeholder = t('searchCurrency', { examples: 'TRY, USD, €' });
    currencySearchInput.placeholder = t('searchCurrency', { examples: 'EUR, JPY, £' });
    btnToggleSettings.title = t(settingsPanel.classList.contains('hidden') ? 'showSettings' : 'hideSettings');
    btnToggleSettings.setAttribute('aria-label', btnToggleSettings.title);
    btnReloadExtension.title = t('reload');
    btnReloadExtension.setAttribute('aria-label', t('reload'));
    const current = VIBURENCY_LANGUAGES.find(([code]) => code === language)[1];
    btnLanguage.title = `${t('language')}: ${current}`;
    btnLanguage.setAttribute('aria-label', btnLanguage.title);
    languageOptions.setAttribute('aria-label', t('language'));
    languageSearch.placeholder = t('searchLanguage');
    languageSearch.setAttribute('aria-label', t('searchLanguage'));
    languageSearch.parentElement.dir = textDirection(language);
    byId('language-no-match').textContent = t('noLanguage');
    // A language is found by its own name, its code, its English name or its name in the current language
    const namers = [...new Set(['en', language])]
      .filter(code => Intl.DisplayNames.supportedLocalesOf([code]).length)
      .map(code => new Intl.DisplayNames([code], { type: 'language' }));
    languageOptions.replaceChildren(...VIBURENCY_LANGUAGES.map(([code, name]) => {
      const option = document.createElement('button');
      option.type = 'button';
      option.className = `language-option${code === language ? ' selected' : ''}`;
      option.setAttribute('role', 'option');
      option.setAttribute('aria-selected', String(code === language));
      // The name is isolated so right-to-left names keep the same "Name (CODE)" order as the rest
      const label = document.createElement('bdi');
      label.lang = code;
      label.textContent = name;
      option.append(label, ` (${languageTag(code)})`);
      option.dataset.search = foldText([code, languageTag(code), name, ...namers.map(namer => namer.of(code))].join('\n'));
      option.addEventListener('click', async () => {
        if (code === language) return setLanguageListOpen(false);
        await chrome.storage.local.set({ language: code });
        location.reload(); // reopening is the simplest way to redraw every label
      });
      return option;
    }));
  }

  const send = (type, extra = {}, selected = currency, base = sourceCurrency) =>
    chrome.runtime.sendMessage({ type, currency: selected, base, ...extra });

  function updateCurrencyLabels() {
    const fromSym = symbol(sourceCurrency);
    const toSym = symbol(currency);
    const fromName = currencyName(sourceCurrency);
    const toName = currencyName(currency);
    byId('source-currency-dropdown-label').textContent = `${sourceCurrency} — ${fromName} (${fromSym})`;
    currencyDropdownLabel.textContent = `${currency} — ${toName} (${toSym})`;
    document.querySelector('.logo-icon').textContent = `${fromSym}⇄${toSym}`;
    selectDisplayMode.options[0].textContent = t('replaceWith', { code: currency, sample: `${toSym}850` });
    selectDisplayMode.options[1].textContent = t('firstFormat', { code: sourceCurrency, sample: `${fromSym}100 (${toSym}850)` });
    selectDisplayMode.options[2].textContent = t('firstFormat', { code: currency, sample: `${toSym}850 (${fromSym}100)` });
    selectDecimals.options[0].textContent = t('twoDecimals', { sample: `${toSym}850.50` });
    selectDecimals.options[1].textContent = t('rounded', { sample: `${toSym}851` });
    updateTestDirectionUI();
  }

  function updateTestDirectionUI() {
    if (testDirection === 'to_source') {
      btnSwapDirection.textContent = `⇄ ${currency} → ${sourceCurrency}`;
      testTryInput.placeholder = t('priceIn', { code: currency });
      btnTestConvert.textContent = t('convertToCode', { code: sourceCurrency });
    } else {
      btnSwapDirection.textContent = `⇄ ${sourceCurrency} → ${currency}`;
      testTryInput.placeholder = t('priceIn', { code: sourceCurrency });
      btnTestConvert.textContent = t('convertToCode', { code: currency });
    }
  }

  function displayRateInfo(rate, date) {
    if (!(rate > 0)) {
      liveRateDisplay.textContent = t('rateUnavailable');
      liveRateDate.textContent = t('refreshRetry', { pair: `${sourceCurrency}/${currency}` });
      return;
    }
    liveRateDisplay.textContent = `1 ${currency} = ${fmtRate(1 / rate, 2)} ${sourceCurrency}`;
    liveRateDate.textContent = `1 ${sourceCurrency} = ${withCode(fmtRate(rate, 5), currency)} • ${date || t('cachedFallback')}`;
  }

  async function loadLiveRate(force = false) {
    const selected = currency;
    liveRateDisplay.textContent = t(force ? 'updating' : 'loading');
    try {
      const response = await send(force ? 'FORCE_REFRESH_RATE' : 'GET_LATEST_RATE', {}, selected);
      if (selected !== currency) return;
      if (!response?.success || !response.data) throw new Error('Rate unavailable');
      displayRateInfo(force ? response.data.latestRate : response.data.rate,
        force ? response.data.latestRateDate : response.data.date);
    } catch (error) {
      if (selected === currency) displayRateInfo(null);
    }
  }

  async function loadCacheStats() {
    const selected = currency;
    try {
      const response = await send('GET_CACHE_STATS', {}, selected);
      if (selected === currency) cacheStatsText.textContent = t('cachedDates', { count: response?.data?.cachedHistoricalDatesCount || 0 });
    } catch (error) {
      if (selected === currency) cacheStatsText.textContent = t('cachedDates', { count: 0 });
    }
  }

  testDateInput.max = new Date().toISOString().split('T')[0];
  const settings = await chrome.storage.local.get(['enabled', 'displayMode', 'decimals', 'sourceCurrency', 'targetCurrency', 'pinDelaySeconds', 'pinShortcut', 'autoDetect', 'hoverTooltip', 'theme', 'language']);
  language = resolveLanguage(settings.language, chrome.i18n?.getUILanguage?.() || navigator.language);
  t = createTranslator(language);
  try {
    // Only if the browser knows the language; otherwise it would silently use the system's language instead
    if (language !== 'en' && Intl.DisplayNames.supportedLocalesOf([language]).length) {
      displayNames = new Intl.DisplayNames([language], { type: 'currency' });
    }
  } catch { /* English names are used instead */ }
  applyLanguage();
  sourceCurrency = /^[A-Z]{3}$/.test(settings.sourceCurrency || '') ? settings.sourceCurrency : 'TRY';
  currency = /^[A-Z]{3}$/.test(settings.targetCurrency || '') ? settings.targetCurrency : 'USD';
  toggleEnabled.checked = settings.enabled !== false;
  const toggleTheme = byId('toggle-theme');
  const applyTheme = light => document.body.classList.toggle('light-theme', light);
  toggleTheme.checked = settings.theme === 'light';
  applyTheme(toggleTheme.checked);
  toggleTheme.addEventListener('change', () => {
    applyTheme(toggleTheme.checked);
    chrome.storage.local.set({ theme: toggleTheme.checked ? 'light' : 'dark' });
  });
  const featureAutoDetect = byId('feature-auto-detect');
  const featureHoverTooltip = byId('feature-hover-tooltip');
  featureAutoDetect.checked = settings.autoDetect !== false;
  featureHoverTooltip.checked = settings.hoverTooltip !== false;
  if (settings.displayMode) selectDisplayMode.value = settings.displayMode;
  if (typeof settings.decimals !== 'undefined') selectDecimals.value = String(settings.decimals);
  updateCurrencyLabels();

  // Reusable searchable currency dropdown
  function setupCurrencyDropdown({ root, btn, panel, searchInput, optionsList, getSelected, onSelect }) {
    function renderOptions(filter = '') {
      const q = filter.trim().toLowerCase();
      const selected = getSelected();
      const entries = Object.keys(currenciesMap).map(code => [code, currencyName(code)]).sort(([a], [b]) => a.localeCompare(b));
      const filtered = q
        ? entries.filter(([code, name]) => {
            const sym = getCurrencySymbol(code).toLowerCase();
            return code.toLowerCase().includes(q) || name.toLowerCase().includes(q) ||
              String(currenciesMap[code]).toLowerCase().includes(q) || sym.includes(q);
          })
        : entries;

      optionsList.innerHTML = '';
      if (filtered.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'currency-option-empty';
        empty.textContent = t('noMatch');
        optionsList.appendChild(empty);
        return;
      }
      for (const [code, name] of filtered) {
        const opt = document.createElement('div');
        opt.className = `currency-option${code === selected ? ' selected' : ''}`;
        opt.dataset.value = code;
        opt.setAttribute('role', 'option');
        opt.setAttribute('aria-selected', String(code === selected));
        const left = document.createElement('span');
        left.textContent = `${code} — ${name}`;
        const right = document.createElement('span');
        right.textContent = getCurrencySymbol(code);
        right.style.color = '#94a3b8';
        opt.append(left, right);
        opt.addEventListener('click', () => { close(); onSelect(code); });
        optionsList.appendChild(opt);
      }
    }

    function open() {
      panel.classList.remove('hidden');
      btn.setAttribute('aria-expanded', 'true');
      searchInput.value = '';
      renderOptions('');
      searchInput.focus();
    }

    function close() {
      panel.classList.add('hidden');
      btn.setAttribute('aria-expanded', 'false');
    }

    btn.addEventListener('click', () => {
      if (panel.classList.contains('hidden')) open();
      else close();
    });
    searchInput.addEventListener('input', () => renderOptions(searchInput.value));
    searchInput.addEventListener('keydown', event => {
      if (event.key === 'Escape') { close(); btn.focus(); }
      else if (event.key === 'Enter') {
        const first = optionsList.querySelector('.currency-option');
        if (first) { close(); onSelect(first.dataset.value); }
      }
    });
    document.addEventListener('click', event => {
      if (!root.contains(event.target)) close();
    });
    return { refresh: () => !panel.classList.contains('hidden') && renderOptions(searchInput.value) };
  }

  const sourceDropdownCtrl = setupCurrencyDropdown({
    root: byId('source-currency-dropdown'),
    btn: byId('source-currency-dropdown-btn'),
    panel: byId('source-currency-dropdown-panel'),
    searchInput: byId('source-currency-search-input'),
    optionsList: byId('source-currency-options-list'),
    getSelected: () => sourceCurrency,
    onSelect: async code => {
      if (code === sourceCurrency) return;
      sourceCurrency = code;
      resultVersion++;
      testResult.classList.add('hidden');
      updateCurrencyLabels();
      await chrome.storage.local.set({ sourceCurrency });
      await Promise.all([loadLiveRate(), loadCacheStats()]);
    }
  });

  const targetDropdownCtrl = setupCurrencyDropdown({
    root: currencyDropdown,
    btn: currencyDropdownBtn,
    panel: currencyDropdownPanel,
    searchInput: currencySearchInput,
    optionsList: currencyOptionsList,
    getSelected: () => currency,
    onSelect: async code => {
      if (code === currency) return;
      currency = code;
      resultVersion++;
      testResult.classList.add('hidden');
      updateCurrencyLabels();
      await chrome.storage.local.set({ targetCurrency: currency });
      await Promise.all([loadLiveRate(), loadCacheStats()]);
    }
  });

  // Load full currency list from background (falls back to DEFAULT_CURRENCIES)
  send('GET_CURRENCIES').then(res => {
    if (res?.success && res.data && Object.keys(res.data).length > 0) {
      currenciesMap = res.data;
      updateCurrencyLabels();
      sourceDropdownCtrl.refresh();
      targetDropdownCtrl.refresh();
    }
  }).catch(() => {});

  // Ask active tab for detected website currencies
  (async () => {
    try {
      const tabs = await chrome.tabs?.query?.({ active: true, currentWindow: true });
      const tabId = tabs?.[0]?.id;
      if (typeof tabId !== 'number') return;
      const res = await chrome.tabs.sendMessage(tabId, { type: 'GET_DETECTED_CURRENCIES' });
      const detected = res?.data?.currencies;
      if (!Array.isArray(detected) || detected.length <= 1) return;

      const banner = byId('detected-currencies-banner');
      const buttonsWrap = byId('detected-currencies-buttons');
      if (!banner || !buttonsWrap) return;

      const renderButtons = () => {
        buttonsWrap.innerHTML = '';
        for (const code of detected) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `detected-btn${code === sourceCurrency ? ' active' : ''}`;
          const sym = getCurrencySymbol(code);
          btn.textContent = sym !== code ? `${code} (${sym})` : code;
          btn.addEventListener('click', async () => {
            sourceCurrency = code;
            resultVersion++;
            testResult.classList.add('hidden');
            updateCurrencyLabels();
            renderButtons();
            await chrome.storage.local.set({ sourceCurrency });
            chrome.tabs.sendMessage(tabId, { type: 'SET_SOURCE_CURRENCY', currency: code }).catch(() => {});
            await Promise.all([loadLiveRate(), loadCacheStats()]);
          });
          buttonsWrap.appendChild(btn);
        }
      };

      refreshDetectedButtons = renderButtons;
      renderButtons();
      banner.classList.remove('hidden');
      // The banner sits inside the collapsed settings, so flag the arrow to show it needs attention
      btnToggleSettings.classList.add('has-alert');
    } catch {
      // Tab may not have a content script (e.g. chrome:// pages)
    }
  })();

  const validDelay = value => typeof value === 'number' && Number.isFinite(value) && value >= 0.5 && value <= 60;
  pinDelay.value = validDelay(settings.pinDelaySeconds) ? settings.pinDelaySeconds : 3;
  if (settings.pinShortcut?.type === 'keyboard' && typeof settings.pinShortcut.code === 'string' && settings.pinShortcut.code &&
      (settings.pinShortcut.ctrlKey || settings.pinShortcut.altKey || settings.pinShortcut.shiftKey || settings.pinShortcut.metaKey)) shortcut = settings.pinShortcut;
  const defaultShortcut = { type: 'keyboard', code: 'KeyQ', ctrlKey: true, altKey: false, shiftKey: false, metaKey: false };
  const isDefaultShortcut = shortcut && shortcut.code === 'KeyQ' && shortcut.ctrlKey && !shortcut.altKey && !shortcut.shiftKey && !shortcut.metaKey;
  pinTrigger.value = shortcut && !isDefaultShortcut ? 'keyboard' : 'default';
  function displayShortcut() {
    byId('pin-shortcut-row').hidden = pinTrigger.value !== 'keyboard';
    pinShortcut.value = shortcut ? [shortcut.ctrlKey && 'Ctrl', shortcut.altKey && 'Alt', shortcut.shiftKey && 'Shift', shortcut.metaKey && 'Meta', shortcut.code.replace(/^Key|^Digit/, '')].filter(Boolean).join(' + ') : '';
  }
  displayShortcut();
  pinDelay.addEventListener('change', () => {
    const value = Number(pinDelay.value);
    if (!validDelay(value)) { pinDelay.reportValidity(); return; }
    chrome.storage.local.set({ pinDelaySeconds: value });
  });
  pinTrigger.addEventListener('change', () => {
    if (pinTrigger.value === 'default') chrome.storage.local.set({ pinShortcut: defaultShortcut });
    else if (shortcut) chrome.storage.local.set({ pinShortcut: shortcut });
    displayShortcut();
    if (pinTrigger.value === 'keyboard') {
      shortcutHelp.textContent = t(shortcut ? 'shortcutHover' : 'shortcutPress');
      pinShortcut.focus();
    }
  });
  pinShortcut.addEventListener('keydown', event => {
    if (event.key === 'Tab') return;
    event.preventDefault();
    if (event.repeat || /^(Control|Alt|Shift|Meta)$/.test(event.key)) return;
    if (!event.code || event.key === 'Escape' || !(event.ctrlKey || event.altKey || event.shiftKey || event.metaKey)) {
      shortcutHelp.textContent = t('shortcutInvalid');
      return;
    }
    shortcut = { type: 'keyboard', code: event.code, ctrlKey: event.ctrlKey, altKey: event.altKey, shiftKey: event.shiftKey, metaKey: event.metaKey };
    chrome.storage.local.set({ pinShortcut: shortcut });
    shortcutHelp.textContent = t('shortcutSaved');
    displayShortcut();
  });

  toggleEnabled.addEventListener('change', () => chrome.storage.local.set({ enabled: toggleEnabled.checked }));
  featureAutoDetect.addEventListener('change', () => chrome.storage.local.set({ autoDetect: featureAutoDetect.checked }));
  featureHoverTooltip.addEventListener('change', () => chrome.storage.local.set({ hoverTooltip: featureHoverTooltip.checked }));
  selectDisplayMode.addEventListener('change', () => chrome.storage.local.set({ displayMode: selectDisplayMode.value }));
  selectDecimals.addEventListener('change', () => chrome.storage.local.set({ decimals: Number(selectDecimals.value) }));
  btnSwapDirection.addEventListener('click', () => {
    testDirection = testDirection === 'to_target' ? 'to_source' : 'to_target';
    resultVersion++;
    testResult.classList.add('hidden');
    updateTestDirectionUI();
  });
  btnSwapCurrencies.addEventListener('click', async () => {
    [sourceCurrency, currency] = [currency, sourceCurrency];
    resultVersion++;
    testResult.classList.add('hidden');
    updateCurrencyLabels();
    refreshDetectedButtons?.();
    await chrome.storage.local.set({ sourceCurrency, targetCurrency: currency });
    await Promise.all([loadLiveRate(), loadCacheStats()]);
  });
  btnRefreshRate.addEventListener('click', async () => {
    btnRefreshRate.style.transform = 'rotate(360deg)';
    await loadLiveRate(true);
    setTimeout(() => { btnRefreshRate.style.transform = 'none'; }, 300);
    await loadCacheStats();
  });
  byId('btn-clear-cache').addEventListener('click', async () => {
    await send('CLEAR_CACHE');
    await loadCacheStats();
  });
  btnTestConvert.addEventListener('click', async () => {
    const version = ++resultVersion;
    const selected = currency;
    const amount = Number(testTryInput.value);
    testResult.classList.remove('hidden');
    if (!Number.isFinite(amount) || amount <= 0) {
      testResult.textContent = t('enterValid', { code: testDirection === 'to_source' ? currency : sourceCurrency });
      return;
    }
    const date = testDateInput.value;
    testResult.textContent = t('lookingUp');
    try {
      const response = await send(date ? 'GET_HISTORICAL_RATE' : 'GET_LATEST_RATE', date ? { date } : {}, selected);
      if (version !== resultVersion || selected !== currency) return;
      if (!response?.success || !(response.data?.rate > 0)) throw new Error(t('fetchFailed'));
      const { rate, actualDate } = response.data;
      const effectiveDate = date ? (actualDate || date) : t('live', { date: response.data.date || t('cachedFallback') });
      const converted = testDirection === 'to_source'
        ? format(amount / rate, 2, sourceCurrency)
        : format(amount * rate, 2, currency);
      // Built from text nodes: the date comes from the rate service
      const amountLine = document.createElement('div');
      amountLine.style.cssText = 'font-size:14px;font-weight:700;color:#34d399;margin-bottom:4px;';
      amountLine.textContent = converted;
      const dateText = document.createElement('strong');
      dateText.textContent = effectiveDate;
      const [beforeDate, afterDate = ''] = t('rateOn').split('{date}');
      const rateLine = document.createElement('div');
      rateLine.style.cssText = 'font-size:11px;color:#94a3b8;';
      rateLine.append(`📅 ${beforeDate}`, dateText,
        `${afterDate}: 1 ${sourceCurrency} = ${withCode(fmtRate(rate, 5), currency)} (1 ${currency} ≈ ${fmtRate(1 / rate, 2)} ${sourceCurrency})`);
      testResult.replaceChildren(amountLine, rateLine);
      await loadCacheStats();
    } catch (error) {
      if (version === resultVersion) testResult.textContent = error.message;
    }
  });
  await Promise.all([loadLiveRate(), loadCacheStats()]);
});

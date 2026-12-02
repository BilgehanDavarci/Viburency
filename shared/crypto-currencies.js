// Crypto currencies supported alongside fiat. Prices come from CoinGecko's keyless public API,
// which is keyed by coin id, so each ticker maps to its CoinGecko id.
var CRYPTO_CURRENCIES = {
  BTC: { id: 'bitcoin', name: 'Bitcoin' },
  ETH: { id: 'ethereum', name: 'Ethereum' },
  USDT: { id: 'tether', name: 'Tether' },
  USDC: { id: 'usd-coin', name: 'USD Coin' },
  BNB: { id: 'binancecoin', name: 'BNB' },
  XRP: { id: 'ripple', name: 'XRP' },
  SOL: { id: 'solana', name: 'Solana' },
  ADA: { id: 'cardano', name: 'Cardano' },
  DOGE: { id: 'dogecoin', name: 'Dogecoin' },
  TRX: { id: 'tron', name: 'TRON' },
  LTC: { id: 'litecoin', name: 'Litecoin' },
  BCH: { id: 'bitcoin-cash', name: 'Bitcoin Cash' },
  LINK: { id: 'chainlink', name: 'Chainlink' },
  AVAX: { id: 'avalanche-2', name: 'Avalanche' },
  DOT: { id: 'polkadot', name: 'Polkadot' },
  XLM: { id: 'stellar', name: 'Stellar' },
  SHIB: { id: 'shiba-inu', name: 'Shiba Inu' },
  TON: { id: 'the-open-network', name: 'Toncoin' },
  ATOM: { id: 'cosmos', name: 'Cosmos' },
  NEAR: { id: 'near', name: 'NEAR Protocol' },
  UNI: { id: 'uniswap', name: 'Uniswap' },
  DAI: { id: 'dai', name: 'Dai' }
};

function isCryptoCurrency(code) {
  return typeof code === 'string' && Object.prototype.hasOwnProperty.call(CRYPTO_CURRENCIES, code);
}

function cryptoNameMap() {
  const names = {};
  for (const [code, info] of Object.entries(CRYPTO_CURRENCIES)) names[code] = info.name;
  return names;
}

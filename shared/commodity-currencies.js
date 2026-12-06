// Precious metals supported alongside fiat and crypto. Prices come from XAUS's keyless spot API,
// which quotes gold and silver per troy ounce. XAU and XAG are the ISO 4217 metal codes for troy ounces.
// GLG and SLG are the same metals priced per gram (not ISO codes; chosen to fit the 3-letter currency format).
var TROY_OUNCE_GRAMS = 31.1034768;

var COMMODITY_CURRENCIES = {
  XAU: { name: 'Gold (troy oz)', metal: 'XAU', perGram: false },
  XAG: { name: 'Silver (troy oz)', metal: 'XAG', perGram: false },
  GLG: { name: 'Gold (gram)', metal: 'XAU', perGram: true },
  SLG: { name: 'Silver (gram)', metal: 'XAG', perGram: true }
};

function isCommodityCurrency(code) {
  return typeof code === 'string' && Object.prototype.hasOwnProperty.call(COMMODITY_CURRENCIES, code);
}

// Commodities and crypto share the non-fiat display rules: more digits and a code suffix instead of a symbol
function isNonFiatCurrency(code) {
  return isCryptoCurrency(code) || isCommodityCurrency(code);
}

function commodityNameMap() {
  const names = {};
  for (const [code, info] of Object.entries(COMMODITY_CURRENCIES)) names[code] = info.name;
  return names;
}

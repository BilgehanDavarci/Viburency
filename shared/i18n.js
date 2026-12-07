// Interface languages. The text itself is in shared/locales-*.js, one line per key in the order below.
var VIBURENCY_KEYS = [
  'themeTitle', 'liveRate', 'refreshRate', 'loading', 'fetching', 'showSettings', 'hideSettings', 'reload', 'language',
  'convertFrom', 'convertTo', 'convertToCode', 'searchCurrency', 'swapCurrencies', 'displayFormat', 'replaceWith',
  'firstFormat', 'decimalPrecision', 'twoDecimals', 'rounded', 'tooltipPinning', 'hoverDelay', 'pinWith',
  'defaultShortcut', 'customShortcut', 'shortcut', 'shortcutPlaceholder', 'shortcutHelp', 'shortcutHover',
  'shortcutPress', 'shortcutInvalid', 'shortcutSaved', 'features', 'autoDetect', 'hoverTooltipOption', 'quickTest',
  'swapDirection', 'priceIn', 'emptyDate', 'cachedDates', 'clearCache', 'rateUnavailable', 'refreshRetry', 'updating',
  'cachedFallback', 'noMatch', 'enterValid', 'lookingUp', 'fetchFailed', 'live', 'rateOn', 'multiTitle',
  'whichCurrency', 'dismiss', 'conversionTitle', 'originalPrice', 'equivalent', 'rateDate', 'exchangeRate', 'today',
  'dragToMove', 'closePinned', 'goldOunce', 'silverOunce', 'goldGram', 'silverGram', 'pinnedLabel', 'searchLanguage', 'noLanguage'
];

// Menu order and the name shown for each language
var VIBURENCY_LANGUAGES = [
  ['en', 'English'], ['es', 'Español'], ['de', 'Deutsch'], ['ja', '日本語'], ['fr', 'Français'], ['pt', 'Português'],
  ['ru', 'Русский'], ['it', 'Italiano'], ['nl', 'Nederlands'], ['pl', 'Polski'], ['tr', 'Türkçe'], ['fa', 'فارسی'],
  ['zh', '中文'], ['vi', 'Tiếng Việt'], ['cs', 'Čeština'], ['id', 'Bahasa Indonesia'], ['ko', '한국어'],
  ['uk', 'Українська'], ['hu', 'Magyar'], ['ar', 'العربية'], ['sv', 'Svenska'], ['el', 'Ελληνικά'], ['ro', 'Română'],
  ['he', 'עברית'], ['da', 'Dansk'], ['fi', 'Suomi'], ['sk', 'Slovenčina'], ['th', 'ไทย'], ['bg', 'Български'],
  ['sr', 'Српски'], ['hr', 'Hrvatski'], ['nb', 'Norsk bokmål'], ['lt', 'Lietuvių'], ['sl', 'Slovenščina'],
  ['ca', 'Català'], ['et', 'Eesti'], ['lv', 'Latviešu'], ['ku', 'Kurdî'], ['eu', 'Euskara']
];

var VIBURENCY_METALS = { XAU: 'goldOunce', XAG: 'silverOunce', GLG: 'goldGram', SLG: 'silverGram' };

// The saved choice wins; otherwise the browser's language, otherwise English
function resolveLanguage(saved, browserLanguage) {
  const aliases = { no: 'nb', nn: 'nb', iw: 'he', in: 'id', kmr: 'ku' };
  for (const candidate of [saved, browserLanguage]) {
    const primary = String(candidate || '').toLowerCase().split(/[-_]/)[0];
    const code = aliases[primary] || primary;
    if (VIBURENCY_LANGUAGES.some(([known]) => known === code)) return code;
  }
  return 'en';
}

// Short form shown after each name in the language list
function languageTag(code) {
  return code === 'en' ? 'ENG' : code.toUpperCase();
}

function textDirection(language) {
  return ['ar', 'fa', 'he'].includes(language) ? 'rtl' : 'ltr';
}

function createTranslator(language) {
  const lines = code => (VIBURENCY_LOCALES[code] || '').trim().split('\n');
  const text = lines(language);
  const english = lines('en');
  return (key, values = {}) => {
    const index = VIBURENCY_KEYS.indexOf(key);
    const template = (text[index] || english[index] || key).trim();
    return template.replace(/\{(\w+)\}/g, (match, name) => name in values ? String(values[name]) : match);
  };
}

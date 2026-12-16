# Chrome Web Store Listing: Viburency

## Store Listing Metadata

- **Name**: Viburency
- **Short Name**: Viburency
- **Version**: 1.2.2
- **Summary**: Automatically converts Turkish Lira (TRY/₺) prices to USD or EUR across the web, including accurate historical rates for price charts.
- **Category**: Shopping / Productivity
- **Default Language**: English

## Store Description

### Detailed Description
Tired of manually converting Turkish Lira prices when shopping online or analyzing price trends? 

Viburency automatically identifies Turkish Lira (TL / ₺ / TRY) prices on any website and seamlessly displays them in US Dollars or Euros. 

Unlike basic currency converters that only apply today's exchange rate to everything, this extension features **Smart Historical Date Detection**: when looking at a price history chart or historical price table (such as on Epey, Akakçe, or e-commerce price tracking tools), the extension automatically extracts the date of each recorded price and converts it using the exact official European Central Bank exchange rate on that specific day!

### Key Features:
- **Instant Live Conversion**: Converts all regular product prices across Turkish e-commerce and comparison websites using real-time exchange rates.
- **Accurate Historical Conversions**: Automatically links prices in price history graphs, charts, and tables with their respective recorded dates, fetching and applying historical rates back to 1999.
- **Multiple Display Modes**: Choose whether to replace the price directly, show USD or EUR alongside the original TL, or show TL with the selected currency in parentheses.
- **Detailed Hover Tooltip**: Hover over any converted price to inspect the original TL amount, converted USD or EUR amount, the date used, and the exact conversion rate.
- **Pinned Conversion Windows**: Hover to pin a conversion snapshot (three seconds by default, adjustable in the panel). Press Ctrl+Q while hovering to pin immediately, or choose your own keyboard shortcut. Drag its title bar to move it and use the red × to close it. Keep several windows open to compare prices.
- **High Performance & Non-Intrusive**: Uses requestAnimationFrame batching and debounced DOM observers so websites load smoothly without lag.
- **Built-in Quick Calculator**: Open the extension popup to check current rates, test custom dates, or convert any amount on the fly.
- **39 Languages**: Pick the language of the popup and on-page windows from the button at the lower left of the popup.
- **Privacy First**: No tracking, no analytics, and no personal data collection.

---

## Permissions Justification

| Permission | Justification |
| :--- | :--- |
| `storage` | Required to save user preferences (display format, decimal precision, enabled/disabled state) and locally cache exchange rates to minimize network requests. |
| `alarms` | Required to periodically refresh the live exchange rate in the background once every hour without keeping the browser awake. |
| `host_permissions: https://api.frankfurter.app/*` | Required to fetch daily and historical TRY-to-USD and TRY-to-EUR exchange rates directly from the open European Central Bank data API. |
| `host_permissions: https://api.frankfurter.dev/*` | Primary endpoint for the same ECB exchange rate data, with `api.frankfurter.app` used as a fallback. |
| `host_permissions: https://api.coingecko.com/*` | Required to fetch latest and historical prices for supported cryptocurrencies (such as BTC, ETH, and USDT) from CoinGecko's public API. |

---

## Privacy & Data Use Disclosures
- **Single Purpose**: Automatically convert Turkish Lira currency amounts to US Dollars on web pages.
- **User Data Collection**: None. The extension does not collect, transmit, or store any personal data, browsing history, or user identity. All preferences and exchange rate caches remain local on the user's device.
- **Network Requests**: Outbound requests only to `https://api.frankfurter.dev` (with `https://api.frankfurter.app` as fallback) to retrieve fiat exchange rates, and to `https://api.coingecko.com` to retrieve cryptocurrency prices.

---

## Version History
- **v1.2.2** (2026-12-16): Fixed prices written with the currency right after the number, such as 165,00TL or 250TRY, not being converted. The language and reload buttons now stay available when the settings are open.
- **v1.2.1** (2026-12-13): Added a GitHub link card to the popup. The quick converter now shows the rate date as plain text. Changed how converted prices are restored on the page.
- **v1.2.0** (2026-12-07): Added 39 interface languages with a searchable language list at the lower left of the popup. Added a reload button to the popup. Removed the affiliate links placeholder from pinned windows. Added Firefox and Edge packages built from the same source.
- **v1.1.5** (2026-12-06): Added a settings arrow under the live rate card that shows or hides the converter settings, so the popup opens with only the live rate, theme and on/off controls. Added gold and silver as currencies, both per troy ounce and per gram (GLG and SLG), with prices from the free xaus.com spot API. Updated the extension description. Includes the v1.1.4 changes below.
- **v1.1.4** (2026-12-05): Added a light/dark theme switch in the popup header (saved between sessions), show the installed extension version at the bottom of the popup, and tidied the popup header layout (subtitle removed, name and logo repositioned).
- **v1.1.3** (2026-12-04): Added a swap button between the "Convert from" and "Convert to" dropdowns in the popup to reverse the conversion direction in one click, and adjusted the popup spacing.
- **v1.1.2** (2026-12-03): Added a collapsible Features menu in the popup with tickable options: "Auto-detect page currency" (turn off to stop automatic source currency switching and the multi-currency prompt) and "Show conversion tooltip on hover". Both apply immediately.
- **v1.1.1** (2026-12-02): Added cryptocurrency conversion support with CoinGecko latest and historical prices (BTC, ETH, USDT, USDC, BNB, XRP, SOL, ADA, DOGE, and more) in the popup and page UI; fixed background rate tests.
- **v1.1.0** (2026-12-01): Renamed to Viburency; added USD/EUR selection, separate currency caches, and live/historical Euro conversion throughout the existing popup and page UI.
- **v1.0.1** (2026-11-30): Fixed Gemini AI Overview parsing for comma-separated thousands while preserving Turkish decimal prices.
- **v1.0.0** (2026-11-26): Initial release with live conversion, contextual historical date detection for charts/tables, customizable display modes, and offline caching.


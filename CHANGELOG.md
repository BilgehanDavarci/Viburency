# Changelog

All notable changes to Viburency, newest first.

## Unreleased

## 1.2.2 - 2026-12-16
- Fixed prices written with the currency right after the number, such as 165,00TL or 250TRY, not being converted.
- The language and reload buttons now stay available when the settings are open.

## 1.2.1 - 2026-12-13
- Added a GitHub link card to the popup, between the quick converter and the cache row.
- The quick converter now shows the rate date as plain text.
- Changed how converted prices are restored on the page.

## 1.2.0 - 2026-12-07
- Added 39 interface languages, with a searchable language list at the lower left of the popup.
- Added a reload button to the popup.
- Removed the affiliate links placeholder from pinned windows.
- Added Firefox and Edge packages, built from the same source.

## 1.1.5 - 2026-12-06
- Added a settings arrow under the live rate card that shows or hides the converter settings. The popup now opens with only the live rate, theme and on/off controls.
- Added gold and silver as currencies, per troy ounce and per gram (GLG and SLG), with prices from the free xaus.com spot API.
- Updated the extension description.

## 1.1.4 - 2026-12-05
- Added a light/dark theme switch in the popup header, saved between sessions.
- Showed the installed extension version at the bottom of the popup.
- Tidied the popup header layout: subtitle removed, name and logo repositioned.

## 1.1.3 - 2026-12-04
- Added a swap button between the "Convert from" and "Convert to" dropdowns to reverse the conversion direction in one click.
- Adjusted the popup spacing.

## 1.1.2 - 2026-12-03
- Added a collapsible Features menu with tickable options:
  - "Auto-detect page currency": turn off to stop automatic source currency switching and the multi-currency prompt.
  - "Show conversion tooltip on hover".
- Both options apply immediately.

## 1.1.1 - 2026-12-02
- Added cryptocurrency conversion with CoinGecko latest and historical prices (BTC, ETH, USDT, USDC, BNB, XRP, SOL, ADA, DOGE and more), in the popup and on pages.
- Fixed the background rate tests.

## 1.1.0 - 2026-12-01
- Renamed the extension to Viburency.
- Added USD and EUR selection, with separate currency caches.
- Added live and historical Euro conversion throughout the popup and page UI.

## 1.0.1 - 2026-11-30
- Fixed Gemini AI Overview parsing for comma-separated thousands, while keeping Turkish decimal prices intact.

## 1.0.0 - 2026-11-26
- Initial release: live conversion, contextual historical date detection for charts and tables, customizable display modes, and offline caching.

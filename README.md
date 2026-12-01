# TRY Converter (Chrome Extension)

A Chrome extension built with Manifest V3 that automatically converts Turkish Lira (`₺`, `TL`, `TRY`) prices to US Dollars (`$`) or Euros (`€`) across the web.

Choose **USD — US Dollar** or **EUR — Euro** under **Convert to** in the existing
popup settings. Live rates, historical chart prices, the quick calculator, display
examples, and hover details follow this selection. USD remains the default;
existing display settings and USD caches are retained on upgrade.

## 🌟 Key Features

1. **Live Currency Conversion**: Automatically replaces or displays USD or EUR prices using daily European Central Bank reference rates via the [Frankfurter API](https://frankfurter.dev/v1/).
2. **Historical Date Matching for Price Charts**:
   - When inspecting price history graphs (such as on **Epey.com**, **Akakçe**, and other e-commerce platforms), tooltips, SVG charts, or price history tables, the extension identifies the date of each historical price point (e.g. `15.03.2024`, `14 Mart 2024`, `15/03/24`).
   - It fetches and applies the **exact historical exchange rate from that specific day** instead of incorrectly using today's rate for past prices!
3. **Interactive Floating Tooltip**:
   - Hovering over any converted price displays the original price in TL, the converted amount in the selected currency, the date used, and the exchange rate ratio.
   - Keep hovering over the same price for **3 seconds** to pin a small window.
     In the extension panel, expand **Tooltip pinning** to change this delay
     (0.5–60 seconds). Settings also apply to already-open shopping tabs.
   - Hover a converted price and press **Ctrl + Q** to pin it immediately. You can switch
     to a keyboard shortcut under **Tooltip pinning → Pin immediately with**:
     select **Keyboard shortcut**, click the shortcut field and press your key
     combination (with Ctrl, Alt, Shift or Meta). Hover a price before using it.
     Typing in page inputs does not trigger pinning; browser-reserved shortcuts
     may be unavailable. Select **Ctrl + Q (default)** to restore the default.
     Older middle-click settings now use Ctrl + Q; custom shortcuts are retained.
   - A matching **Affiliate links** placeholder card sits directly beneath each
     pinned conversion. Both cards move and close together. It currently shows
     “Coming soon” and has no links or affiliate functionality.
     Drag its title bar to move it and click the red **×** to close it. Several
     windows can stay open for comparison. A pinned window keeps its captured
     price, date, and currency when you hover elsewhere or change currencies.
     Disabling the extension closes the windows; they last for the current page.
4. **Display Modes**:
   - Replace with USD or EUR (e.g. `$850.50` or `€850.50`, showing TL on hover).
   - Side-by-side: `29.399 TL ($850.50)` or `$850.50 (29.399 TL)`.
   - Adjustable decimal precision (2 decimals or rounded integer).
5. **Popup Quick Calculator**:
   - Test any price in TL with an optional historical date to see instant conversions and verified historical rates directly in the popup.
6. **Smart Caching**:
   - Historical rates are cached separately for USD and EUR. Clear Cache clears both histories. An unavailable EUR rate never uses a USD rate.

---

## 🚀 How to Install in Chrome

1. Open **Google Chrome**.
2. Go to `chrome://extensions/` in the address bar.
3. Turn on **Developer mode** using the toggle in the top-right corner.
4. Click **Load unpacked** in the top-left corner.
5. Select the folder:
   ```
   C:\Users\bilge\Documents\ChatGPT\try converter
   ```
6. The extension is now active! You will see the green **₺→$** icon in your Chrome toolbar.

If Chrome already has the Desktop baseline loaded, remove that entry and load this
folder to use the fixed copy. For later edits to this copy, click **Reload** on its
extension card, then refresh any shopping tabs so they receive the updated script.

---

## 🛠️ Testing & Verification

Open `tests/price-regressions.html` in Chrome to run the automated browser checks.
They load the real `content.js` with fixed exchange rates and require no API access
or test dependencies. The page reports **62/62 passed** when successful.

Run `node --test tests/background-rates.test.cjs` for 12 service-worker checks,
including legacy USD cache compatibility, separate EUR caches, concurrent writes,
and offline fallback behavior. To test the actual popup, run
`python -m http.server 8765 --bind 127.0.0.1` in this folder and open
`http://127.0.0.1:8765/tests/popup-regressions.html` for 7 popup checks.

The regression suite covers prices split across HTML spans or SVG tspans,
zero kuruş, currency prefixes, all three display modes, historical dates, multiple
prices, repeated scans, dynamic point updates, and delayed historical requests.
Static prices and Turkish thousands separators are also checked.

Watsons recommendation prices with invisible direction marks and Boyner's split
`Sepette` prices are supported. Basket labels and seller logos keep their original
elements when changing display mode or disabling conversion. Long Boyner prices
wrap within narrow cards. Converted prices retain the site's responsive display
rules, so Incehesap's desktop/mobile alternatives do not appear together.

Kitapyurdu carousel prices with an empty `.TL` icon are detected even though
their lira symbol is drawn only by CSS. The full amount converts in all display
modes, and disabling conversion restores the original icon and price text.

Civilim/Shopify product forms with an input named `id` no longer abort the
document scan. Homepage, product-page, old, sale, and dynamically redrawn variant
prices continue to convert while discount badges and product forms are retained.

Pinned-tooltip checks use real three-second waits. They cover cancellation on
mouse leave, movement between child elements, dragging, viewport bounds, closing,
multiple USD/EUR snapshots, changing chart points, and ignoring the extension's
own tooltip text during price scans.
They also check configurable delays, immediate keyboard pinning, ordinary mouse behavior, shortcut
modifiers, protection of editable fields and live setting changes. Popup tests
cover saving and restoring these controls. Extension version changes require an
explicit user request; feature changes do not automatically bump the version.

The chart tooltip fix joins the complete price before conversion, so
`43.877<span>,83 TL</span>` is read as **43,877.83 TRY**, rather than 83 TRY.
Only matched text changes; existing elements, point dates, and event listeners
are retained.

1. Navigate to [Epey.com](https://www.epey.com) or any Turkish shopping site (Trendyol, Hepsiburada, Amazon.com.tr).
2. Open any product page (e.g. Samsung Galaxy A56).
3. Product prices are automatically converted to USD.
4. Hover over any price to see the detailed conversion breakdown.
5. Scroll down to the **Fiyat Grafiği (Price History Chart)** or price history table:
   - Hover over graph data points; the extension detects the point's date and converts the price using that day's specific exchange rate!

## Roll back to the version before pinned tooltips

The complete **1.1.0** extension was backed up before this feature was edited:

```
C:\Users\bilge\Documents\ChatGPT\try converter-backup-2026-10-20-before-pinned-tooltips
```

All 19 source files were verified with SHA-256. The backup includes the extension,
icons, popup, documentation and tests, plus `BACKUP-SHA256.csv` and restore notes.
To use it, disable the newer TRY Converter entry in `chrome://extensions`, choose
**Load unpacked** and select that backup folder, then refresh shopping tabs.

# Microsoft Edge Add-ons Submission

Submit at https://partner.microsoft.com/dashboard/microsoftedge/overview

## Package

Upload `dist/Viburency-<version>-edge.zip` (rebuilt after every commit, or run `node scripts/build-firefox.cjs`).

## Availability

- Visibility: Public
- Markets: All

## Properties

- Category: Shopping
- Website: https://github.com/BilgehanDavarci/Viburency
- Support contact: https://github.com/BilgehanDavarci/Viburency/issues
- Mature content: No

## Privacy

**Single purpose**

Convert prices shown on web pages into the currency the user chooses.

**Permission justifications**

| Permission | Justification |
| :--- | :--- |
| `storage` | Saves the user's settings and caches exchange rates on the device. |
| `alarms` | Refreshes the current exchange rate once an hour. |
| `https://api.frankfurter.dev/*` | Gets current and historical currency rates. |
| `https://api.frankfurter.app/*` | Fallback address for the same currency rate service. |
| `https://api.coingecko.com/*` | Gets current and historical cryptocurrency prices. |
| `https://xaus.com/*` | Gets gold and silver prices. |
| Content script on all sites | Prices can appear on any website, so the extension reads page content on the device to find and convert them. |

**Remote code:** No. All code is in the package.

**External links:** The popup links to the project's page on github.com. It opens only when the user clicks it.

**Data usage:** Page content is read on the device and is not collected or sent. See the privacy policy for what rate requests contain. Tick the certification boxes only after reading them.

**Privacy policy URL:** https://github.com/BilgehanDavarci/Viburency/blob/main/PRIVACY.md

## Store listing (English)

The name and short description come from `manifest.json`.

**Description**

```text
Viburency shows prices on web pages in the currency you understand. It finds prices as you browse and converts them in place, so you no longer need to copy amounts into a separate converter.

WHAT IT DOES
• Converts prices between supported currencies, including major cryptocurrencies, gold and silver
• Detects the currency used by the page, or lets you choose it yourself
• Uses the rate for the matching date when a price has a date next to it, such as in price history tables (gold and silver always use the current price)
• Shows the original price, rate and date when you hover over a converted price
• Lets you pin conversion windows and compare several prices side by side

MAKE IT YOURS
• Replace the original price or show both
• Round amounts or keep two decimals
• Set the hover delay and keyboard shortcut for pinning
• Switch between light and dark themes
• Use the popup and on-page windows in 39 languages
• Turn conversion on or off with one switch

The popup also shows the current exchange rate and includes a quick converter.

PRIVACY
No account, no analytics and no tracking. Pages are read on your device. Only the currency codes and dates needed for exchange rates are sent to the rate services.

Rates come from Frankfurter, CoinGecko and XAUS. They are for information only and may differ from the rate your bank or shop applies.
```

**Search terms**

- currency converter
- exchange rate
- price converter
- TRY to USD
- Turkish lira
- crypto converter
- historical rates

**Images** (in `store/edge/`)

- Extension logo: `logo-300.png`
- Small promotional tile: `tile-440x280.png`
- Screenshots: `screenshot-1.png`, `screenshot-2.png`, `screenshot-3.png`

## Notes for certification

```text
No account or sign-in is needed.
1. Open a page that shows prices, for example one listing amounts in Turkish Lira (TL), and refresh it if it was already open. Prices are shown converted to US Dollars.
2. Hover over a converted price to see the details. Keep hovering for three seconds, or press Ctrl+Q, to pin the window.
3. Open the toolbar popup and select the arrow to change currencies and other settings.
The reload button in the popup restarts the extension.
```

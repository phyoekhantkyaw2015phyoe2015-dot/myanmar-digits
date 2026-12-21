# Myanmar Digits

Convert Myanmar and ASCII numerals in messages, order numbers and receipts. The converter runs in your browser, keeps leading zeros and sends no text to a server.

| Original | To 0123 | To ၀၁၂၃ |
| --- | --- | --- |
| Order #၀၀4၂ | Order #0042 | Order #၀၀၄၂ |
| ၁၂,500 ကျပ် | 12,500 ကျပ် | ၁၂,၅၀၀ ကျပ် |
| ဝ / ၀ | ဝ / 0 | ဝ / ၀ |

## Use it offline

1. Download [index.html](https://github.com/phyoekhantkyaw2015phyoe2015-dot/myanmar-digits/raw/refs/heads/main/index.html) and open the saved file in a browser.
2. Paste text over the example and choose the output digits. Check the number of changes beside the result.
3. Copy the result or save a UTF-8 text file. Clear empties both fields.

Only digits in U+0030–0039 and U+1040–1049 change. The letter ဝ, Shan numerals, spacing and punctuation stay intact. The converter does not translate words or convert legacy encodings.

## Test and contribute

Run `node test.cjs` with Node.js 18 or later. No packages are required. The checks cover mixed scripts, round trips, the example, clearing text and changing direction.

For a bug report, include your browser, a made-up input, the selected direction and the expected output. Keep personal information out of reports. For a fix, add a regression test and try the app offline.

## License

[MIT](LICENSE)

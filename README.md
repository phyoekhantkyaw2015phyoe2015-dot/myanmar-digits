# Myanmar Digits

[Open the converter](https://phyoekhantkyaw2015phyoe2015-dot.github.io/myanmar-digits/) · [Download the offline app](https://github.com/phyoekhantkyaw2015phyoe2015-dot/myanmar-digits/releases/download/v1.0.0/index.html) · [Report a problem](https://github.com/phyoekhantkyaw2015phyoe2015-dot/myanmar-digits/issues/new)

Convert Myanmar and ASCII digits in receipts, order IDs and messages. Leading zeros stay intact. No account, external libraries or uploads are required.

မြန်မာဂဏန်းနှင့် အင်္ဂလိပ်ဂဏန်းများကို အပြန်အလှန် ပြောင်းနိုင်ပါသည်။ စာသားကို ကူးထည့်ပြီး လိုချင်သော ဂဏန်းပုံစံကို ရွေးပါ။ ဖိုင်ကို သိမ်းထားပါက အင်တာနက်မရှိဘဲ အသုံးပြုနိုင်ပါသည်။

| Original | To 0123 | To ၀၁၂၃ |
| --- | --- | --- |
| Order #၀၀4၂ | Order #0042 | Order #၀၀၄၂ |
| ၁၂,500 ကျပ် | 12,500 ကျပ် | ၁၂,၅၀၀ ကျပ် |
| ဝ / ၀ | ဝ / 0 | ဝ / ၀ |

## Working offline

1. Save the HTML file from the release and open it in a browser. Choose မြန်မာ for the Burmese interface.
2. Paste a message or open a UTF-8 .txt file up to 1 MiB. Opening a valid file replaces the input.
3. Select the desired digit style. Check the count, then copy or save the result as UTF-8 text.

Only ASCII digits U+0030–0039 and Myanmar digits U+1040–1049 are converted. The Burmese letter ဝ, Shan digits and punctuation are preserved. The browser can normalize line endings and remove a UTF-8 byte order mark. Keep the original file if byte-level formatting matters.

## JavaScript

Install the tagged GitHub release with npm and Git. The package has no runtime dependencies.

```sh
npm install git+https://github.com/phyoekhantkyaw2015phyoe2015-dot/myanmar-digits.git#v1.0.0
```

```js
const convert = require('myanmar-digits');
convert('Order #၀၀4၂');       // 'Order #0042'
convert('12,500 ကျပ်', true); // '၁၂,၅၀၀ ကျပ်'
```

The input and output are strings. The optional second argument selects Myanmar digits when true. TypeScript declarations are included. The library works on text in memory and has no browser dependency.

## Contributing

Run `npm test` with Node.js 18 or later. The tests compare the library with the standalone app, run 10,000 round trips and exercise file handling and language switching. GitHub Actions runs the checks for pushes and pull requests.

For a bug report, include a made-up example, the selected direction, expected text, actual text and browser version. Please omit real phone numbers and receipts. Burmese wording corrections and keyboard accessibility reports are particularly welcome.

If you change conversion logic, update both index.js and the core script in index.html and add a regression test. See [release notes](CHANGELOG.md) and the [MIT license](LICENSE).

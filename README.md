# Myanmar Digits

Open index.html in a browser. Paste a message, select a digit style and copy the result. Works offline without installation or an API key.

For example, Order ၀၀၄၂ becomes Order 0042. Leading zeros are preserved. Only ASCII and Myanmar digits change. The Burmese letter ဝ stays intact. This tool does not translate words, validate prices or convert legacy font encodings.

## Development

Run `node test.cjs` in this directory with Node.js 18 or newer. Tests exercise the conversion function embedded in the page. When contributing a fix, include a small synthetic example and the expected output. Keep real receipts and personal information out of reports.

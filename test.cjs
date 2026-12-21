const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync(__dirname + '/index.html','utf8');
const code = html.split('<script id="core">')[1].split('</script>')[0];
const convert = require('node:vm').runInNewContext(code + '\nconvert');
assert.equal(convert('၀၁၂၃၄၅၆၇၈၉'), '0123456789');
assert.equal(convert('0123456789', true), '၀၁၂၃၄၅၆၇၈၉');
assert.equal(convert('၀၀4၂'), '0042');
assert.equal(convert('ဝ ၀ ကျပ်\n၅.၂%'), 'ဝ 0 ကျပ်\n5.2%');
assert.equal(convert(''), '');
assert.equal(convert('📦 ၁၂,500', true), '📦 ၁၂,၅၀၀');
assert.equal(convert('٠١٢ １２３ ႐႑'), '٠١٢ １２３ ႐႑');
assert.equal(convert('၀၀၁.၀၅%'), '001.05%');
const input = 'ID-00042 / -5.20';
assert.equal(convert(convert(input, true)), input);
assert.equal(convert(convert('၁၂3', true), true), '၁၂၃');

const elements = {};
const document = { documentElement: {}, getElementById(id) {
  return elements[id] ??= { setAttribute(k,v){ this[k] = v; }, focus(){} };
}};
require('node:vm').runInNewContext(code + '\n' + html.split('<script>')[1].split('</script>')[0], { document, TextDecoder });
assert.equal(elements.count.textContent, '5 digits changed');
elements.local.onclick();
assert.equal(elements.result.value.endsWith('#၀၀၄၂'), true);
elements.clear.onclick();
assert.equal(elements.result.value, '');
assert.equal(elements.save.disabled, true);
assert.equal(elements.copy.disabled, true);
elements.example.onclick();
assert.equal(elements.copy.disabled, false);
const library = require('./index.js');
assert.equal(library.toString(), convert.toString(), 'Ship the same converter in both builds');
for (let i = 0; i < 10000; i++) {
  const number = String(i).padStart(4, '0');
  assert.equal(library(library(number, true)), number);
}
elements.lang.onclick();
assert.equal(document.documentElement.lang, 'my');
assert.equal(elements.result.value.endsWith('#၀၀၄၂'), true);
elements.lang.onclick();
assert.equal(document.documentElement.lang, 'en');
async function testFiles() {
  async function read(name, bytes, size = bytes.length) {
    elements.file.files = [{ name, size, arrayBuffer: async () => bytes }];
    await elements.file.onchange();
  }
  elements.latin.onclick();
  await read('notes.TXT', Buffer.from('ID ၀၁ ဝ'));
  assert.equal(elements.result.value, 'ID 01 ဝ');
  for (const args of [['x.txt', Buffer.from([255])], ['x.txt', Buffer.from([0])],
                      ['x.bin', Buffer.from('wrong')], ['x.txt', Buffer.alloc(0), 1048577]]) {
    await read(...args);
    assert.match(elements.status.textContent, /unchanged/);
    assert.equal(elements.source.value, 'ID ၀၁ ဝ');
  }
  const pending = read('old.txt', Buffer.from('old'));
  elements.clear.onclick();
  await pending;
  assert.equal(elements.source.value, '');
  console.log('Passed conversion, 10,000 round trips, language switching and file handling');
}
testFiles().catch(error => { console.error(error); process.exitCode = 1; });

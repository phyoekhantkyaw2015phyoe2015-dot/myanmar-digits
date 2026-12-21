function convert(text, toMyanmar = false) {
  const offset = 0x1040 - 0x30;
  const pattern = toMyanmar ? /[0-9]/g : /[\u1040-\u1049]/g;
  return text.replace(pattern, digit =>
    String.fromCharCode(digit.charCodeAt(0) + (toMyanmar ? offset : -offset))
  );
}

module.exports = convert;

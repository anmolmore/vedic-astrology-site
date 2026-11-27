// Checks Bhavat Bhavam (the Nth house counted from house N): the mapping for
// all twelve houses.
//
//   node tools/bhavat-bhavam-check.js
//
// Only the house mapping can be checked exactly; the verdict is an app
// convention with no reference output to compare against.
var fs = require('fs'), path = require('path'), assert = require('assert');
var ROOT = path.join(__dirname, '..');
function load(file) {
  var mod = { exports: {} };
  new Function('module', 'exports', 'require', fs.readFileSync(path.join(ROOT, file), 'utf8'))(mod, mod.exports, require);
  return mod.exports;
}
var I = load('interpret.js');

// ---- mapping: house -> its bhavat bhavam ----
var EXPECT = { 1: 1, 2: 3, 3: 5, 4: 7, 5: 9, 6: 11, 7: 1, 8: 3, 9: 5, 10: 7, 11: 9, 12: 11 };
for (var h = 1; h <= 12; h++) {
  assert.strictEqual(I.bhavatBhavamHouse(h), EXPECT[h], 'house ' + h + ' -> ' + EXPECT[h]);
}
console.log('mapping ok for all 12 houses');

// The rung itself needs the page helpers that live in app.js (dignityOf,
// housesOwnedBy, ...), so it is checked in the built page, not here.

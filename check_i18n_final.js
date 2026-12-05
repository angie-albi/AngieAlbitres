global.window = {};
require('./js/i18n.js');
var fs = require('fs');
var html = fs.readFileSync('index.html', 'utf8');
var re = /data-i18n(?:-html|-attr)?="([^"]+)"/g;
var keys = [];
var match;
while ((match = re.exec(html))) {
    var key = match[1];
    if (key.indexOf(':') >= 0) key = key.slice(key.lastIndexOf(':') + 1);
    if (keys.indexOf(key) < 0) keys.push(key);
}
function lookup(lang, key) {
    var node = window.I18N[lang];
    key.split('.').forEach(function (part) { node = node && node[part]; });
    return typeof node === 'string' ? node : null;
}
['it', 'es', 'en'].forEach(function (lang) {
    var missing = keys.filter(function (key) { return lookup(lang, key) === null; });
    console.log(lang + ': ' + (missing.length ? missing.join(', ') : 'OK'));
});
console.log('ES final: ' + window.I18N.es.realbit.ragText2);

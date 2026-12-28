self.__FILES__ = {"assets/assets/icon.944dd7a6b307807be786faf3db27aea5.png":"dd8677999fb52afd","assets/assets/packs/python-basics.7c50c4f66c4799b1e0175d4f338ab4fa.mycodepack":"df9c196789d33c3b","assets/assets/packs/python-practice.75e734f8fc64e79eca74b62e11ccbf54.mycodepack":"4cdd8399400788a5","assets/assets/packs/sql-joins.79eee87015b1b8e612c963ca851ba674.mycodepack":"e16fab0c1eaaca2a","assets/assets/packs/sql-practice.3d63f2a7cef1497b882c2f9d2361d28e.mycodepack":"7890e75e13bb9237","assets/assets/pyodide/pyodide.asm.4496ddb3e39dcf41ae25d6b45c5f6604.wasm":"54309a5a2cfd757b","assets/assets/pyodide/pyodide.asm.js.0eb92b99e41a319c57277995fba1d258.html":"356c42f69e169539","assets/assets/pyodide/pyodide.js.3176c661d76ba6595764f1cde1a8994a.html":"7f832a350240263d","assets/assets/pyodide/python_stdlib.64ee08a741ea887e0264a76c897fe27c.zip":"831fd1e535084b97","assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf":"fa2ab7d2557819b2","assets/node_modules/@react-navigation/elements/lib/module/assets/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png":"9adb8c5efca932e2","assets/node_modules/@react-navigation/elements/lib/module/assets/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png":"84cf5eb3b20250f6","assets/node_modules/@react-navigation/elements/lib/module/assets/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png":"d03a5cd7a66ef10c","assets/node_modules/@react-navigation/elements/lib/module/assets/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png":"ab5613d2ce70fa67","assets/node_modules/@react-navigation/elements/lib/module/assets/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png":"c4e54e6a0a7de636","assets/node_modules/@react-navigation/elements/lib/module/assets/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png":"c86bb485eee687e0","assets/node_modules/@react-navigation/elements/lib/module/assets/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png":"b1bc1810ca23e2c3","assets/node_modules/@react-navigation/elements/lib/module/assets/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png":"cbdf9213e55f65c4","assets/node_modules/@react-navigation/elements/lib/module/assets/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png":"d05c9d30d79f45a7","assets/node_modules/@react-navigation/elements/lib/module/assets/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png":"2325c53a73e54c43","assets/node_modules/@react-navigation/elements/lib/module/assets/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png":"5d075e0c287c4f44","fonts/jetbrains-mono-cyrillic-wght-normal.woff2":"f89eaee274faa276","fonts/jetbrains-mono-latin-wght-normal.woff2":"71994b58182d2fc5","fonts/JetBrainsMono-OFL.txt":"b2fe5e8987594e9f","fonts/onest-cyrillic-ext-wght-normal.woff2":"1c1ed2f3d83ad6d6","fonts/onest-cyrillic-wght-normal.woff2":"264bbdbc32eb9e74","fonts/onest-latin-wght-normal.woff2":"68263d3805f0a5b6","fonts/onest-math-wght-normal.woff2":"2e77b6e93f73a9ea","fonts/Onest-OFL.txt":"071195d8806e226f","icon-180.png":"91fe94d5564a358b","icon-192.png":"83e9a2af43717e16","icon-512.png":"76fffe939c61651b","index.html":"07b4d8fbf2086e11","manifest.json":"0ece91c70981cde2","sql-worker.js":"b66851dea70c6edf","sqljs/sql-wasm-browser.js":"b9104418b49747fc","sqljs/sql-wasm-browser.wasm":"6918fd54c1192011","_expo/static/js/web/index-5fa6b5c714852a62453499fc0d3e138d.js":"d8ef73a0d306b5d9"};
/*
 * Работа без интернета. Список файлов с отпечатками вписывает scripts/build-web.ts.
 * Файлы отдаём только из сохранённого набора: сеть нужна для первой установки и для обновлений.
 */
var FILES = self.__FILES__ || {};
var CACHE = 'mycode-files';
var BASE = new URL('./', self.location).href;

function keyOf(path) { return BASE + '__saved/' + FILES[path] + '/' + path; }

function save(cache, path) {
  return cache.match(keyOf(path)).then(function (hit) {
    if (hit) return null; // файл не менялся с прошлой версии
    return fetch(BASE + path, { cache: 'no-cache' }).then(function (res) {
      if (!res.ok) throw new Error(path + ': ' + res.status);
      return cache.put(keyOf(path), res);
    });
  });
}

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (cache) {
    var rest = Object.keys(FILES);
    function next() { return rest.length ? save(cache, rest.shift()).then(next) : null; }
    return Promise.all([next(), next(), next(), next()]);
  }));
});

self.addEventListener('message', function (e) { if (e.data === 'activate') self.skipWaiting(); });

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (cache) {
    var keep = {};
    Object.keys(FILES).forEach(function (p) { keep[keyOf(p)] = true; });
    return cache.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { return keep[decodeURI(k.url)] || keep[k.url] ? null : cache.delete(k); }));
    });
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  var full = url.origin + url.pathname;
  if (full.indexOf(BASE) !== 0) return;
  var path = decodeURI(full.slice(BASE.length));
  if (e.request.mode === 'navigate') path = 'index.html';
  if (!FILES[path]) return;
  e.respondWith(caches.open(CACHE).then(function (cache) {
    return cache.match(keyOf(path)).then(function (hit) { return hit || fetch(e.request); });
  }));
});

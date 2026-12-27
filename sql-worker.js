/* Поток с SQLite для учебных запросов: см. src/code-runner/sql/expoEngine.web.ts */
importScripts('sqljs/sql-wasm-browser.js');
var ready = initSqlJs({ locateFile: function (f) { return 'sqljs/' + f; }, useOldExtensionFunctions: false });
var bases = {};
var next = 1;

function query(db, sql, maxRows) {
  var stmt = db.prepare(sql);
  try {
    var rows = [];
    var truncated = false;
    while (stmt.step()) {
      if (rows.length >= maxRows) { truncated = true; break; }
      rows.push(stmt.get());
    }
    return { columns: stmt.getColumnNames(), rows: rows, truncated: truncated };
  } finally {
    stmt.free();
  }
}

self.onmessage = function (e) {
  var m = e.data;
  ready.then(function (SQL) {
    var db = bases[m.db];
    if (m.op === 'open') { bases[next] = new SQL.Database(); return next++; }
    if (m.op === 'exec') { db.run(m.sql); return db.getRowsModified(); }
    if (m.op === 'query') return query(db, m.sql, m.maxRows);
    if (m.op === 'close') { if (db) db.close(); delete bases[m.db]; }
    return null;
  }).then(
    function (value) { self.postMessage({ id: m.id, ok: true, value: value }); },
    function (err) { self.postMessage({ id: m.id, ok: false, message: String((err && err.message) || err) }); }
  );
};

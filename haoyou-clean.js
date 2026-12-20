// 好游快爆响应清理：递归删除广告相关字段
(function () {
  var body = $response.body;
  if (!body) { $done({}); return; }
  var obj;
  try { obj = JSON.parse(body); } catch (e) { $done({}); return; }
  var bad = /(^|_)(ad|ads|splash|screen_?ad|popup|pop_?ad|banner_?ad|advert)(_|$)/i;
  function clean(o) {
    if (Array.isArray(o)) {
      return o.map(clean).filter(function (v) { return v !== null; });
    }
    if (o && typeof o === 'object') {
      Object.keys(o).forEach(function (k) {
        if (bad.test(k)) { delete o[k]; }
        else { o[k] = clean(o[k]); }
      });
      return o;
    }
    return o;
  }
  $done({ body: JSON.stringify(clean(obj)) });
})();

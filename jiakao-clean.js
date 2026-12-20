// 驾考宝典配置清理：移除底部导航里的报名/直播课/消息/买车入口
(function () {
  var body = $response.body;
  if (!body) { $done({}); return; }
  var obj;
  try { obj = JSON.parse(body); } catch (e) { $done({}); return; }
  var banned = ['报名', '直播课', '消息', '买车'];
  function hit(v) {
    if (!v || typeof v !== 'object') return false;
    var vals = Object.keys(v).map(function (k) { return v[k]; });
    return vals.some(function (x) {
      return typeof x === 'string' && banned.indexOf(x) !== -1;
    });
  }
  function clean(o) {
    if (Array.isArray(o)) {
      return o.filter(function (v) { return !hit(v); }).map(clean);
    }
    if (o && typeof o === 'object') {
      Object.keys(o).forEach(function (k) { o[k] = clean(o[k]); });
      return o;
    }
    return o;
  }
  $done({ body: JSON.stringify(clean(obj)) });
})();

// 驾考宝典配置清理：移除底部导航里的报名/直播课/消息入口
(function () {
  var body = $response.body;
  if (!body) { $done({}); return; }
  var obj;
  try { obj = JSON.parse(body); } catch (e) { $done({}); return; }
  var banned = ['报名', '直播课', '消息'];
  function hit(v) {
    var s = JSON.stringify(v);
    return banned.some(function (b) { return s.indexOf('"' + b + '"') !== -1; });
  }
  function clean(o) {
    if (Array.isArray(o)) {
      return o.filter(function (v) { return !(v && typeof v === 'object' && hit(v)); }).map(clean);
    }
    if (o && typeof o === 'object') {
      Object.keys(o).forEach(function (k) { o[k] = clean(o[k]); });
      return o;
    }
    return o;
  }
  $done({ body: JSON.stringify(clean(obj)) });
})();

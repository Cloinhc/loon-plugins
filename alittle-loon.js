// 一点点奶茶签到 Loon 适配层（cloinhc 转换自 ZenmoFeiShi QX 脚本，2026-12-24）
var $prefs = {
  valueForKey: function (k) { return $persistentStore.read(k); },
  setValueForKey: function (v, k) { return $persistentStore.write(v, k); }
};
var $notify = function (title, subtitle, body) {
  $notification.post(title || "", subtitle || "", body || "");
};
var $task = {
  fetch: function (opts) {
    return new Promise(function (resolve, reject) {
      var method = (opts.method || "GET").toLowerCase();
      var req = { url: opts.url, headers: opts.headers || {}, body: opts.body };
      $httpClient[method](req, function (err, resp, data) {
        if (err) return reject(new Error(String(err)));
        resolve({ statusCode: resp.status, headers: resp.headers, body: data });
      });
    });
  }
};
$httpClient.get(
  "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/refs/heads/main/alittle_sign.js",
  function (err, resp, data) {
    if (err || !data) {
      $notification.post("一点点奶茶", "原脚本加载失败", String(err || "空响应"));
      $done({});
      return;
    }
    try {
      eval(data);
    } catch (e) {
      $notification.post("一点点奶茶", "脚本运行异常", String(e && e.message || e));
      $done({});
    }
  }
);

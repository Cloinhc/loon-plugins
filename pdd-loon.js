// 拼多多打卡 Loon 适配层（cloinhc 转换，2026-12-19）
// 原脚本：ZenmoFeiShi/Qx pdddk.js（QX 版），此处做 API 兼容后加载原脚本运行。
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
// 获取 CK 开关：关时打开拼多多不抓凭证，签到照常
if (typeof $request !== "undefined" && $request && typeof $argument !== "undefined" && $argument && ($argument.getCK === false || $argument.getCK === "false")) {
  $done({});
} else {
$httpClient.get(
  "https://raw.githubusercontent.com/ZenmoFeiShi/Qx/refs/heads/main/pdddk.js",
  function (err, resp, data) {
    if (err || !data) {
      $notification.post("拼多多打卡", "原脚本加载失败", String(err || "空响应"));
      $done({});
      return;
    }
    try {
      eval(data);
    } catch (e) {
      $notification.post("拼多多打卡", "脚本运行异常", String(e && e.message || e));
      $done({});
    }
  }
);
}

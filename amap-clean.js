// 高德地图首页卡片精简（cloinhc，2026-12-19）
// 删除 cardList 中 id=30 的卡片，只保留第 1、3、4 张
try {
  var obj = JSON.parse($response.body);
  var list = obj && obj.data && obj.data.cardList;
  if (Array.isArray(list)) {
    function clean(arr) {
      var out = [];
      for (var i = 0; i < arr.length; i++) {
        var item = arr[i];
        if (item && typeof item === "object" && String(item.id) === "30") continue;
        if (Array.isArray(item)) item = clean(item);
        else if (item && typeof item === "object") {
          for (var k in item) if (Array.isArray(item[k])) item[k] = clean(item[k]);
        }
        out.push(item);
      }
      return out;
    }
    list = clean(list);
    obj.data.cardList = [list[0], list[2], list[3]].filter(function (x) { return x !== undefined; });
    $done({ body: JSON.stringify(obj) });
  } else {
    $done({});
  }
} catch (e) {
  $done({});
}

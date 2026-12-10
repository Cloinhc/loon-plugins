// 中国电信净化脚本 v2.0.0（cloinhc）
// 依据 2026-12-10 真机抓包：
// - queryHomepageMarketingFloor：删首页精选广告 hotSelection、选套餐/选好号底部横幅 bottomBannerList
//   （adList 是查账单等功能入口，不动）
// - bulletTips：弹窗提示，字段置空
// - queryHomepageAICard：首页 AI 营销卡片，可用插件开关关闭此项
// compoundADSpace 里是意见反馈/客服等功能入口，不动。
(function () {
  var url = $request.url;
  var body = $response.body;
  try {
    var obj = JSON.parse(body);
    var data = obj && obj.responseData && obj.responseData.data;
    if (!data) { $done({ body: body }); return; }

    if (url.indexOf('queryHomepageMarketingFloor') !== -1) {
      if (data.hotSelection) {
        data.hotSelection.advertisingListLeft = [];
        data.hotSelection.advertisingListRight = [];
      }
      var card = data.packageAndNumberCard;
      if (card && Array.isArray(card.tabList)) {
        card.tabList.forEach(function (tab) {
          if (Array.isArray(tab.bottomBannerList)) tab.bottomBannerList = [];
        });
      }
    } else if (url.indexOf('bulletTips') !== -1) {
      Object.keys(data).forEach(function (k) { data[k] = null; });
    } else if (url.indexOf('queryHomepageAICard') !== -1) {
      var arg = typeof $argument !== 'undefined' ? String($argument) : '';
      if (arg.indexOf('aiCard=false') === -1) {
        data.digitalPersonCard = null;
        data.topBackgroundImage = null;
      }
    }
    $done({ body: JSON.stringify(obj) });
  } catch (e) {
    $done({ body: body });
  }
})();

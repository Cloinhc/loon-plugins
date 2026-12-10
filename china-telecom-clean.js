// 中国电信净化脚本 v3.0.0（cloinhc）
// 依据 2026-12-10 真机抓包：
// - queryHomepageMarketingFloor：删首页精选广告 hotSelection、选套餐/选好号底部横幅 bottomBannerList
//   （adList 是查账单等功能入口，不动）
// - bulletTips：弹窗提示，字段置空
// - queryHomepageAICard：首页 AI 营销卡片（开关 aiCard）
// - getFeedList：首页信息流营销卡片（开关 feedClean）
// - queryMy*Card / myLiveCard：「我的」页营销卡片（开关 myClean，默认关）
// - queryTablebar：隐藏底栏「星播客/生活」（开关 hideLifeTab，默认关）
// compoundADSpace 里是意见反馈/客服等功能入口，不动；myWallet 钱包不动。
(function () {
  var url = $request.url;
  var body = $response.body;
  var arg = typeof $argument !== 'undefined' ? String($argument) : '';
  function on(key, def) {
    var m = arg.match(new RegExp(key + '=(true|false)'));
    return m ? m[1] === 'true' : def;
  }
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
      if (on('aiCard', true)) {
        data.digitalPersonCard = null;
        data.topBackgroundImage = null;
      }
    } else if (url.indexOf('getFeedList') !== -1) {
      if (on('feedClean', true) && Array.isArray(data.feedList)) {
        data.feedList = [];
      }
    } else if (/queryMy(Privilege|Family|Storage|AiRingtone|Life)Card|myTravelCardNew|myLiveCard/.test(url)) {
      if (on('myClean', false)) {
        obj.responseData.data = {};
      }
    } else if (url.indexOf('queryTablebar') !== -1) {
      if (on('hideLifeTab', false)) {
        ['tableBarInfos', 'tableBarInfosForPremiumEdition'].forEach(function (k) {
          if (Array.isArray(data[k])) {
            data[k] = data[k].filter(function (t) {
              return t.channelName !== '星播客' && t.channelName !== '生活';
            });
          }
        });
      }
    }
    $done({ body: JSON.stringify(obj) });
  } catch (e) {
    $done({ body: body });
  }
})();

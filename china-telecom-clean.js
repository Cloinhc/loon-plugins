// 中国电信净化脚本 v3.1.0（cloinhc）
// 依据 2026-12-10 真机抓包，2026-12-13 优化：
// - 只在真正改动时才返回新 body，未改动原样放行
// - hideLifeTab 默认开（隐藏底栏「生活/星播客」）
// 接口说明：
// - queryHomepageMarketingFloor：删首页精选广告 hotSelection、选套餐/选好号底部横幅 bottomBannerList
//   （adList 是查账单等功能入口，不动）
// - bulletTips：弹窗提示，字段置空
// - queryHomepageAICard：首页 AI 营销卡片（开关 aiCard）
// - getFeedList：首页信息流营销卡片（开关 feedClean）
// - queryMy*Card / myLiveCard：「我的」页营销卡片（开关 myClean，默认关）
// - queryTablebar：隐藏底栏「生活/星播客」（开关 hideLifeTab，默认开）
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
    if (!data) { $done({}); return; }
    var changed = false;

    if (url.indexOf('queryHomepageMarketingFloor') !== -1) {
      // 置空列表会触发 App 内置默认营销卡片，整段置 null 才能让模块消失
      if (data.hotSelection !== null) { data.hotSelection = null; changed = true; }
      var card = data.packageAndNumberCard;
      if (card && Array.isArray(card.tabList)) {
        card.tabList.forEach(function (tab) {
          if (Array.isArray(tab.bottomBannerList) && tab.bottomBannerList.length) {
            tab.bottomBannerList = [];
            changed = true;
          }
        });
      }
    } else if (url.indexOf('bulletTips') !== -1) {
      Object.keys(data).forEach(function (k) {
        if (data[k] !== null) { data[k] = null; changed = true; }
      });
    } else if (url.indexOf('queryHomepageAICard') !== -1) {
      if (on('aiCard', true)) {
        if (data.digitalPersonCard !== null) { data.digitalPersonCard = null; changed = true; }
        if (data.topBackgroundImage !== null) { data.topBackgroundImage = null; changed = true; }
      }
    } else if (url.indexOf('getFeedList') !== -1) {
      if (on('feedClean', true) && Array.isArray(data.feedList) && data.feedList.length) {
        data.feedList = [];
        changed = true;
      }
    } else if (/queryMy(Privilege|Family|Storage|AiRingtone|Life)Card|myTravelCardNew|myLiveCard/.test(url)) {
      if (on('myClean', false) && Object.keys(data).length) {
        obj.responseData.data = {};
        changed = true;
      }
    } else if (url.indexOf('queryTablebar') !== -1) {
      if (on('hideLifeTab', true)) {
        ['tableBarInfos', 'tableBarInfosForPremiumEdition'].forEach(function (k) {
          if (Array.isArray(data[k])) {
            var next = data[k].filter(function (t) {
              return t.channelName !== '星播客' && t.channelName !== '生活';
            });
            if (next.length !== data[k].length) { data[k] = next; changed = true; }
          }
        });
      }
    }
    $done(changed ? { body: JSON.stringify(obj) } : {});
  } catch (e) {
    $done({});
  }
})();

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/PlatformConfig.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { isMoneyTreeEnabled } from './ReleaseFeatureFlags';

const e = cclegacy;
const d = isMoneyTreeEnabled;

var t;
var n;
var i;
var r;
var c;
var p = {rewardedVideoAdUnitIds:{},interstitialEnabled:!1,interstitialAdUnitId:""};
var I = ["stamina","double_reward","revive","deity_select_all","shop_item","blessing_wheel","expired_item_retention"].concat(d()?["money_tree"]:[],["skin_unlock","weapon_fragment_sweep","battle_speed","emergency_knockback","ad_shovel"]);
var l = "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";
var o = "111111";
var A = "tap1111111111111111";
var E = {douyin:"tt111111111111111111",wechat:"wx1111111111111111",kuaishou:"ks111111111111111111",jingdong:l,taptap:o};
var s = "1l66m408b9hb9a4ioh";
var f = "4f0a10nhk1ef5ghqfj";
var u = "65i7k2j22bi84gmg95";
var _ = "32pxvf3xor247oicje";
var g = "57dq3gcn8dd2rc0pu7";
var m = "57dq3gcn8dd2rc0pu7";
var D = "ab8glb14pa62i8jufi";
var b = "4fe57i1bh19rka63q8";
var w = "4mfc4eai1ci28c7o80";
var h = "https://mmocgame.qpic.cn/wechatgame/vYYjJEO2TfT4gEdnhtczXtaWwmNdE4xWAyKvtgT7B9QWoTHK7b54FIiaicKwnufCZl/0";
var T = {innerLink:'openapp.jdmobile://virtual?params={"category":"jump","des":"jdmp","appId":"'+l+'","vapptype":"202"}',outerLink:"https://miniapp-fe.jd.com/myshare?category=jump&des=jdmp&vapptype=202&appId="+l};
var C = ((t={})[l]={linkId:"QaD6i_q9FxtOqxCdC4G6yw",advTimerIds:["RbdRpsPwij8rem9P57txdg","2NTyRSJgGTZCyC_23QufIA","qKA4FXr2gewMn2h3REIr0A"]},t);
var U = "1059661";
var N = {tt111111111111111111:{defaultMaterialId:f,adAndShareMaterialId:s},tt222222222222222222:{defaultMaterialId:_,adAndShareMaterialId:u},tt333333333333333333:{defaultMaterialId:m,adAndShareMaterialId:g}};
var k = {imageUrl:h};

function y(a){return I.reduce((function(e,d){return e[d]=a,e}),{})}
function x(a){return I.reduce((function(e,d){return e[d]=a,e}),{})}
function V(a,e){var d,t=null!=(d=AD_CONFIGS_BY_PLATFORM[a])?d:{},n=null!=e?e:"";return{platform:a,appId:n,ads:n&&t[n]?t[n]:p}}
function O(a,e){var d;return!!e&&!(null==(d=AD_CONFIGS_BY_PLATFORM[a])||!d[e])}

export const JINGDONG_APP_ID_F0B3 = "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";

export const TAPTAP_MINI_APP_ID_885927 = "111111";

export const TAPTAP_RUNTIME_APP_ID = "tap1111111111111111";

export const TAPTAP_MEDIA_ID_1104775 = "1104775";

export const DEFAULT_APP_ID_BY_PLATFORM = {douyin:"tt111111111111111111",wechat:"wx1111111111111111",kuaishou:"ks111111111111111111",jingdong:l,taptap:o};

export const DOUYIN_TT89_AD_AND_SHARE_MATERIAL_ID = "1l66m408b9hb9a4ioh";

export const DOUYIN_TT89_DEFAULT_MATERIAL_ID = "4f0a10nhk1ef5ghqfj";

export const DOUYIN_TT163_AD_AND_SHARE_MATERIAL_ID = "65i7k2j22bi84gmg95";

export const DOUYIN_TT163_DEFAULT_MATERIAL_ID = "32pxvf3xor247oicje";

export const DOUYIN_TTECB_AD_AND_SHARE_MATERIAL_ID = "57dq3gcn8dd2rc0pu7";

export const DOUYIN_TTECB_DEFAULT_MATERIAL_ID = "57dq3gcn8dd2rc0pu7";

export const DOUYIN_AD_AND_SHARE_MATERIAL_ID = s;

export const DOUYIN_DEFAULT_MATERIAL_ID = f;

export const DOUYIN_TT89_REWARDED_VIDEO_AD_UNIT_ID = "ab8glb14pa62i8jufi";

export const DOUYIN_TT163_REWARDED_VIDEO_AD_UNIT_ID = "4fe57i1bh19rka63q8";

export const DOUYIN_TTECB_REWARDED_VIDEO_AD_UNIT_ID = "4mfc4eai1ci28c7o80";

export const WECHAT_SHARE_IMAGE_URL = "https://mmocgame.qpic.cn/wechatgame/vYYjJEO2TfT4gEdnhtczXtaWwmNdE4xWAyKvtgT7B9QWoTHK7b54FIiaicKwnufCZl/0";

export const JINGDONG_SHARE_LINKS = {innerLink:'openapp.jdmobile://virtual?params={"category":"jump","des":"jdmp","appId":"'+l+'","vapptype":"202"}',outerLink:"https://miniapp-fe.jd.com/myshare?category=jump&des=jdmp&vapptype=202&appId="+l};

export const JINGDONG_REWARDED_AD_CONFIGS_BY_APP_ID = ((t={})[l]={linkId:"QaD6i_q9FxtOqxCdC4G6yw",advTimerIds:["RbdRpsPwij8rem9P57txdg","2NTyRSJgGTZCyC_23QufIA","qKA4FXr2gewMn2h3REIr0A"]},t);

export const TAPTAP_REWARDED_VIDEO_AD_UNIT_ID = "1059661";

export const DOUYIN_SHARE_MATERIAL_CONFIGS_BY_APP_ID = {tt111111111111111111:{defaultMaterialId:f,adAndShareMaterialId:s},tt222222222222222222:{defaultMaterialId:_,adAndShareMaterialId:u},tt333333333333333333:{defaultMaterialId:m,adAndShareMaterialId:g}};

export const WECHAT_SHARE_MATERIAL_CONFIG = {imageUrl:h};

export const AD_CONFIGS_BY_PLATFORM = {douyin:{tt111111111111111111:{rewardedVideoAdUnitIds:y(D),interstitialEnabled:!1,interstitialAdUnitId:""},tt222222222222222222:{rewardedVideoAdUnitIds:y(b),interstitialEnabled:!1,interstitialAdUnitId:""},tt333333333333333333:{rewardedVideoAdUnitIds:y(w),interstitialEnabled:!1,interstitialAdUnitId:""}},wechat:{wx1111111111111111:{rewardedVideoAdUnitIds:x("adunit-3d8c8a1784aa4f1d"),interstitialEnabled:!1,interstitialAdUnitId:""},wx2222222222222222:{rewardedVideoAdUnitIds:x("adunit-4d9659bc1dd2463c"),interstitialEnabled:!1,interstitialAdUnitId:""},wx3333333333333333:{rewardedVideoAdUnitIds:x("adunit-dc7c74ae67535a89"),interstitialEnabled:!1,interstitialAdUnitId:""},wx4444444444444444:{rewardedVideoAdUnitIds:x("adunit-5bbc89cb0b6049b7"),interstitialEnabled:!1,interstitialAdUnitId:""},wx5555555555555555:{rewardedVideoAdUnitIds:x("adunit-2d641a631aa77cb0"),interstitialEnabled:!1,interstitialAdUnitId:""},wx6666666666666666:{rewardedVideoAdUnitIds:x("adunit-b1dc8e3c10a268a0"),interstitialEnabled:!1,interstitialAdUnitId:""},wx7777777777777777:{rewardedVideoAdUnitIds:x("adunit-84c02f2259981e5e"),interstitialEnabled:!1,interstitialAdUnitId:""},wx8888888888888888:{rewardedVideoAdUnitIds:x("adunit-26521bd718be4097"),interstitialEnabled:!1,interstitialAdUnitId:""},wx9999999999999999:{rewardedVideoAdUnitIds:x("adunit-e11687511774a062"),interstitialEnabled:!1,interstitialAdUnitId:""},wxaaaaaaaaaaaaaa:{rewardedVideoAdUnitIds:x("adunit-02aa3ed67ea4cc83"),interstitialEnabled:!1,interstitialAdUnitId:""}},kuaishou:{ks111111111111111111:{rewardedVideoAdUnitIds:x("2300049331_01"),interstitialEnabled:!1,interstitialAdUnitId:""},ks222222222222222222:{rewardedVideoAdUnitIds:x("2300054708_01"),interstitialEnabled:!1,interstitialAdUnitId:""}},jingdong:(n={},n[l]={rewardedVideoAdUnitIds:{},interstitialEnabled:!1,interstitialAdUnitId:""},n),taptap:(i={},i[o]={rewardedVideoAdUnitIds:x(U),interstitialEnabled:!1,interstitialAdUnitId:""},i[A]={rewardedVideoAdUnitIds:x(U),interstitialEnabled:!1,interstitialAdUnitId:""},i)};

export const DOUYIN_PLATFORM_CONFIG = V("douyin",E.douyin);

export const WECHAT_PLATFORM_CONFIG = V("wechat",E.wechat);

export const KUAISHOU_PLATFORM_CONFIG = V("kuaishou",E.kuaishou);

export const JINGDONG_PLATFORM_CONFIG = V("jingdong",E.jingdong);

export const TAPTAP_PLATFORM_CONFIG = V("taptap",E.taptap);

export const PARTNER_SDK_PACKAGE_CONFIGS = {douyin:{tt111111111111111111:{platform:"douyin",packageName:"取经路上全是妖-抖小",appId:"tt111111111111111111",gameId:"1362",channelId:"100001349",appKey:"EC7599E93464A0E1283D77357851EAED",gameVersion:"1362",enabled:!0,ads:AD_CONFIGS_BY_PLATFORM.douyin.tt111111111111111111},tt222222222222222222:{platform:"douyin",packageName:"取经路上全是妖-抖小",appId:"tt222222222222222222",gameId:"1362",channelId:"100001350",appKey:"EC7599E93464A0E1283D77357851EAED",gameVersion:"1362",enabled:!0,ads:AD_CONFIGS_BY_PLATFORM.douyin.tt222222222222222222},tt333333333333333333:{platform:"douyin",packageName:"取经路上全是妖-抖小",appId:"tt333333333333333333",gameId:"1362",channelId:"100001371",appKey:"EC7599E93464A0E1283D77357851EAED",gameVersion:"1362",enabled:!0,ads:AD_CONFIGS_BY_PLATFORM.douyin.tt333333333333333333}},wechat:{wx1111111111111111:{platform:"wechat",packageName:"取经路上全是妖",appId:"wx1111111111111111",gameId:"1362",channelId:"100001347",appKey:"EC7599E93464A0E1283D77357851EAED",gameVersion:"1362",enabled:!0,ads:AD_CONFIGS_BY_PLATFORM.wechat.wx1111111111111111},wx2222222222222222:{platform:"wechat",packageName:"取经路上全是妖",appId:"wx2222222222222222",gameId:"1362",channelId:"100001361",appKey:"EC7599E93464A0E1283D77357851EAED",gameVersion:"1362",enabled:!0,ads:AD_CONFIGS_BY_PLATFORM.wechat.wx2222222222222222},wx3333333333333333:{platform:"wechat",packageName:"取经路上全是妖",appId:"wx3333333333333333",gameId:"1362",channelId:"100001362",appKey:"EC7599E93464A0E1283D77357851EAED",gameVersion:"1362",enabled:!0,ads:AD_CONFIGS_BY_PLATFORM.wechat.wx3333333333333333},wx4444444444444444:{platform:"wechat",packageName:"取经路上全是妖",appId:"wx4444444444444444",gameId:"1362",channelId:"100001346",appKey:"EC7599E93464A0E1283D77357851EAED",gameVersion:"1362",enabled:!0,ads:AD_CONFIGS_BY_PLATFORM.wechat.wx4444444444444444},wx5555555555555555:{platform:"wechat",packageName:"取经路上全是妖",appId:"wx5555555555555555",gameId:"1362",channelId:"100001367",appKey:"EC7599E93464A0E1283D77357851EAED",gameVersion:"1362",enabled:!0,ads:AD_CONFIGS_BY_PLATFORM.wechat.wx5555555555555555},wx6666666666666666:{platform:"wechat",packageName:"取经路上全是妖",appId:"wx6666666666666666",gameId:"1362",channelId:"100001374",appKey:"EC7599E93464A0E1283D77357851EAED",gameVersion:"1362",enabled:!0,ads:AD_CONFIGS_BY_PLATFORM.wechat.wx6666666666666666},wx7777777777777777:{platform:"wechat",packageName:"取经路上全是妖",appId:"wx7777777777777777",gameId:"1362",channelId:"100001389",appKey:"EC7599E93464A0E1283D77357851EAED",amsEnabled:!1,gameVersion:"1362",enabled:!0,ads:AD_CONFIGS_BY_PLATFORM.wechat.wx7777777777777777},wx8888888888888888:{platform:"wechat",packageName:"取经路上全是妖",appId:"wx8888888888888888",gameId:"1362",channelId:"100001399",appKey:"EC7599E93464A0E1283D77357851EAED",gameVersion:"1362",enabled:!0,ads:AD_CONFIGS_BY_PLATFORM.wechat.wx8888888888888888},wx9999999999999999:{platform:"wechat",packageName:"取经路上全是妖",appId:"wx9999999999999999",gameId:"1362",channelId:"100001407",appKey:"EC7599E93464A0E1283D77357851EAED",gameVersion:"1362",enabled:!0,ads:AD_CONFIGS_BY_PLATFORM.wechat.wx9999999999999999},wxaaaaaaaaaaaaaa:{platform:"wechat",packageName:"取经路上全是妖",appId:"wxaaaaaaaaaaaaaa",gameId:"1362",channelId:"100001417",appKey:"EC7599E93464A0E1283D77357851EAED",gameVersion:"1362",enabled:!0,ads:AD_CONFIGS_BY_PLATFORM.wechat.wxaaaaaaaaaaaaaa}},kuaishou:{ks111111111111111111:{platform:"kuaishou",packageName:"取经路上全是妖",appId:"ks111111111111111111",gameId:"1362",channelId:"100001370",appKey:"EC7599E93464A0E1283D77357851EAED",gameVersion:"1362",enabled:!0,ads:AD_CONFIGS_BY_PLATFORM.kuaishou.ks111111111111111111},ks222222222222222222:{platform:"kuaishou",packageName:"取经路上全是妖",appId:"ks222222222222222222",gameId:"1362",channelId:"100001376",appKey:"EC7599E93464A0E1283D77357851EAED",gameVersion:"1362",enabled:!0,ads:AD_CONFIGS_BY_PLATFORM.kuaishou.ks222222222222222222}},jingdong:(r={},r[l]={platform:"jingdong",packageName:"取经路上全是妖",appId:l,gameId:"1362",channelId:"100001383",appKey:"EC7599E93464A0E1283D77357851EAED",appSecret:"AB0FDB32C37C57CD8670DBA4014679D4",gameVersion:"1362",enabled:!0,ads:AD_CONFIGS_BY_PLATFORM.jingdong[l]},r),taptap:(c={},c[o]={platform:"taptap",packageName:"取经路上全是妖-TapTap",appId:o,gameId:"1362",channelId:"100001384",appKey:"EC7599E93464A0E1283D77357851EAED",gameVersion:"1362",enabled:!0,ads:AD_CONFIGS_BY_PLATFORM.taptap[o]},c[A]={platform:"taptap",packageName:"取经路上全是妖-TapTap",appId:o,gameId:"1362",channelId:"100001384",appKey:"EC7599E93464A0E1283D77357851EAED",gameVersion:"1362",enabled:!0,ads:AD_CONFIGS_BY_PLATFORM.taptap[A]},c)};

export function createDouyinPlatformConfig(a){return V("douyin",a)}

export function createJingdongPlatformConfig(a){return V("jingdong",a)}

export function createKuaishouPlatformConfig(a){return V("kuaishou",a)}

export function createPartnerSdkPackageConfig(a,e){var d,t,n=null!=e?e:"",i=null!=(d=P[a])?d:{},r=n&&null!=(t=i[n])?t:null;if(r)return r;return{platform:a,packageName:"",appId:n,gameId:"",channelId:"",appKey:"",appSecret:"",gameVersion:"",enabled:!1,ads:p}}

export const createPlatformAdConfig = V;

export function createTapTapPlatformConfig(a){return V("taptap",a)}

export function createWechatPlatformConfig(a){return V("wechat",a)}

export function getDouyinShareMaterialConfig(a){var e;return null!=(e=N[null!=a?a:""])?e:N[E.douyin]}

export function getJingdongRewardedAdConfig(a){if(!a)return null;var e=C[a];if(!e||0===e.advTimerIds.length)return null;return{linkId:e.linkId,advTimerId:e.advTimerIds[Math.floor(Math.random()*e.advTimerIds.length)]}}

export function getJingdongShareLinkConfig(a){return T}

export function getWechatShareMaterialConfig(a){return k}

export function hasDouyinAdConfig(a){return O("douyin",a)}

export function hasKuaishouAdConfig(a){return O("kuaishou",a)}

export function hasPartnerSdkPackageConfig(a,e){var d;return!!e&&!(null==(d=P[a])||!d[e])}

export const hasPlatformAdConfig = O;

export function hasTapTapAdConfig(a){return O("taptap",a)}

export function hasWechatAdConfig(a){return O("wechat",a)}

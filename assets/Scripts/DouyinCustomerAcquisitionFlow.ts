// @ts-nocheck
// 逆向生成自 chunks:///_virtual/DouyinCustomerAcquisitionFlow.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { GameLocalStorage } from './GameLocalStorage';
import { DEFAULT_APP_ID_BY_PLATFORM } from './PlatformConfig';
import { PlatformSDK } from './PlatformSDK';

const t = cclegacy;
const e = GameLocalStorage;
const n = DEFAULT_APP_ID_BY_PLATFORM;
const i = PlatformSDK;

var u;
var o;
var a = n.douyin;
var c = [{contentId:"CONTENT14076672002",trialOrder:1},{contentId:"CONTENT_ACQUISITION_PRESET_02",trialOrder:2},{contentId:"CONTENT_ACQUISITION_PRESET_03",trialOrder:3},{contentId:"CONTENT_ACQUISITION_PRESET_04",trialOrder:4},{contentId:"CONTENT_ACQUISITION_PRESET_05",trialOrder:5},{contentId:"CONTENT_ACQUISITION_PRESET_06",trialOrder:6},{contentId:"CONTENT_ACQUISITION_PRESET_07",trialOrder:7},{contentId:"CONTENT_ACQUISITION_PRESET_08",trialOrder:8}];
var d = ((u={})[a]=c,u.tt222222222222222222=[{contentId:"CONTENT14056866818",trialOrder:1}],u.tt333333333333333333=[{contentId:"CONTENT13813564674",trialOrder:1}],u);
var l = ((o={})[a]="CONTENT13615952642",o.tt222222222222222222="CONTENT14193276674",o.tt333333333333333333="CONTENT13801448194",o);
var s = c;
var f = "cdyyg_player_records_v1";
var _ = "cdyyg_daily_run_v1";
var y = "cdyyg_trial_checkpoint_v1";
var T = "cdyyg_stamina_v2";
var v = "cdyyg_coin_v1";
var I = "cdyyg_weapon_inventory_v1";
var O = "cdyyg_shop_items_v1";
var h = "cdyyg_shop_offer_round_v1";
var C = "cdyyg_blessing_wheel_v1";
var N = "cdyyg_stamina_reward_window_v1";
var g = 100;

function A(r){return void 0===r&&(r=i.getFeedLaunchInfo()),!!r.isFeedDirect&&(!!S(r)&&("acquisition"===r.channel||2===r.feedGameChannel||void 0===r.feedGameChannel))}
function m(r){void 0===r&&(r=i.getFeedLaunchInfo());var t=S(r);return t&&A(r)?t.trialOrder:void 0}
function E(r){return void 0===r&&(r=i.getFeedLaunchInfo()),A(r)&&!P()}
function S(r){var t;void 0===r&&(r=i.getFeedLaunchInfo());var e=D(r.feedGameContentId);return e&&null!=(t=R().find((function(r){return D(r.contentId)===e})))?t:null}
function R(){var r,t=F();return null!=(r=d[t])?r:d[a]}
function D(r){return(null!=r?r:"").trim()}
function F(){try{var r,t;return null!=(r=null==(t=tt)||null==t.getAccountInfoSync||null==(t=t.getAccountInfoSync())||null==(t=t.miniProgram)?void 0:t.appId)?r:a}catch(r){return a}}
function P(){return function(){var r=U(f);if(!r)return!1;return q(r.highestTrialOrder)>1||q(r.highestClearedTrialOrder)>0||q(r.totalTrialClears)>0||q(r.lastReachedAt)>0||q(r.lastClearedAt)>0}()||function(){var r=w(L(_));if(!b(r))return!1;return q(r.currentTrialOrder)>1||q(r.currentCycle)>1||q(r.highestReachedThisWeek)>1||q(r.highestCycleReachedThisWeek)>1||q(r.highestReachedToday)>1||q(r.runCount)>0||q(r.lastBattleStartedAt)>0||q(r.lastBattleClearedAt)>0||M(r.clearedTrialIds)>0}()||function(){var r=U(y);if(!r)return!1;return q(r.currentTrialOrder)>1||q(r.currentCycle)>1||q(r.updatedAt)>0}()||function(){var r=U(T);if(!r)return!1;return q(r.stamina,60)<60||q(r.lastRecoveryAt)>0||q(r.offlineRecoveryProgressMs)>0}()||p(v,g)!==g||function(){var r=L(I);if(Array.isArray(r))return r.length>0;if(!b(r))return!1;return M(r.ownedWeaponIds)>0}()||!!(r=U("cdyyg_weapon_hall_equipment_v1"))&&Object.keys(r).length>0||p("cdyyg_title_level_v1")>0||function(){var r=w(L(O));if(!b(r))return!1;return M(r.active)>0||M(r.passive)>0}()||function(){var r=w(L(h));if(!b(r))return!1;return M(r.offers)>0||!0===r.purchased}()||function(){var r=w(L(C));if(!b(r))return!1;return!0===r.freeDrawUsed||q(r.freeShovelCount)>0||M(r.recentRewardKeys)>0}()||function(r){var t=L(r);return!0===t||"true"===t||1===t||"1"===t}("cdyyg_stamina_reward_daily_v1")||function(){var r=U(N);if(!r)return!1;return q(r.videoClaims)>0||q(r.shareClaims)>0}();var r}
function p(r,t){void 0===t&&(t=0);var e=L(r);return null==e||""===e?t:q(e,t)}
function U(r){var t=L(r);return b(t)?t:null}
function L(r){var t=null;try{t=e.getItem(r)}catch(r){return null}if(null===t||""===t)return null;try{return JSON.parse(t)}catch(r){return t}}
function w(r){return b(r)&&Object.prototype.hasOwnProperty.call(r,"state")?r.state:r}
function b(r){return!!r&&"object"==typeof r&&!Array.isArray(r)}
function q(r,t){void 0===t&&(t=0);var e=Number(null!=r?r:t);return Number.isFinite(e)?Math.floor(e):t}
function M(r){return Array.isArray(r)?r.length:0}

export const DOUYIN_CUSTOMER_ACQUISITION_CONTENT_PRESETS = c;

export const DOUYIN_CUSTOMER_ACQUISITION_CONTENT_ID = s[0].contentId;

export const DOUYIN_CUSTOMER_ACQUISITION_TRIAL_ORDER = s[0].trialOrder;

export const getDouyinCustomerAcquisitionContentPreset = S;

export const getDouyinCustomerAcquisitionTrialOrder = m;

export function getDouyinCustomerAcquisitionTrialOrderOverride(r,t){void 0===r&&(r=i.getFeedLaunchInfo());void 0===t&&(t=!P());var e=m(r);return t?e:void 0}

export function getDouyinFeedRevisitContentId(){var r,t=F();return null!=(r=l[t])?r:l[a]}

export const hasLocalPlayerProgressData = P;

export const isDouyinCustomerAcquisitionFeedLaunch = A;

export const isDouyinCustomerAcquisitionNewUserLaunch = E;

export function shouldAutoConfirmDouyinCustomerAcquisitionDeitySelection(r){var t,e,n=Math.max(1,Math.floor(Number(r.trialOrder)||1)),u=S(null!=(t=r.info)?t:i.getFeedLaunchInfo());return u?u.trialOrder===n&&(!0===r.isNewUserAcquisition||E(null!=(e=r.info)?e:i.getFeedLaunchInfo())):!0===r.isNewUserAcquisition&&function(r){return R().some((function(t){return Math.max(1,Math.floor(Number(t.trialOrder)||1))===r}))}(n)}

export function shouldAutoStartDouyinCustomerAcquisitionFromLobby(r){void 0===r&&(r=i.getFeedLaunchInfo());return E(r)}

export function shouldFastStartDouyinCustomerAcquisitionFromVisibleLobby(r){void 0===r&&(r=i.getFeedLaunchInfo());return"active"===r.status&&E(r)}

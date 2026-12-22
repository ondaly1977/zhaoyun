// @ts-nocheck
// 逆向生成自 chunks:///_virtual/WechatDirectPlayAcquisitionParameters.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const n = cclegacy;

var e = "dp_map";
var r = "dp_hero";
var a = "minigame_direct_debug";
var i = ["map_black_wind_01","map_black_wind_02","map_black_wind_03","map_black_wind_04","map_black_wind_05","map_black_wind_06","map_black_wind_07","map_black_wind_08"];
var o = [["hero_char_wu","hero_char_kong"],["hero_char_di_bajie_ba","hero_char_di_bajie_jie"],["hero_char_di_lijing_li","hero_char_di_lijing_jing"],["hero_char_di_shaseng_sha","hero_char_di_shaseng_seng"],["hero_char_di_weizheng_wei","hero_char_di_weizheng_zheng"],["hero_char_tian_change_chang","hero_char_tian_change_e"],["hero_char_tian_nezha_ne","hero_char_tian_nezha_zha"],["hero_char_tian_yangjian_yang","hero_char_tian_yangjian_jian"],["hero_char_youming_mamian_ma","hero_char_youming_mamian_mian"],["hero_char_youming_mengpo_meng","hero_char_youming_mengpo_po"],["hero_char_youming_niutou_niu","hero_char_youming_niutou_tou"],["hero_char_youming_niutou_niu","hero_char_youming_mamian_ma"],["hero_char_youming_yanwang_wang","hero_char_youming_mengpo_po"],["hero_char_youming_yanwang_yan","hero_char_youming_yanwang_wang"]];

function h(_){if("number"==typeof _)return Number.isSafeInteger(_)&&_>0?_:null;if("string"!=typeof _||!/^[1-9]\d*$/.test(_))return null;var n=Number(_);return Number.isSafeInteger(n)?n:null}

export const WECHAT_DIRECT_PLAY_MAP_PARAMETER = "dp_map";

export const WECHAT_DIRECT_PLAY_HERO_PARAMETER = "dp_hero";

export const WECHAT_DIRECT_PLAY_DEBUG_PARAMETER = "minigame_direct_debug";

export function isWechatDirectPlayCustomization(_){if(!_||"object"!=typeof _)return!1;var n=_;if("string"!=typeof n.mapId||!i.some((function(_){return _===n.mapId}))||!Array.isArray(n.openingHeroUnitIds)||2!==n.openingHeroUnitIds.length)return!1;return o.some((function(_){var e,r;return _[0]===(null==(e=n.openingHeroUnitIds)?void 0:e[0])&&_[1]===(null==(r=n.openingHeroUnitIds)?void 0:r[1])}))}

export function isWechatDirectPlayDebugLaunchQuery(_){return"true"===(null==_?void 0:_[a])}

export function resolveWechatDirectPlayCustomization(_){if(!_)return null;var n=h(_[e]),a=h(_[r]),t=null===n?void 0:i[n-1],u=null===a?void 0:o[a-1];if(!t||!u)return null;return{mapId:t,openingHeroUnitIds:[u[0],u[1]]}}

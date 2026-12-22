// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleUnitLevelVisuals.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';

const i = extendsHelper;
const e = cclegacy;

var a = "_lv5";
var _ = {blade:{sourceWidth:40,sourceHeight:86},spear:{sourceWidth:25,sourceHeight:86},bow:{sourceWidth:88,sourceHeight:44},hammer:{sourceWidth:60,sourceHeight:100}};
var t = {blade:"units_knife",spear:"units_spear",bow:"units_bow",hammer:"units_hammer"};
var u = i({},{blade:"units_knife_6",spear:"units_spear_6",bow:"units_bow_6",hammer:"units_hammer_6"},{wu:"tian_wukong_wu2",kong:"tian_wukong_kong2",di_bajie_ba:"di_bajie_ba2",di_bajie_jie:"di_bajie_jie2",di_lijing_jing:"di_lijing_jing2",di_lijing_li:"di_lijing_li2",di_shaseng_seng:"di_shaseng_seng2",di_shaseng_sha:"di_shaseng_sha2",di_weizheng_wei:"di_weizheng_wei2",di_weizheng_zheng:"di_weizheng_zheng2",tian_change_chang:"tian_change_chang2",tian_change_e:"tian_change_e2",tian_nezha_ne:"tian_nezha_ne2",tian_nezha_zha:"tian_nezha_zha2",tian_yangjian_jian:"tian_yangjian_jian2",tian_yangjian_yang:"tian_yangjian_yang2",youming_mamian_ma:"youming_mamian_ma2",youming_mamian_mian:"youming_mamian_mian2",youming_mengpo_meng:"youming_mengpo_meng2",youming_mengpo_po:"youming_mengpo_po2",youming_niutou_niu:"youming_niutou_niu2",youming_niutou_tou:"youming_niutou_tou2",youming_yanwang_wang:"youming_yanwang_wang2",youming_yanwang_yan:"youming_yanwang_yan2"});

function g(n){var i=s(n),e=u[i];return e?"textures/battle/units/"+e+"/spriteFrame":null}
function s(n){if(!n.endsWith(a))return n;var i=n.slice(0,-a.length);return u[i]?i:n}

export function getBasicUnitBaseSpritePath(n){var i=t[n];return i?"textures/battle/units/"+i+"/spriteFrame":null}

export function getBasicUnitLevelSpritePath(n,i){return 5===i?g(n):null}

export function getBasicUnitLevelSpriteSize(n,i){var e;if(5!==i)return null;var a=s(n);return null!=(e=_[a])?e:null}

export const getUnitBaseSpriteKey = s;

export function getUnitLevel5SpriteKey(n){return u[n]?""+n+a:null}

export const getUnitLevel5SpritePath = g;

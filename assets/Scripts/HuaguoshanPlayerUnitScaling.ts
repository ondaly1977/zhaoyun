// @ts-nocheck
// 逆向生成自 chunks:///_virtual/HuaguoshanPlayerUnitScaling.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';

const t = extendsHelper;
const a = cclegacy;

var n = 15;
var r = new Set(["blade","spear","bow","hammer"]);
var u = {blade:{assetId:"units_knife",sourceWidth:40,sourceHeight:100},spear:{assetId:"units_spear",sourceWidth:40,sourceHeight:100},bow:{assetId:"units_bow",sourceWidth:100,sourceHeight:40},hammer:{assetId:"units_hammer",sourceWidth:60,sourceHeight:100}};

function l(e){return!!e&&r.has(e)}
function i(e,t){return"hgs_"+e+"_lv"+Math.max(1,Math.floor(t))}
function o(e,t){return l(e)?"hgs_"+e+"_form"+(t>=11?3:t>=6?2:1):null}
function s(e){var t=e.match(/^hgs_(blade|spear|bow|hammer)_form([123])$/);if(!t)return null;var a=u[t[1]];if(!a)return null;var n="1"===t[2]?"":t[2];return"textures/battle/units_hgs/"+a.assetId+n+"/spriteFrame"}
function h(e){var t,a=e.match(/^hgs_(blade|spear|bow|hammer)_form[123]$/);return a&&null!=(t=u[a[1]])?t:null}
function c(e,a){var r=Math.max(1,Math.floor(a));if(r>n)return null;var u=g(e,r);return u?t({id:i(e,r)},u,{unitClass:"soldier",level:r}):null}
function g(e,a){var n=o(e,a),r=n?s(n):null,u=n?h(n):null;return r&&u?t({type:e,spritePath:r},u):null}
function f(e,a,r){var u,o;if(!l(a))return null;var s=Math.min(n,Math.max(1,Math.floor(r))),h=e.getUnit(a+"_lv"+Math.min(s,5));if(s<=5)return t({},h,{id:i(a,s),mergeTo:s>=n?null:i(a,s+1)});var c=e.getUnit(a+"_lv5"),g=null!=(u=null!=(o=c.attackDamage)?o:c.attack)?u:1;return t({},c,{id:i(a,s),level:s,attackDamage:Math.max(1,Math.round(g*Math.pow(1.32,s-5))),mergeTo:s>=n?null:i(a,s+1)})}

export const HUAGUOSHAN_PLAYER_UNIT_MAX_LEVEL = 15;

export const createHuaguoshanBasicSoldierHandUnit = c;

export function createHuaguoshanBasicSoldierHandUnitFromRuntime(e){return c(e.type,e.level)}

export const createHuaguoshanPlayerUnitConfig = f;

export function createNextHuaguoshanPlayerUnitConfig(e,t){if(t.level>=n)return null;return f(e,t.type,t.level+1)}

export const getHuaguoshanHandUnitVisual = g;

export const getHuaguoshanPlayerUnitConfigId = i;

export const getHuaguoshanPlayerUnitSpriteKey = o;

export const getHuaguoshanPlayerUnitSpritePath = s;

export const getHuaguoshanPlayerUnitSpriteSize = h;

export const isHuaguoshanScalablePlayerUnitType = l;

export function parseHuaguoshanPlayerUnitConfigId(e){var t=null==e?void 0:e.match(/^hgs_(blade|spear|bow|hammer)_lv(\d+)$/);if(!t)return null;var a=Math.max(1,Math.floor(Number(t[2])));return Number.isFinite(a)?{type:t[1],level:a}:null}

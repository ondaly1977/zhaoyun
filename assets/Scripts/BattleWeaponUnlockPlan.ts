// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleWeaponUnlockPlan.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { getBattleWeaponDefinition, normalizeBattleWeaponId, BATTLE_WEAPONS } from './BattleWeaponCatalog';

const n = createForOfIteratorHelperLoose;
const a = extendsHelper;
const r = cclegacy;
const o = getBattleWeaponDefinition;
const t = normalizeBattleWeaponId;
const p = BATTLE_WEAPONS;

var _ = {blue:8,purple:24,orange:60,red:120};
var g = {blue:8,purple:24,orange:60,red:120};
var w = /^(nm|wp)_0[2-5]$/;
var l = ["wk_1","bj_1","ss_1","wz_1","lj_1","ce_1","nz_1","yj_1","yw_1","mp_1","mm_1","nt_1"];
var m = {1:[{weaponId:"weapon_long_blue_01",fragments:1}],2:[{weaponId:"weapon_heavy_blue_01",fragments:1}],3:[{weaponId:"weapon_magic_blue_01",fragments:1}],4:[{weaponId:"weapon_ranged_blue_01",fragments:1}],5:[{weaponId:"weapon_long_blue_02",fragments:1}],6:[{weaponId:"weapon_long_blue_03",fragments:1}],7:[{weaponId:"weapon_heavy_blue_02",fragments:1}],8:[{weaponId:"weapon_long_blue_04",fragments:1}],9:[{weaponId:"weapon_heavy_blue_03",fragments:1}],10:[{weaponId:"weapon_magic_blue_02",fragments:1}],11:[{weaponId:"weapon_magic_blue_03",fragments:1}],12:[{weaponId:"weapon_long_blue_05",fragments:1}],13:[{weaponId:"weapon_long_blue_06",fragments:1}],14:[{weaponId:"weapon_long_blue_07",fragments:1}],15:[{weaponId:"weapon_heavy_blue_04",fragments:1}],16:[{weaponId:"weapon_heavy_blue_05",fragments:1}],17:[{weaponId:"weapon_magic_blue_04",fragments:1}],18:[{weaponId:"weapon_magic_blue_05",fragments:1}],19:[{weaponId:"weapon_ranged_blue_02",fragments:1}],20:[{weaponId:"weapon_ranged_blue_03",fragments:1}],21:[{weaponId:"weapon_long_blue_08",fragments:1}],22:[{weaponId:"nm_02",fragments:3}],23:[{weaponId:"wp_02",fragments:3}],24:[{weaponId:"weapon_long_blue_01",fragments:1}],25:[{weaponId:"weapon_heavy_blue_01",fragments:1}],26:[{weaponId:"weapon_ranged_blue_01",fragments:1}],27:[{weaponId:"weapon_magic_blue_01",fragments:1}],28:[{weaponId:"weapon_long_purple_01",fragments:1},{weaponId:"weapon_long_purple_02",fragments:1}],29:[{weaponId:"weapon_heavy_purple_01",fragments:1}],30:[{weaponId:"weapon_ranged_purple_01",fragments:1}],31:[{weaponId:"weapon_magic_purple_01",fragments:1}],32:[{weaponId:"weapon_heavy_purple_02",fragments:1}],33:[{weaponId:"weapon_magic_purple_02",fragments:1}],34:[{weaponId:"weapon_long_purple_03",fragments:1}],35:[{weaponId:"weapon_long_purple_04",fragments:1}],36:[{weaponId:"weapon_long_purple_05",fragments:1}],37:[{weaponId:"weapon_long_purple_06",fragments:1}],38:[{weaponId:"weapon_long_purple_07",fragments:1}],39:[{weaponId:"weapon_long_purple_08",fragments:1},{weaponId:"nm_03",fragments:4}],40:[{weaponId:"weapon_magic_purple_03",fragments:1}],41:[{weaponId:"weapon_heavy_purple_03",fragments:1}],42:[{weaponId:"weapon_magic_purple_04",fragments:1},{weaponId:"wp_03",fragments:4}],43:[{weaponId:"weapon_magic_purple_05",fragments:1},{weaponId:"weapon_long_purple_09",fragments:1}],44:[{weaponId:"weapon_ranged_purple_02",fragments:1},{weaponId:"weapon_long_purple_10",fragments:1}],45:[{weaponId:"weapon_long_orange_01",fragments:1}],46:[{weaponId:"weapon_heavy_orange_01",fragments:1}],47:[{weaponId:"weapon_ranged_orange_01",fragments:1}],48:[{weaponId:"weapon_magic_orange_01",fragments:1}],49:[{weaponId:"weapon_long_orange_02",fragments:1}],50:[{weaponId:"weapon_heavy_orange_02",fragments:1}],51:[{weaponId:"weapon_magic_orange_02",fragments:1}],52:[{weaponId:"weapon_long_orange_03",fragments:1}],53:[{weaponId:"weapon_long_orange_04",fragments:1},{weaponId:"nm_04",fragments:6}],54:[{weaponId:"weapon_magic_orange_03",fragments:1}],55:[{weaponId:"weapon_magic_orange_04",fragments:1}],56:[{weaponId:"weapon_heavy_orange_03",fragments:1}],57:[{weaponId:"weapon_ranged_orange_02",fragments:1},{weaponId:"weapon_magic_orange_05",fragments:1}],58:[{weaponId:"weapon_long_orange_05",fragments:1},{weaponId:"wp_04",fragments:6}],59:[{weaponId:"wk_1",fragments:15}],60:[{weaponId:"wk_1",fragments:5}],61:[{weaponId:"bj_1",fragments:15}],62:[{weaponId:"bj_1",fragments:5}],63:[{weaponId:"ss_1",fragments:15}],64:[{weaponId:"ss_1",fragments:5}],65:[{weaponId:"wz_1",fragments:15}],66:[{weaponId:"wz_1",fragments:5}],67:[{weaponId:"lj_1",fragments:15}],68:[{weaponId:"nm_05",fragments:10}],69:[{weaponId:"ce_1",fragments:15}],70:[{weaponId:"wp_05",fragments:10}],71:[{weaponId:"nz_1",fragments:15}],72:[{weaponId:"yj_1",fragments:15}],73:[{weaponId:"yw_1",fragments:15}],74:[{weaponId:"mp_1",fragments:15}],75:[{weaponId:"mm_1",fragments:15}],76:[{weaponId:"nt_1",fragments:15}],77:[{weaponId:"wk_1",fragments:10},{weaponId:"bj_1",fragments:10},{weaponId:"ss_1",fragments:10}],78:[{weaponId:"wz_1",fragments:10},{weaponId:"lj_1",fragments:10},{weaponId:"nm_05",fragments:10}],79:[{weaponId:"ce_1",fragments:10},{weaponId:"wp_05",fragments:10},{weaponId:"nz_1",fragments:10}],80:[{weaponId:"yj_1",fragments:10},{weaponId:"yw_1",fragments:10},{weaponId:"mp_1",fragments:10}],81:[{weaponId:"mm_1",fragments:15},{weaponId:"nt_1",fragments:15}]};

function d(e){var n,a,r=o(e);return r&&"gray"!==r.quality?r.exclusiveHeroId&&w.test(r.id)?null!=(a=g[r.quality])?a:0:r.exclusiveHeroId?120:null!=(n=_[r.quality])?n:0:0}
function f(e){var n,a=Math.max(1,Math.floor(Number(e)||1));return(null!=(n=m[a])?n:[]).map((function(e){return{trialOrder:a,weaponId:t(e.weaponId),fragments:Math.max(0,Math.floor(e.fragments))}})).filter((function(e){return e.weaponId&&e.fragments>0&&!!o(e.weaponId)}))}
function s(e){for(var a,r=Math.max(1,Math.floor(Number(e)||1)),o=new Map,t=n(f(r));!(a=t()).done;){var p=a.value;o.has(p.weaponId)||o.set(p.weaponId,{trialOrder:r,weaponId:p.weaponId,fragments:1})}return[].concat(o.values())}
function u(e){return 1+Math.floor(3*I(e))}
function I(e){var n=Number(e());return Number.isFinite(n)?Math.max(0,Math.min(.999999,n)):0}
function i(e){var a=t(e);if(!a)return[];for(var r=[],o=0,p=Object.keys(m);o<p.length;o++)for(var _,g=p[o],w=n(f(Number(g)));!(_=w()).done;){var l=_.value;l.weaponId===a&&r.push(l)}return r.sort((function(e,n){return e.trialOrder-n.trialOrder}))}
function c(e){var n,a;return null!=(n=null==(a=i(e)[0])?void 0:a.trialOrder)?n:0}

export function getBattleWeaponBestAvailableRewardTrialOrder(e,n){var a,r,o,t,p=Math.max(0,Math.floor(Number(n)||0)),_=i(e),g=_.filter((function(e){return e.trialOrder<=p}));return null!=(a=null!=(r=null==(o=g[g.length-1])?void 0:o.trialOrder)?r:null==(t=_[0])?void 0:t.trialOrder)?a:0}

export function getBattleWeaponCompletionTrialOrder(e){var a=d(e);if(a<=0)return 0;for(var r,o=0,t=n(i(e));!(r=t()).done;){var p=r.value;if((o+=p.fragments)>=a)return p.trialOrder}return 0}

export function getBattleWeaponDisplayOrder(e){var n=c(e);if(n>0)return n;var a=o(e),r=a?p.findIndex((function(e){return e.id===a.id})):-1;return r>=0?1e3+r:9999}

export const getBattleWeaponFirstRewardTrialOrder = c;

export const getBattleWeaponFragmentRequirement = d;

export function getBattleWeaponLatestRewardTrialOrder(e){var n,a,r=i(e);return null!=(n=null==(a=r[r.length-1])?void 0:a.trialOrder)?n:0}

export const getBattleWeaponPlannedFragmentRewards = i;

export function getHuaguoshanDefenseBattleWeaponFragmentRewards(e,n){void 0===n&&(n=81);var a=Math.max(0,Math.floor(Number(e)||0)),r=a>=30?3:a>=20?2:a>=10?1:0;if(r<=0)return[];var p=a>=30?2:1,_=Math.max(0,Math.floor(Number(n)||0)),g=l.filter((function(e){var n=c(e);return n>0&&n<=_}));if(0===g.length)return[];for(var w=Math.max(0,Math.floor(a/10)-1)%g.length,m=Math.min(r,g.length),d=[],f=0;f<m;f+=1){var s=g[(w+f)%g.length],u=t(s);u&&o(u)&&d.push({trialOrder:0,weaponId:u,fragments:p})}return d}

export const getRandomTrialBattleWeaponFragmentRewardCandidates = s;

export function getRandomTrialBattleWeaponFragmentRewards(e,n,r){void 0===n&&(n=Math.random);var o=s(Math.max(1,Math.floor(Number(e)||1))).filter((function(e){var n;return null==(n=null==r?void 0:r(e))||n}));if(0===o.length)return[];var t=Math.min(o.length-1,Math.floor(I(n)*o.length)),p=o[t];return p?[a({},p,{fragments:u(n)})]:[]}

export const getTrialBattleWeaponFragmentRewards = f;

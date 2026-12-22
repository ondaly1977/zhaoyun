// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleDeityUpgradeData.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { BATTLE_DEITY_OPTIONS } from './BattleDeitySelectionData';

const e = extendsHelper;
const t = cclegacy;
const a = BATTLE_DEITY_OPTIONS;

var u = 20;
var r = new Set(a.map((function(n){return n.id})));
var i = {hu_fa_jin_tong:"九齿钉耙",huo_de_xing_tong:"紧箍咒",jia_lan_hu_fa:"如意金箍棒",shou_bao_zun_zhe:"降妖宝杖"};

function _(n){var e=Math.floor(Number(n)||1);return Math.max(1,Math.min(u,e))}
function o(n,e){var t;switch(n){case"zeng_fu_tian_guan":return["胜利结算金币","+"+d(e)+"%"];case"lei_bu_tian_jun":return["雷击"+g(3,e)+"名小怪,冷却18秒","造成最大生命值的"+j(e)+"%伤害"];case"yao_chi_xian_ji":return["开战增加生命上限","+"+x(e)];case"si_ming_pan_guan":return["每15秒定身"+g(2,e)+"名小怪",z(p(e))+"秒"];case"zhan_yao_xian_jun":return["每15秒斩杀"+g(1,e)+"名敌人","生命低于"+m(e)+"%"];case"hu_jing_tian_jiang":return["全体敌人移动速度","-"+y(e)+"%"];case"hu_fa_jin_tong":case"huo_de_xing_tong":case"jia_lan_hu_fa":case"shou_bao_zun_zhe":return[(null!=(t=i[n])?t:"士兵")+"攻击力","+"+v(e)+"%"];default:return[]}}
function c(n){switch(n){case"zeng_fu_tian_guan":return"战斗胜利结算时生效";case"lei_bu_tian_jun":return"";case"yao_chi_xian_ji":return"战斗开始时生效";case"si_ming_pan_guan":case"zhan_yao_xian_jun":return"每15秒自动释放一次";case"hu_jing_tian_jiang":return"战斗开始后对全体敌人生效";case"hu_fa_jin_tong":case"huo_de_xing_tong":case"jia_lan_hu_fa":case"shou_bao_zun_zhe":return"战斗中永久强化对应兵种";default:return""}}
function s(n,e){var t;switch(n){case"zeng_fu_tian_guan":return"胜利结算金币+"+d(e)+"%";case"lei_bu_tian_jun":return"雷击"+g(3,e)+"名小怪,冷却18秒，造成最大生命值的"+j(e)+"%伤害";case"yao_chi_xian_ji":return"唐僧生命上限、生命值+"+x(e);case"si_ming_pan_guan":return"定身"+g(2,e)+"名小怪"+z(p(e))+"秒";case"zhan_yao_xian_jun":return"斩杀"+g(1,e)+"名"+m(e)+"%血以下敌人";case"hu_jing_tian_jiang":return"全体敌人移速-"+y(e)+"%";case"hu_fa_jin_tong":case"huo_de_xing_tong":case"jia_lan_hu_fa":case"shou_bao_zun_zhe":return(null!=(t=i[n])?t:"士兵")+"攻击力+"+v(e)+"%";default:return""}}
function l(n,e){return n?n+"，"+e:e}
function f(n){return{text:n}}
function h(n){return{text:n,tone:"next"}}
function g(n,e){return n+Math.floor((_(e)-1)/10)}
function d(n){return 20+_(n)-1}
function j(n){var e=(_(n)-1)/19;return Math.round(10+40*e)}
function x(n){return 3+_(n)-1}
function v(n){return 25+Math.floor(1.5*(_(n)-1))}
function p(n){return 2+.1*(_(n)-1)}
function m(n){return 20+.5*(_(n)-1)}
function y(n){return 15+.5*(_(n)-1)}
function z(n){return Number.isInteger(n)?""+n:n.toFixed(1)}

export function getBattleDeityEffectComparison(n,e){var t=_(e),a=Math.min(u,t+1);return{title:"升级效果",current:s(n,t),next:t>=u?"已达满级":s(n,a),isMaxLevel:t>=u}}

export function getBattleDeityEffectComparisonDisplay(n,e){var t=_(e),a=Math.min(u,t+1),r="升级效果",i=c(n),o=i?[[f(i)]]:[];if(t>=u)return{title:r,lines:[].concat(o,[[f("当前："+s(n,t))],[(l="下级：已达满级",{text:l,tone:"muted"})]]),isMaxLevel:!0};var l;return{title:r,lines:[].concat(o,[[f("当前："),f(s(n,t))],[f("下级："),h(s(n,a))]]),isMaxLevel:!1}}

export function getBattleDeityMaxLevel(){return u}

export function getBattleDeityOption(n){var e;return null!=(e=a.find((function(e){return e.id===n})))?e:null}

export function getBattleDeityUpgradeCost(n,e){var t=_(e);if(t>=u)return null;return t*("yao_chi_xian_ji"===n?100:20)}

export function normalizeBattleDeityId(n){var e=(""+(null!=n?n:"")).trim();return r.has(e)?e:null}

export const normalizeBattleDeityLevel = _;

export function resolveBattleDeityUpgradeEffect(n,t){var a=_(t),r=s(n,a),i=c(n);return e({},function(n,e){switch(n){case"zeng_fu_tian_guan":return{rewardGoldMultiplier:1+d(e)/100};case"lei_bu_tian_jun":return{thunder:{intervalSeconds:18,targetCount:g(3,e),hpRatio:j(e)/100}};case"yao_chi_xian_ji":return{coreHpBonus:x(e)};case"hu_fa_jin_tong":case"huo_de_xing_tong":case"jia_lan_hu_fa":case"shou_bao_zun_zhe":return{soldierAttackMultiplier:1+v(e)/100};case"si_ming_pan_guan":return{immobilize:{intervalSeconds:15,targetCount:g(2,e),durationSeconds:p(e)}};case"zhan_yao_xian_jun":return{execute:{intervalSeconds:15,targetCount:g(1,e),hpRatio:m(e)/100}};case"hu_jing_tian_jiang":return{monsterSpeedMultiplier:1-y(e)/100};default:return{}}}(n,a),{level:a,maxLevel:u,shortDesc:r,detailDesc:l(i,r),detailLines:o(n,a)})}

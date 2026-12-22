// @ts-nocheck
// 逆向生成自 chunks:///_virtual/HeroCombatStatsResolver.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { HERO_COMPOSE_MAX_LEVEL } from './BattleHeroComposeExpTracker';

const t = extendsHelper;
const a = cclegacy;
const n = HERO_COMPOSE_MAX_LEVEL;

var r = [1,1.18,1.38,1.62,1.9,2.02,2.14,2.26,2.38,2.5,2.62,2.74,2.86,2.98,3.1];
var l = [1,1.15,1.35,1.6,1.9,2.02,2.14,2.26,2.38,2.5,2.62,2.74,2.86,2.98,3.1];
var i = [1,1.06,1.13,1.21,1.3,1.32,1.34,1.36,1.38,1.4,1.42,1.44,1.46,1.48,1.5];
var c = [0,.1,.2,.35,.5,.5,.5,.6,.6,.6,.7,.7,.7,.8,.8];
var o = [0,.015,.035,.06,.09,.097,.104,.111,.118,.125,.132,.139,.146,.153,.16];
var u = [0,.05,.1,.16,.24,.256,.272,.288,.304,.32,.336,.352,.368,.384,.4];
var g = [0,0,1,1,2,2,2,2,3,3,3,3,3,3,3];
var p = [1,1.08,1.18,1.3,1.45,1.49,1.53,1.57,1.61,1.65,1.69,1.73,1.77,1.81,1.85];
var s = {hero_wukong:T("hero_wukong",{attackDamage:48,attackSpeedPercent:125,attackRangeCell:30,attackType:"single",targetType:"ground",splashRadiusCell:0,pierceCount:0,critChance:.12,critMultiplier:1.8}),hero_di_bajie:T("hero_di_bajie",{attackDamage:44,attackSpeedPercent:85,attackRangeCell:28,attackType:"splash",targetType:"ground",splashRadiusCell:10,pierceCount:0,critChance:.1,critMultiplier:1.8}),hero_di_lijing:T("hero_di_lijing",{attackDamage:30,attackSpeedPercent:105,attackRangeCell:42,attackType:"pierce",targetType:"ground",splashRadiusCell:0,pierceCount:4,critChance:.14,critMultiplier:1.85}),hero_di_shaseng:T("hero_di_shaseng",{attackDamage:42,attackSpeedPercent:115,attackRangeCell:32,attackType:"pierce",targetType:"ground",splashRadiusCell:0,pierceCount:3,critChance:.1,critMultiplier:1.8}),hero_di_weizheng:T("hero_di_weizheng",{attackDamage:45,attackSpeedPercent:105,attackRangeCell:30,attackType:"single",targetType:"ground",splashRadiusCell:0,pierceCount:0,critChance:.14,critMultiplier:1.85}),hero_tian_change:T("hero_tian_change",{attackDamage:30,attackSpeedPercent:115,attackRangeCell:42,attackType:"single",targetType:"ground",splashRadiusCell:0,pierceCount:0,critChance:.16,critMultiplier:1.85}),hero_tian_nezha:T("hero_tian_nezha",{attackDamage:32,attackSpeedPercent:110,attackRangeCell:42,attackType:"single",targetType:"ground",splashRadiusCell:0,pierceCount:0,critChance:.14,critMultiplier:1.85}),hero_tian_yangjian:T("hero_tian_yangjian",{attackDamage:33,attackSpeedPercent:100,attackRangeCell:42,attackType:"single",targetType:"ground",splashRadiusCell:0,pierceCount:0,critChance:.16,critMultiplier:1.9}),hero_youming_mamian:T("hero_youming_mamian",{attackDamage:36,attackSpeedPercent:110,attackRangeCell:45,attackType:"single",targetType:"ground",splashRadiusCell:0,pierceCount:0,critChance:.09,critMultiplier:1.8}),hero_youming_mengpo:T("hero_youming_mengpo",{attackDamage:34,attackSpeedPercent:115,attackRangeCell:45,attackType:"single",targetType:"ground",splashRadiusCell:0,pierceCount:0,critChance:.09,critMultiplier:1.8}),hero_youming_niutou:T("hero_youming_niutou",{attackDamage:38,attackSpeedPercent:95,attackRangeCell:42,attackType:"single",targetType:"ground",splashRadiusCell:0,pierceCount:0,critChance:.08,critMultiplier:1.85}),hero_niuma:T("hero_niuma",{attackDamage:32,attackSpeedPercent:130,attackRangeCell:45,attackType:"single",targetType:"ground",splashRadiusCell:0,pierceCount:0,critChance:.12,critMultiplier:1.8}),hero_wangpo:T("hero_wangpo",{attackDamage:32,attackSpeedPercent:130,attackRangeCell:45,attackType:"single",targetType:"ground",splashRadiusCell:0,pierceCount:0,critChance:.12,critMultiplier:1.8}),hero_hgs_tangseng:T("hero_hgs_tangseng",{attackDamage:36,attackSpeedPercent:105,attackRangeCell:30,attackType:"single",targetType:"ground",splashRadiusCell:0,pierceCount:0,critChance:.1,critMultiplier:1.85}),hero_youming_yanwang:T("hero_youming_yanwang",{attackDamage:36,attackSpeedPercent:105,attackRangeCell:48,attackType:"single",targetType:"ground",splashRadiusCell:0,pierceCount:0,critChance:.1,critMultiplier:1.85})};

function C(e){return Math.max(1,Math.min(n,Math.floor(Number(e)||1)))}
function h(e){var t;return null!=(t=r[C(e)-1])?t:r[0]}
function _(e){var t;return null!=(t=l[C(e)-1])?t:l[0]}
function k(e){var t;return null!=(t=i[C(e)-1])?t:i[0]}
function d(e){var t;return null!=(t=c[C(e)-1])?t:c[0]}
function m(e){var t;return null!=(t=o[C(e)-1])?t:o[0]}
function R(e){var t;return null!=(t=u[C(e)-1])?t:u[0]}
function S(e){var t;return null!=(t=g[C(e)-1])?t:g[0]}
function M(e){var t;return null!=(t=p[C(e)-1])?t:p[0]}
function y(e,t,a){var n,r,l,i,c,o,u,g,p,s,_;void 0===a&&(a=1);var y=C(a),T=Math.max(25,null!=(n=null!=(r=t.attackDamage)?r:t.attack)?n:25),v=Math.max(25,Math.floor(T*h(y))),E=(null!=(l=t.attackRangeCell)?l:Math.round(10*(null!=(i=t.range)?i:2.6)))/10,O=Math.max(2.6,E+d(y)),f=(null!=(c=t.attackSpeedPercent)?c:Math.round(100*(null!=(o=t.attackSpeed)?o:1)))/100,P=Math.max(.01,f*k(y)),H=Math.max(0,null!=(u=t.pierceCount)?u:0),D=Math.max(0,(null!=(g=t.splashRadiusCell)?g:0)/10);return{heroUnitId:e,level:y,attack:v,range:O,attackSpeed:P,attackType:null!=(p=t.attackType)?p:"single",pierceCount:H>0?H+S(y):0,splashRadius:D>0?D*M(y):0,critChance:Math.max(0,Math.min(1,(null!=(s=t.critChance)?s:.08)+m(y))),critMultiplier:Math.max(1,(null!=(_=t.critMultiplier)?_:1.8)+R(y))}}
function T(e,a){return t({id:e,type:e,name:e,level:1,unitClass:"hero",hp:1,mergeTo:null,riceCost:0,skillIds:[]},a)}

export const HERO_COMPOSE_ATTACK_COEFFICIENTS = [1,1.18,1.38,1.62,1.9,2.02,2.14,2.26,2.38,2.5,2.62,2.74,2.86,2.98,3.1];

export const HERO_COMPOSE_SKILL_COEFFICIENTS = [1,1.15,1.35,1.6,1.9,2.02,2.14,2.26,2.38,2.5,2.62,2.74,2.86,2.98,3.1];

export const HERO_COMPOSE_ATTACK_SPEED_COEFFICIENTS = [1,1.06,1.13,1.21,1.3,1.32,1.34,1.36,1.38,1.4,1.42,1.44,1.46,1.48,1.5];

export const HERO_COMPOSE_RANGE_BONUSES = [0,.1,.2,.35,.5,.5,.5,.6,.6,.6,.7,.7,.7,.8,.8];

export const HERO_COMPOSE_CRIT_CHANCE_BONUSES = [0,.015,.035,.06,.09,.097,.104,.111,.118,.125,.132,.139,.146,.153,.16];

export const HERO_COMPOSE_CRIT_MULTIPLIER_BONUSES = [0,.05,.1,.16,.24,.256,.272,.288,.304,.32,.336,.352,.368,.384,.4];

export const HERO_COMPOSE_PIERCE_COUNT_BONUSES = [0,0,1,1,2,2,2,2,3,3,3,3,3,3,3];

export const HERO_COMPOSE_SPLASH_RADIUS_COEFFICIENTS = [1,1.08,1.18,1.3,1.45,1.49,1.53,1.57,1.61,1.65,1.69,1.73,1.77,1.81,1.85];

export function calculateHeroSkillDamage(e){var t=Math.max(0,e.baseDamage),a=Math.max(0,e.attackMultiplier),n=Math.max(25,e.heroAttack),r=_(e.heroLevel);return Math.max(1,Math.floor((t+n*a)*r))}

export function getHeroComposeLevelFromExp(e){return C(null==e?void 0:e.level)}

export const getHeroLevelAttackCoefficient = h;

export const getHeroLevelAttackSpeedCoefficient = k;

export const getHeroLevelCritChanceBonus = m;

export const getHeroLevelCritMultiplierBonus = R;

export const getHeroLevelPierceCountBonus = S;

export const getHeroLevelRangeBonus = d;

export const getHeroLevelSkillCoefficient = _;

export const getHeroLevelSplashRadiusCoefficient = M;

export const normalizeHeroComposeLevel = C;

export function resolveFallbackHeroCombatStats(e,t){void 0===t&&(t=1);var a=s[e];return a?y(e,a,t):null}

export function resolveHeroCombatStats(e,t,a){void 0===a&&(a=1);var n=e.getUnit(t);return y(t,n,a)}

export const resolveHeroCombatStatsFromConfig = y;

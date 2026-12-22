// @ts-nocheck
// 逆向生成自 chunks:///_virtual/HeroWeaponSkillRegistry.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { MONKEY_KING_WEAPON_SKILL_CONFIG, executeMonkeyKingWeaponSkill } from './MonkeyKingWeaponSkill';
import { BAJIE_WEAPON_SKILL_CONFIG, executeBajieWeaponSkill } from './BajieWeaponSkill';
import { SHASENG_WEAPON_SKILL_CONFIG, executeShasengWeaponSkill } from './ShasengWeaponSkill';
import { WEIZHENG_WEAPON_SKILL_CONFIG, executeWeizhengWeaponSkill } from './WeizhengWeaponSkill';
import { NEZHA_WEAPON_SKILL_CONFIG, executeNezhaWeaponSkill } from './NezhaWeaponSkill';
import { YANGJIAN_WEAPON_SKILL_CONFIG, executeYangjianWeaponSkill } from './YangjianWeaponSkill';
import { CHANGE_WEAPON_SKILL_CONFIG, executeChangeWeaponSkill } from './ChangeWeaponSkill';
import { LIJING_WEAPON_SKILL_CONFIG, executeLijingWeaponSkill } from './LijingWeaponSkill';
import { YANWANG_WEAPON_SKILL_CONFIG, executeYanwangWeaponSkill } from './YanwangWeaponSkill';
import { MENGPO_WEAPON_SKILL_CONFIG, executeMengpoWeaponSkill } from './MengpoWeaponSkill';
import { MAMIAN_WEAPON_SKILL_CONFIG, executeMamianWeaponSkill } from './MamianWeaponSkill';
import { NIUTOU_WEAPON_SKILL_CONFIG, executeNiutouWeaponSkill } from './NiutouWeaponSkill';
import { NIUMA_WEAPON_SKILL_CONFIG, executeNiumaWeaponSkill } from './NiumaWeaponSkill';
import { WANGPO_WEAPON_SKILL_CONFIG, executeWangpoWeaponSkill } from './WangpoWeaponSkill';
import { TANGSENG_WOODFISH_WEAPON_SKILL_CONFIG, executeTangSengWoodfishWeaponSkill, TANGSENG_CHANT_SLOW_WEAPON_SKILL_CONFIG, executeTangSengChantSlowWeaponSkill } from './TangSengWeaponSkill';

const n = cclegacy;
const t = MONKEY_KING_WEAPON_SKILL_CONFIG;
const i = executeMonkeyKingWeaponSkill;
const o = BAJIE_WEAPON_SKILL_CONFIG;
const u = executeBajieWeaponSkill;
const c = SHASENG_WEAPON_SKILL_CONFIG;
const l = executeShasengWeaponSkill;
const a = WEIZHENG_WEAPON_SKILL_CONFIG;
const S = executeWeizhengWeaponSkill;
const N = NEZHA_WEAPON_SKILL_CONFIG;
const W = executeNezhaWeaponSkill;
const f = YANGJIAN_WEAPON_SKILL_CONFIG;
const r = executeYangjianWeaponSkill;
const _ = CHANGE_WEAPON_SKILL_CONFIG;
const g = executeChangeWeaponSkill;
const p = LIJING_WEAPON_SKILL_CONFIG;
const I = executeLijingWeaponSkill;
const O = YANWANG_WEAPON_SKILL_CONFIG;
const k = executeYanwangWeaponSkill;
const L = MENGPO_WEAPON_SKILL_CONFIG;
const x = executeMengpoWeaponSkill;
const A = MAMIAN_WEAPON_SKILL_CONFIG;
const s = executeMamianWeaponSkill;
const E = NIUTOU_WEAPON_SKILL_CONFIG;
const G = executeNiutouWeaponSkill;
const C = NIUMA_WEAPON_SKILL_CONFIG;
const K = executeNiumaWeaponSkill;
const F = WANGPO_WEAPON_SKILL_CONFIG;
const P = executeWangpoWeaponSkill;
const h = TANGSENG_WOODFISH_WEAPON_SKILL_CONFIG;
const M = executeTangSengWoodfishWeaponSkill;
const H = TANGSENG_CHANT_SLOW_WEAPON_SKILL_CONFIG;
const w = executeTangSengChantSlowWeaponSkill;

export function getWeaponSkillEntriesByHero(e){var n;return null!=(n=T.get(e))?n:Y}

for(var Y=[],y=[{config:t,execute:function(e,n,t,o,u){return i(e,n,t,o,u)}},{config:o,execute:function(e,n,t,i,o){return u(e,n,t,i,o)}},{config:c,execute:function(e,n,t,i,o){return l(e,n,t,i,o)}},{config:a,execute:function(e,n,t,i,o){return S(e,n,t,i,o)}},{config:N,execute:function(e,n,t,i,o){return W(e,n,t,i,o)}},{config:f,execute:function(e,n,t,i,o){return r(e,n,t,i,o)}},{config:_,execute:function(e,n,t,i,o){return g(e,n,t,i,o)}},{config:p,execute:function(e,n,t,i,o){return I(e,n,t,i,o)}},{config:O,execute:function(e,n,t,i,o){return k(e,n,t,i,o)}},{config:L,execute:function(e,n,t,i,o){return x(e,n,t,i,o)}},{config:A,execute:function(e,n,t,i,o){return s(e,n,t,i,o)}},{config:E,execute:function(e,n,t,i,o){return G(e,n,t,i,o)}},{config:C,execute:function(e,n,t,i,o){return K(e,n,t,i,o)}},{config:F,execute:function(e,n,t,i,o){return P(e,n,t,i,o)}},{config:h,execute:function(e,n,t,i,o){return M(e,n,t,i,o)}},{config:H,execute:function(e,n,t,i,o){return w(e,n,t,i,o)}}],T=new Map,j=0,v=y;j<v.length;j++){var d=v[j],m=T.get(d.config.ownerHeroUnitId);m||(m=[],T.set(d.config.ownerHeroUnitId,m)),m.push(d)}

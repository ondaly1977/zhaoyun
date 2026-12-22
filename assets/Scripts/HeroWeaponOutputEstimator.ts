// @ts-nocheck
// 逆向生成自 chunks:///_virtual/HeroWeaponOutputEstimator.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { resolveHeroCombatStats, calculateHeroSkillDamage } from './HeroCombatStatsResolver';
import { getHeroWeaponAttackBonus, getHeroWeaponAttackSpeedMultiplier, getHeroWeaponCritChanceBonus, getHeroWeaponCritMultiplierBonus, getHeroWeaponPierceBonus, getHeroWeaponSplashRadiusBonus, getHeroWeaponSplashDamageMultiplier, getHeroWeaponSkillDamageMultiplier, getHeroWeaponDotDamageMultiplier, getHeroWeaponCooldownMultiplier } from './HeroWeaponStats';
import { getWeaponSkillEntriesByHero } from './HeroWeaponSkillRegistry';

const t = cclegacy;
const a = resolveHeroCombatStats;
const r = calculateHeroSkillDamage;
const n = getHeroWeaponAttackBonus;
const o = getHeroWeaponAttackSpeedMultiplier;
const i = getHeroWeaponCritChanceBonus;
const u = getHeroWeaponCritMultiplierBonus;
const c = getHeroWeaponPierceBonus;
const l = getHeroWeaponSplashRadiusBonus;
const s = getHeroWeaponSplashDamageMultiplier;
const p = getHeroWeaponSkillDamageMultiplier;
const h = getHeroWeaponDotDamageMultiplier;
const g = getHeroWeaponCooldownMultiplier;
const m = getWeaponSkillEntriesByHero;

function d(e,t,r,d){try{var f=a(e,t,r),H=f.attack+n(d),W=f.attackSpeed*o(d),k=Math.min(1,f.critChance+i(d)),v=f.critMultiplier+u(d),x=1+k*Math.max(0,v-1),S=f.pierceCount+c(d),C=f.splashRadius+l(d),y="splash"===f.attackType?s(d):1,D=H*W*x*function(e,t,a){switch(e){case"splash":return 1+Math.min(.8,.25*Math.max(0,a));case"pierce":return 1+Math.min(.9,.16*Math.max(0,t));case"chain":return 1.5;case"dot":return 1.2;case"single":default:return 1}}(f.attackType,S,C)*y,B=function(e,t,a,r){var n,o,i,u,c,l=m(e)[0];if(!l)return 0;var s=l.config,d=p(a,s.triggerWeaponId),f=d*h(a),H=M(s.baseDamage,s.attackMultiplier,d,r,t),W=M(null!=(n=s.secondaryBaseDamage)?n:0,null!=(o=s.secondaryAttackMultiplier)?o:0,d,r,t),k=M(null!=(i=s.dotBaseDamage)?i:0,null!=(u=s.dotAttackMultiplier)?u:0,f,r,t)*Math.max(0,null!=(c=s.dotTicks)?c:0),v=(H+W+k)*function(e){var t,a=null!=(t=e.maxTargets)?t:e.directionCount>1?e.directionCount:1;return Math.max(1,Math.min(4,a))}(s),x=s.cooldownSeconds*g(a);return v/Math.max(1,x)}(t,r,d,H);return Math.max(1,D+B)}catch(e){return 0}}
function M(e,t,a,n,o){return e<=0&&t<=0?0:r({baseDamage:Math.max(1,Math.round(e*a)),attackMultiplier:Number((t*a).toFixed(3)),heroAttack:n,heroLevel:o})}

export function calculateHeroWeaponOutputIncreasePercent(e){var t=d(e.configs,e.heroUnitId,e.heroLevel,e.previousWeaponId),a=d(e.configs,e.heroUnitId,e.heroLevel,e.nextWeaponId);if(t<=0||a<=t)return 0;return Math.max(1,Math.round((a-t)/t*100))}

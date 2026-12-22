// @ts-nocheck
// 逆向生成自 chunks:///_virtual/HeroWeaponStats.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { normalizeBattleWeaponId, getBattleWeaponDefinition } from './BattleWeaponCatalog';

const n = cclegacy;
const a = normalizeBattleWeaponId;
const t = getBattleWeaponDefinition;

var r = {gray:1,blue:10,purple:18,orange:26,red:36};
var o = .72;
var u = {gray:o,blue:.78,purple:.88,orange:.96,red:1};
var l = {weapon_high_spear01:18,weapon_normal_spear01:10};

function i(e){return a(e)}
function c(e,n){var a=i(e),t=i(n);return!!a&&a===t}
function p(e){var n,a;return null!=(n=null==(a=t(i(e)))?void 0:a.secondaryStats)?n:{}}

export const doesHeroWeaponMatchExclusive = c;

export function getHeroWeaponAttackBonus(e){var n,a=i(e);if(!a)return 0;if(void 0!==l[a])return l[a];var o=t(a);return o&&null!=(n=r[o.quality])?n:0}

export function getHeroWeaponAttackSpeedMultiplier(e){var n;return 1+Math.max(0,null!=(n=p(e).attackSpeedPercent)?n:0)/100}

export function getHeroWeaponBossDamageMultiplier(e){var n;return 1+Math.max(0,null!=(n=p(e).bossDamagePercent)?n:0)/100}

export function getHeroWeaponControlDurationBonus(e){var n;return Math.max(0,null!=(n=p(e).controlDurationSeconds)?n:0)}

export function getHeroWeaponCooldownMultiplier(e){var n;return Math.max(.1,1-Math.max(0,null!=(n=p(e).cooldownReductionPercent)?n:0)/100)}

export function getHeroWeaponCritChanceBonus(e){var n;return Math.max(0,null!=(n=p(e).critChancePercent)?n:0)/100}

export function getHeroWeaponCritMultiplierBonus(e){var n;return Math.max(0,null!=(n=p(e).critDamagePercent)?n:0)/100}

export function getHeroWeaponDotDamageMultiplier(e){var n;return 1+Math.max(0,null!=(n=p(e).dotDamagePercent)?n:0)/100}

export function getHeroWeaponPierceBonus(e){var n;return Math.max(0,Math.floor(null!=(n=p(e).pierceBonus)?n:0))}

export function getHeroWeaponRangeBonus(e){var n;return Math.max(0,null!=(n=p(e).rangeCells)?n:0)}

export const getHeroWeaponSecondaryStats = p;

export function getHeroWeaponSkillDamageMultiplier(e,n){var a,r,l,p=i(e);if(!p)return o;var s=t(p);return(c(p,n)?1:s&&null!=(a=u[s.quality])?a:o)*(1+Math.max(0,null!=(r=null==s||null==(l=s.secondaryStats)?void 0:l.skillDamagePercent)?r:0)/100)}

export function getHeroWeaponSplashDamageMultiplier(e){var n;return 1+Math.max(0,null!=(n=p(e).splashDamagePercent)?n:0)/100}

export function getHeroWeaponSplashRadiusBonus(e){var n;return Math.max(0,null!=(n=p(e).splashRadiusCells)?n:0)}

export function isHeroExclusiveWeaponId(e){var n,a=i(e);return!(!a||null==(n=t(a))||!n.exclusiveHeroId)}

export const normalizeHeroWeaponId = i;

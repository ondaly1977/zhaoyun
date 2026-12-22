// @ts-nocheck
// 逆向生成自 chunks:///_virtual/ShasengWeaponSkill.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { createWeaponSkillDamageSource } from './WeaponSkillTypes';
import { SHASENG_HERO_UNIT_ID, SHASENG_DEFAULT_WEAPON_ID } from './ShasengHero';
import { isShasengWaveTargetLimit20260705Enabled } from './ReleaseFeatureFlags';

const n = extendsHelper;
const t = createForOfIteratorHelperLoose;
const r = cclegacy;
const a = createWeaponSkillDamageSource;
const i = SHASENG_HERO_UNIT_ID;
const o = SHASENG_DEFAULT_WEAPON_ID;
const l = isShasengWaveTargetLimit20260705Enabled;

function u(e,n,t,r){var a=r.x-t.x,i=r.y-t.y,o=e-t.x,l=n-t.y,u=a*a+i*i,s=u<=1e-6?0:Math.max(0,Math.min(1,(o*a+l*i)/u)),c=e-(t.x+a*s),p=n-(t.y+i*s);return c*c+p*p}
function s(e,n){for(var t=-1,r=Number.POSITIVE_INFINITY,a=0;a<e.length;a+=1){var i=e[a],o=i.x-n.x,l=i.y-n.y,u=o*o+l*l;u<r&&(r=u,t=a)}return t}
function c(e){var n,t;return"monster"===e.side&&e.hp>0&&(null!=(n=e.spawnJumpTimer)?n:0)<=0&&(null!=(t=e.jumpMoveTimer)?t:0)<=0}

export function executeShasengWeaponSkill(e,r,i,o,p){var d=e.getUnit(p);if(!d)throw new Error("owner unit not found");for(var g=function(e){var r,a=e.getMap(),i=e.getMonsterRouteGridPath(),o=function(e,n){if(e.length<2||!n)return e;var r=s(e,n.playerCoreCell),a=s(e,function(e){if(0===e.enemySpawnCells.length)return e.playerCoreCell;for(var n,r=e.enemySpawnCells[0],a=Number.POSITIVE_INFINITY,i=t(e.enemySpawnCells);!(n=i()).done;){var o=n.value,l=o.x-e.playerCoreCell.x,u=o.y-e.playerCoreCell.y,s=l*l+u*u;s<a&&(r=o,a=s)}return r}(n));if(r>=0&&a>=0&&r!==a&&r>a)return[].concat(e).reverse();return e}((i.length>=2?i:null!=(r=null==a?void 0:a.guaranteedRoute)?r:[]).map((function(e){return{x:e.x,y:e.y}})),a);if(a&&o.length>0&&(l=o[0],u=a.playerCoreCell,l.x!==u.x||l.y!==u.y))return[n({},a.playerCoreCell)].concat(o);var l,u;return o}(e),f=l()?new Set(function(e,n){return e.getUnits().filter(c).map((function(e){var t=e.position.x-n.x,r=e.position.y-n.y;return{uid:e.uid,distanceSq:t*t+r*r}})).sort((function(e,n){return e.distanceSq-n.distanceSq||e.uid-n.uid})).slice(0,10).map((function(e){return e.uid}))}(e,function(e,n,t){var r,a;return null!=(r=null!=(a=null==e?void 0:e.playerCoreCell)?a:n[0])?r:t.position}(e.getMap(),g,d))):null,y=a(r),S=new Set,h=Math.max(.1,r.hitWidth/2),m=h*h,v=function(){var n=g[I],a=g[I+1],i=.36*I+.198;e.scheduleTimer((function(){var i=e.getUnit(p);if(i&&!(i.hp<=0))for(var l,s=t(e.getUnits());!(l=s()).done;){var d=l.value;if(d&&c(d)&&!S.has(d.uid))if(!(u(d.position.x,d.position.y,n,a)>m)){S.add(d.uid);var g=Math.max(1,Math.min(d.hp,e.calculateHeroSkillDamage(o,i,r.baseDamage,r.attackMultiplier)));f&&!f.has(d.uid)?e.getCombatSystem().applyDirectDamage(i,d,g,y,!0):e.getCombatSystem().applyDirectDamageWithKnockback(i,d,g,a.x-n.x,a.y-n.y,1.2,y,!0)}}}),i)},I=0;I<g.length-1;I+=1)v();return i.remainingCooldown=r.cooldownSeconds,{skillId:r.skillId,presentationId:r.presentationId,ownerUid:d.uid,ownerUnitId:r.ownerHeroUnitId,groupId:o,projectiles:[],targetUnits:[]}}

export const SHASENG_WEAPON_SKILL_CONFIG = {skillId:"eq_skill_weapon_shaseng_quicksand_rift",displayName:"流沙卷浪",presentationId:"shasengWavePath",ownerHeroUnitId:i,triggerWeaponId:o,cooldownSeconds:16,initialDelaySeconds:11.7,directionCount:1,range:0,hitWidth:1.5,baseDamage:170,attackMultiplier:3.8};

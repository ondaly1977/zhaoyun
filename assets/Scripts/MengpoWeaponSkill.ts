// @ts-nocheck
// 逆向生成自 chunks:///_virtual/MengpoWeaponSkill.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { createWeaponSkillDamageSource } from './WeaponSkillTypes';
import { MENGPO_HERO_UNIT_ID, MENGPO_DEFAULT_WEAPON_ID } from './MengpoHero';
import { YOUMING_PROJECTILE_TARGET_COUNT, YOUMING_PROJECTILE_DOT_TICK_SECONDS, buildYoumingProjectileSkillParts, scheduleYoumingProjectileDots } from './YoumingProjectileSkillLogic';

const n = cclegacy;
const o = createWeaponSkillDamageSource;
const t = MENGPO_HERO_UNIT_ID;
const i = MENGPO_DEFAULT_WEAPON_ID;
const r = YOUMING_PROJECTILE_TARGET_COUNT;
const l = YOUMING_PROJECTILE_DOT_TICK_SECONDS;
const c = buildYoumingProjectileSkillParts;
const a = scheduleYoumingProjectileDots;

export function executeMengpoWeaponSkill(e,n,t,i,r){var l=e.getUnits().find((function(e){return e.uid===r}));if(!l)throw new Error("owner unit not found");var u=o(n),d=c({context:e,config:n,groupId:i,owner:l,damageSource:u}),s=d.targets,p=d.projectiles,g=d.hitEvents;return a(e,n,i,l.uid,s.map((function(e,n){var o,t;return{targetUid:e.uid,impactDelaySeconds:null!=(o=null==(t=g[n])?void 0:t.delaySeconds)?o:0}})),u),t.remainingCooldown=n.cooldownSeconds,{skillId:n.skillId,presentationId:n.presentationId,ownerUid:l.uid,ownerUnitId:n.ownerHeroUnitId,groupId:i,projectiles:p,hitEvents:g,targetUnits:s.map((function(e){return{uid:e.uid,x:e.position.x,y:e.position.y,cellX:e.cell.x,cellY:e.cell.y}}))}}

export const MENGPO_WEAPON_SKILL_CONFIG = {skillId:"eq_skill_weapon_mengpo_soup_curse",displayName:"忘川汤引",presentationId:"mengpoSoupCurse",ownerHeroUnitId:t,triggerWeaponId:i,cooldownSeconds:16,initialDelaySeconds:10.8,directionCount:r,range:999,hitWidth:0,baseDamage:60,attackMultiplier:1.8,dotBaseDamage:30,dotAttackMultiplier:.65,dotTicks:4,dotTickSeconds:l,maxTargets:r};

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/NiutouWeaponSkill.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { createWeaponSkillDamageSource } from './WeaponSkillTypes';
import { NIUTOU_HERO_UNIT_ID, NIUTOU_DEFAULT_WEAPON_ID } from './NiutouHero';
import { YOUMING_PROJECTILE_TARGET_COUNT, YOUMING_PROJECTILE_DOT_TICK_SECONDS, buildYoumingProjectileSkillParts, scheduleYoumingProjectileDots } from './YoumingProjectileSkillLogic';

const i = cclegacy;
const t = createWeaponSkillDamageSource;
const n = NIUTOU_HERO_UNIT_ID;
const o = NIUTOU_DEFAULT_WEAPON_ID;
const l = YOUMING_PROJECTILE_TARGET_COUNT;
const r = YOUMING_PROJECTILE_DOT_TICK_SECONDS;
const u = buildYoumingProjectileSkillParts;
const c = scheduleYoumingProjectileDots;

export function executeNiutouWeaponSkill(e,i,n,o,l){var r=e.getUnits().find((function(e){return e.uid===l}));if(!r)throw new Error("owner unit not found");var a=t(i),d=u({context:e,config:i,groupId:o,owner:r,damageSource:a}),s=d.targets,p=d.projectiles,I=d.hitEvents;return c(e,i,o,r.uid,s.map((function(e,i){var t,n;return{targetUid:e.uid,impactDelaySeconds:null!=(t=null==(n=I[i])?void 0:n.delaySeconds)?t:0}})),a),n.remainingCooldown=i.cooldownSeconds,{skillId:i.skillId,presentationId:i.presentationId,ownerUid:r.uid,ownerUnitId:i.ownerHeroUnitId,groupId:o,projectiles:p,hitEvents:I,targetUnits:s.map((function(e){return{uid:e.uid,x:e.position.x,y:e.position.y,cellX:e.cell.x,cellY:e.cell.y}}))}}

export const NIUTOU_WEAPON_SKILL_CONFIG = {skillId:"eq_skill_weapon_niutou_hellfire",displayName:"地府冥焰",presentationId:"niutouHellfireCurse",ownerHeroUnitId:n,triggerWeaponId:o,cooldownSeconds:16,initialDelaySeconds:10.8,directionCount:l,range:999,hitWidth:0,baseDamage:110,attackMultiplier:2.8,dotBaseDamage:35,dotAttackMultiplier:.7,dotTicks:4,dotTickSeconds:r,maxTargets:l};

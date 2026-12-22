// @ts-nocheck
// 逆向生成自 chunks:///_virtual/YanwangWeaponSkill.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { createWeaponSkillDamageSource } from './WeaponSkillTypes';
import { YANWANG_HERO_UNIT_ID, YANWANG_DEFAULT_WEAPON_ID } from './YanwangHero';
import { YOUMING_PROJECTILE_TARGET_COUNT, YOUMING_PROJECTILE_DOT_TICK_SECONDS, buildYoumingProjectileSkillParts, scheduleYoumingProjectileDots } from './YoumingProjectileSkillLogic';

const e = cclegacy;
const t = createWeaponSkillDamageSource;
const i = YANWANG_HERO_UNIT_ID;
const o = YANWANG_DEFAULT_WEAPON_ID;
const a = YOUMING_PROJECTILE_TARGET_COUNT;
const r = YOUMING_PROJECTILE_DOT_TICK_SECONDS;
const l = buildYoumingProjectileSkillParts;
const c = scheduleYoumingProjectileDots;

export function executeYanwangWeaponSkill(n,e,i,o,a){var r=n.getUnits().find((function(n){return n.uid===a}));if(!r)throw new Error("owner unit not found");var s=t(e),u=l({context:n,config:e,groupId:o,owner:r,damageSource:s}),d=u.targets,g=u.projectiles,p=u.hitEvents;return c(n,e,o,r.uid,d.map((function(n,e){var t,i;return{targetUid:n.uid,impactDelaySeconds:null!=(t=null==(i=p[e])?void 0:i.delaySeconds)?t:0}})),s),i.remainingCooldown=e.cooldownSeconds,{skillId:e.skillId,presentationId:e.presentationId,ownerUid:r.uid,ownerUnitId:e.ownerHeroUnitId,groupId:o,projectiles:g,hitEvents:p,targetUnits:d.map((function(n){return{uid:n.uid,x:n.position.x,y:n.position.y,cellX:n.cell.x,cellY:n.cell.y}}))}}

export const YANWANG_WEAPON_SKILL_CONFIG = {skillId:"eq_skill_weapon_yanwang_talisman_curse",displayName:"阎罗符令",presentationId:"yanwangTalismanCurse",ownerHeroUnitId:i,triggerWeaponId:o,cooldownSeconds:16,initialDelaySeconds:10.8,directionCount:a,range:999,hitWidth:0,baseDamage:90,attackMultiplier:2.4,dotBaseDamage:35,dotAttackMultiplier:.75,dotTicks:4,dotTickSeconds:r,maxTargets:a};

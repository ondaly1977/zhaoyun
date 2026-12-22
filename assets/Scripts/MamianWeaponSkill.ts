// @ts-nocheck
// 逆向生成自 chunks:///_virtual/MamianWeaponSkill.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { createWeaponSkillDamageSource } from './WeaponSkillTypes';
import { MAMIAN_HERO_UNIT_ID, MAMIAN_DEFAULT_WEAPON_ID } from './MamianHero';
import { YOUMING_PROJECTILE_TARGET_COUNT, YOUMING_PROJECTILE_DOT_TICK_SECONDS, buildYoumingProjectileSkillParts, scheduleYoumingProjectileDots } from './YoumingProjectileSkillLogic';

const n = cclegacy;
const i = createWeaponSkillDamageSource;
const t = MAMIAN_HERO_UNIT_ID;
const o = MAMIAN_DEFAULT_WEAPON_ID;
const a = YOUMING_PROJECTILE_TARGET_COUNT;
const r = YOUMING_PROJECTILE_DOT_TICK_SECONDS;
const l = buildYoumingProjectileSkillParts;
const c = scheduleYoumingProjectileDots;

export function executeMamianWeaponSkill(e,n,t,o,a){var r=e.getUnits().find((function(e){return e.uid===a}));if(!r)throw new Error("owner unit not found");var d=i(n),s=l({context:e,config:n,groupId:o,owner:r,damageSource:d}),u=s.targets,p=s.projectiles,I=s.hitEvents;return c(e,n,o,r.uid,u.map((function(e,n){var i,t;return{targetUid:e.uid,impactDelaySeconds:null!=(i=null==(t=I[n])?void 0:t.delaySeconds)?i:0}})),d),t.remainingCooldown=n.cooldownSeconds,{skillId:n.skillId,presentationId:n.presentationId,ownerUid:r.uid,ownerUnitId:n.ownerHeroUnitId,groupId:o,projectiles:p,hitEvents:I,targetUnits:u.map((function(e){return{uid:e.uid,x:e.position.x,y:e.position.y,cellX:e.cell.x,cellY:e.cell.y}}))}}

export const MAMIAN_WEAPON_SKILL_CONFIG = {skillId:"eq_skill_weapon_mamian_ghost_fire",displayName:"幽冥鬼火",presentationId:"mamianGhostFireCurse",ownerHeroUnitId:t,triggerWeaponId:o,cooldownSeconds:16,initialDelaySeconds:10.8,directionCount:a,range:999,hitWidth:0,baseDamage:80,attackMultiplier:2.2,dotBaseDamage:32,dotAttackMultiplier:.7,dotTicks:4,dotTickSeconds:r,maxTargets:a};

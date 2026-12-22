// @ts-nocheck
// 逆向生成自 chunks:///_virtual/ChangeWeaponSkill.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { createWeaponSkillDamageSource } from './WeaponSkillTypes';
import { CHANGE_HERO_UNIT_ID, CHANGE_DEFAULT_WEAPON_ID } from './ChangeHero';
import { buildFallingWeaponHitEvents } from './FallingWeaponSkillLogic';

const e = cclegacy;
const o = createWeaponSkillDamageSource;
const t = CHANGE_HERO_UNIT_ID;
const i = CHANGE_DEFAULT_WEAPON_ID;
const l = buildFallingWeaponHitEvents;

export function executeChangeWeaponSkill(n,e,t,i,a){var r=n.getUnits().find((function(n){return n.uid===a}));if(!r)throw new Error("owner unit not found");var c=o(e),s=l({context:n,config:e,groupId:i,owner:r,damageSource:c}),d=s.hitEvents,u=s.targetUnits;return t.remainingCooldown=e.cooldownSeconds,{skillId:e.skillId,presentationId:e.presentationId,ownerUid:r.uid,ownerUnitId:e.ownerHeroUnitId,groupId:i,projectiles:[{targetUid:null,startX:r.position.x,startY:r.position.y,endX:r.position.x,endY:r.position.y}],hitEvents:d,targetUnits:u.map((function(n){return{uid:n.uid,x:n.position.x,y:n.position.y,cellX:n.cell.x,cellY:n.cell.y}}))}}

export const CHANGE_WEAPON_SKILL_CONFIG = {skillId:"eq_skill_weapon_change_moonfall",displayName:"月刃流光",presentationId:"changeMoonfall",ownerHeroUnitId:t,triggerWeaponId:i,cooldownSeconds:15,initialDelaySeconds:10.4,directionCount:30,range:4,hitWidth:8,baseDamage:210,attackMultiplier:4.8};

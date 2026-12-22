// @ts-nocheck
// 逆向生成自 chunks:///_virtual/YangjianWeaponSkill.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { createWeaponSkillDamageSource } from './WeaponSkillTypes';
import { YANGJIAN_HERO_UNIT_ID, YANGJIAN_DEFAULT_WEAPON_ID } from './YangjianHero';
import { buildFallingWeaponHitEvents } from './FallingWeaponSkillLogic';

const i = cclegacy;
const e = createWeaponSkillDamageSource;
const t = YANGJIAN_HERO_UNIT_ID;
const o = YANGJIAN_DEFAULT_WEAPON_ID;
const a = buildFallingWeaponHitEvents;

export function executeYangjianWeaponSkill(n,i,t,o,r){var l=n.getUnits().find((function(n){return n.uid===r}));if(!l)throw new Error("owner unit not found");var s=e(i),c=a({context:n,config:i,groupId:o,owner:l,damageSource:s}),d=c.hitEvents,u=c.targetUnits;return t.remainingCooldown=i.cooldownSeconds,{skillId:i.skillId,presentationId:i.presentationId,ownerUid:l.uid,ownerUnitId:i.ownerHeroUnitId,groupId:o,projectiles:[{targetUid:null,startX:l.position.x,startY:l.position.y,endX:l.position.x,endY:l.position.y}],hitEvents:d,targetUnits:u.map((function(n){return{uid:n.uid,x:n.position.x,y:n.position.y,cellX:n.cell.x,cellY:n.cell.y}}))}}

export const YANGJIAN_WEAPON_SKILL_CONFIG = {skillId:"eq_skill_weapon_yangjian_heaven_spear_rain",displayName:"三尖枪雨",presentationId:"yangjianSpearRain",ownerHeroUnitId:t,triggerWeaponId:o,cooldownSeconds:15,initialDelaySeconds:10.4,directionCount:30,range:4,hitWidth:8,baseDamage:260,attackMultiplier:5.8};

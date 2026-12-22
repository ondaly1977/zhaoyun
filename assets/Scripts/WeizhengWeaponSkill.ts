// @ts-nocheck
// 逆向生成自 chunks:///_virtual/WeizhengWeaponSkill.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { createWeaponSkillDamageSource } from './WeaponSkillTypes';
import { WEIZHENG_HERO_UNIT_ID, WEIZHENG_DEFAULT_WEAPON_ID } from './WeizhengHero';
import { buildFallingWeaponHitEvents } from './FallingWeaponSkillLogic';

const e = cclegacy;
const i = createWeaponSkillDamageSource;
const o = WEIZHENG_HERO_UNIT_ID;
const t = WEIZHENG_DEFAULT_WEAPON_ID;
const r = buildFallingWeaponHitEvents;

export function executeWeizhengWeaponSkill(n,e,o,t,l){var a=n.getUnits().find((function(n){return n.uid===l}));if(!a)throw new Error("owner unit not found");var c=i(e),s=r({context:n,config:e,groupId:t,owner:a,damageSource:c,controlSeconds:e.controlSeconds}),d=s.hitEvents,u=s.targetUnits;return o.remainingCooldown=e.cooldownSeconds,{skillId:e.skillId,presentationId:e.presentationId,ownerUid:a.uid,ownerUnitId:e.ownerHeroUnitId,groupId:t,projectiles:[{targetUid:null,startX:a.position.x,startY:a.position.y,endX:a.position.x,endY:a.position.y}],hitEvents:d,targetUnits:u.map((function(n){return{uid:n.uid,x:n.position.x,y:n.position.y,cellX:n.cell.x,cellY:n.cell.y}}))}}

export const WEIZHENG_WEAPON_SKILL_CONFIG = {skillId:"eq_skill_weapon_weizheng_arrow_rain",displayName:"天刑箭雨",presentationId:"weizhengArrowRain",ownerHeroUnitId:o,triggerWeaponId:t,cooldownSeconds:15,initialDelaySeconds:10.2,directionCount:30,range:4,hitWidth:8,baseDamage:190,attackMultiplier:4.2,controlSeconds:1};

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/TangSengWeaponSkill.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { createWeaponSkillDamageSource } from './WeaponSkillTypes';
import { TANGSENG_HERO_UNIT_ID, TANGSENG_DEFAULT_WEAPON_ID } from './TangSengHero';

const n = extendsHelper;
const t = createForOfIteratorHelperLoose;
const r = cclegacy;
const o = createWeaponSkillDamageSource;
const i = TANGSENG_HERO_UNIT_ID;
const a = TANGSENG_DEFAULT_WEAPON_ID;

var s = 18;
var l = "hgs_tangseng_1";
var d = 5;
var u = 12;
var g = 5;
var c = .22;
var p = 1.4;
var m = {skillId:"eq_skill_weapon_tangseng_golden_body_crossing",displayName:"金光护体",presentationId:"tangsengGoldenBodyCrossing",ownerHeroUnitId:i,triggerWeaponId:a,cooldownSeconds:1*s,initialDelaySeconds:1*s,directionCount:u,range:g,hitWidth:.62,baseDamage:0,attackMultiplier:.2,combatPrimerSeconds:.2,resetCombatPrimerOnTrigger:!1,useSkillRangeForCombatCheck:!0};

function I(e,n,r){var o=e.getComposeGroups().find((function(e){return e.groupId===n}));if(!o)return null;for(var i,a=t(o.unitUids);!(i=a()).done;){var s=i.value,l=e.getUnit(s);if((null==l?void 0:l.type)===r)return l}return null}
function S(e){return e.filter((function(e){return"monster"===e.side&&e.hp>0&&!function(e){var n,t;return(null!=(n=e.spawnJumpTimer)?n:0)>0||(null!=(t=e.jumpMoveTimer)?t:0)>0}(e)}))}
function _(e){return{uid:e.uid,x:e.position.x,y:e.position.y,cellX:e.cell.x,cellY:e.cell.y}}

export const TANGSENG_WOODFISH_MERIT_REQUIRED = 18;

export const TANGSENG_GOLDEN_BODY_WAVE_COUNT = 5;

export const TANGSENG_GOLDEN_BODY_DIRECTION_COUNT = 12;

export const TANGSENG_GOLDEN_BODY_RANGE_CELLS = 5;

export const TANGSENG_WOODFISH_WEAPON_SKILL_CONFIG = {skillId:"eq_skill_weapon_tangseng_woodfish_barrage",displayName:"木鱼功德",presentationId:"tangsengWoodfishBarrage",ownerHeroUnitId:i,triggerWeaponId:a,cooldownSeconds:1,initialDelaySeconds:.8,directionCount:1,range:999,hitWidth:0,baseDamage:0,attackMultiplier:0,combatPrimerSeconds:.2,resetCombatPrimerOnTrigger:!1,useSkillRangeForCombatCheck:!0};

export const TANGSENG_CHANT_SLOW_WEAPON_SKILL_CONFIG = {skillId:"eq_skill_weapon_tangseng_chant_speeddown",displayName:"紧箍诵咒",presentationId:"tangsengChantSlow",ownerHeroUnitId:i,triggerWeaponId:a,cooldownSeconds:22,initialDelaySeconds:22,directionCount:1,range:999,hitWidth:0,baseDamage:0,attackMultiplier:0,controlSeconds:3,combatPrimerSeconds:.2,resetCombatPrimerOnTrigger:!1,useSkillRangeForCombatCheck:!0};

export function executeTangSengChantSlowWeaponSkill(e,n,t,r,i){var a,s=e.getUnit(i);if(!s)throw new Error("owner unit not found");for(var l=Math.max(.1,null!=(a=n.controlSeconds)?a:3),d=o(n),u=[],g=0,c=S(e.getUnits());g<c.length;g++){var p=c[g];e.getCombatSystem().applyStunToMonster(s,p,l,d,"dizzy")&&u.push(p)}return t.remainingCooldown=n.cooldownSeconds,{skillId:n.skillId,presentationId:n.presentationId,ownerUid:s.uid,ownerUnitId:n.ownerHeroUnitId,groupId:r,projectiles:[],targetUnits:u.map(_)}}

export function executeTangSengWoodfishWeaponSkill(e,r,i,a,u){var g,f,h=e.getUnit(u);if(!h)throw new Error("owner unit not found");var v=null!=(g=I(e,a,"hgs_tangseng_2"))?g:h,N=i,w=(k=null!=(f=N.tangSengMerit)?f:0,Math.max(0,Math.min(s,Math.floor(k)))),U=w<s?1:0,y=Math.min(s,w+U);var k;N.tangSengMerit=y;var E=y>=s;E&&(N.tangSengMerit=0);i.remainingCooldown=r.cooldownSeconds;var C={current:y,required:s,gained:U,completed:E,sourceUnitUid:v.uid};if(E)return n({},function(e,n,r,i){var a,s=e.getUnit(i);if(!s)throw new Error("owner unit not found");for(var u=null!=(a=I(e,r,l))?a:s,g=Math.max(.1,n.range),m=function(e){var n=Math.max(1,Math.floor(e));return Array.from({length:n},(function(e,t){var r=-Math.PI/2+t*Math.PI*2/n;return{x:Math.cos(r),y:Math.sin(r)}}))}(n.directionCount),f=function(e,n,r){for(var o=[],i=0;i<d;i+=1)for(var a,s=i*c,l=t(n);!(a=l()).done;){var u=a.value;o.push({targetUid:null,startX:e.position.x,startY:e.position.y,endX:e.position.x+u.x*r,endY:e.position.y+u.y*r,directionX:u.x,directionY:u.y,travelSeconds:p,launchDelaySeconds:s})}return o}(u,m,g),h=function(e,n,r,o,i){for(var a,s=[],l=t(n);!(a=l()).done;){for(var d,u=a.value,g=u.position.x-e.position.x,c=-(u.position.y-e.position.y),p=Number.POSITIVE_INFINITY,m=t(r);!(d=m()).done;){var I=d.value,S=g*I.x+c*I.y;if(!(S<=0||S>o))Math.abs(-g*I.y+c*I.x)<=i&&S<p&&(p=S)}Number.isFinite(p)&&s.push({target:u,distance:p})}return s.sort((function(e,n){return e.distance-n.distance||e.target.uid-n.target.uid}))}(u,S(e.getUnits()),m,g,Math.max(.1,n.hitWidth)),v=Math.max(1,e.calculateHeroSkillDamage(r,s,n.baseDamage,n.attackMultiplier)),N=o(n),w=[],U=0;U<d;U+=1)for(var y,k=U*c,E=t(h);!(y=E()).done;){var C=y.value;w.push({targetUid:C.target.uid,impactX:C.target.position.x,impactY:C.target.position.y,delaySeconds:k+p*Math.min(1,C.distance/g),damage:v,retargetMode:"none",retargetRadius:0,statisticsSource:N,canCrit:!0})}return{skillId:n.skillId,skillDisplayName:n.displayName,presentationId:n.presentationId,ownerUid:s.uid,ownerUnitId:n.ownerHeroUnitId,sourceUnitUid:u.uid,groupId:r,projectiles:f,hitEvents:w,targetUnits:h.map((function(e){return _(e.target)}))}}(e,m,a,h.uid),{progress:C});return{skillId:r.skillId,presentationId:r.presentationId,ownerUid:h.uid,ownerUnitId:r.ownerHeroUnitId,sourceUnitUid:v.uid,groupId:a,projectiles:[],hitEvents:[],targetUnits:[],progress:C}}

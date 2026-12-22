// @ts-nocheck
// 逆向生成自 chunks:///_virtual/NiumaWeaponSkill.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { createWeaponSkillDamageSource } from './WeaponSkillTypes';
import { NIUMA_HERO_UNIT_ID, NIUMA_EXCLUSIVE_WEAPON_ID } from './NiumaHero';

const t = createForOfIteratorHelperLoose;
const e = cclegacy;
const o = createWeaponSkillDamageSource;
const i = NIUMA_HERO_UNIT_ID;
const r = NIUMA_EXCLUSIVE_WEAPON_ID;

var a = "monster_boss_001";

function l(n,e,o,i,r){var a,l,u=null!=(a=o.directionX)?a:0,s=null!=(l=o.directionY)?l:0,c=Math.hypot(u,s);if(c<=0)return null;for(var d,p=u/c,f=s/c,h=null,m=Number.POSITIVE_INFINITY,I=t(e);!(d=I()).done;){var v=d.value;if(!r.has(v.uid)){var g=v.position.x-n.position.x,M=-(v.position.y-n.position.y),S=g*p+M*f;if(!(S<=0||S>i))Math.abs(-g*f+M*p)>.56||S<m&&(h=v,m=S)}}return h}
function u(n,t){return function(n){var t;return!!n.bossId||"boss"===n.monsterLabel||n.configId===a||n.configId.toLowerCase().includes("boss")||(null!=(t=n.tags)?t:[]).includes("boss")}(n)?Math.max(1,Math.round(2*t)):t}
function s(n,t,e){var o,i,r=null!=(o=null==n?void 0:n.launchDelaySeconds)?o:0,a=null!=(i=null==n?void 0:n.travelSeconds)?i:.82;return e?Math.min(.62,r+.78*a+.01*t):r+.58*a}
function c(n,t,e){return(.82+n%2*.035)*Math.min(1.16,Math.max(.9,d(e)/11))}
function d(n){var t,e,o=Math.max(1,null!=(t=null==n?void 0:n.width)?t:8),i=Math.max(1,null!=(e=null==n?void 0:n.height)?e:7);return Math.hypot(o,i)+2}
function p(n,t){var e=t.position.x-n.position.x,o=t.position.y-n.position.y;return e*e+o*o}

export function executeNiumaWeaponSkill(n,e,i,r,a){var f=n.getUnits().find((function(n){return n.uid===a}));if(!f)throw new Error("owner unit not found");var h=Math.max(1,Math.floor(n.getHeroComposeLevel(r))),m=function(n,t){return n.filter((function(n){return"monster"===n.side&&n.hp>0})).sort((function(n,e){return p(t,n)-p(t,e)}))}(n.getUnits(),f),I=o(e),v=Math.max(1,n.calculateHeroSkillDamage(r,f,e.baseDamage,e.attackMultiplier)),g=h>=5,M=function(n,t,e){for(var o=Math.max(1,Math.floor(e)),i=[],r=0;r<o;r+=1){var a=-Math.PI/2+r*(2*Math.PI/o),l=Math.cos(a),u=Math.sin(a);i.push({targetUid:null,startX:n.cell.x,startY:n.cell.y,directionX:l,directionY:u,launchDelaySeconds:.024*r,travelSeconds:c(r,o,t)})}return i}(f,n.getMap(),g?12:5),S=g?m:function(n,e,o,i){for(var r,a=[],u=new Set,s=d(i),c=t(o);!(r=c()).done;){var p=l(n,e,r.value,s,u);p&&(a.push(p),u.add(p.uid))}return a}(f,m,M,n.getMap()),x=function(n,t,e,o,i){return n.map((function(n,r){var a=t[r%Math.max(1,t.length)];return{targetUid:n.uid,impactX:n.position.x,impactY:n.position.y,delaySeconds:s(a,r,i),damage:u(n,e),retargetMode:"none",retargetRadius:0,statisticsSource:o,canCrit:!0}}))}(S,M,v,I,g);return i.remainingCooldown=e.cooldownSeconds,{skillId:e.skillId,presentationId:e.presentationId,ownerUid:f.uid,ownerUnitId:e.ownerHeroUnitId,groupId:r,projectiles:M,hitEvents:x,targetUnits:S.map((function(n){return{uid:n.uid,x:n.position.x,y:n.position.y,cellX:n.cell.x,cellY:n.cell.y}}))}}

export const NIUMA_WEAPON_SKILL_CONFIG = {skillId:"eq_skill_weapon_niuma_online_overtime",displayName:"在线加班",presentationId:"niumaKeyboardOvertime",ownerHeroUnitId:i,triggerWeaponId:r,cooldownSeconds:13,initialDelaySeconds:8.2,directionCount:5,range:999,hitWidth:.56,baseDamage:52,attackMultiplier:1.35,maxTargets:5};

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/LijingWeaponSkill.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { createWeaponSkillDamageSource } from './WeaponSkillTypes';
import { LIJING_HERO_UNIT_ID, LIJING_DEFAULT_WEAPON_ID } from './LijingHero';

const n = createForOfIteratorHelperLoose;
const e = cclegacy;
const i = createWeaponSkillDamageSource;
const a = LIJING_HERO_UNIT_ID;
const o = LIJING_DEFAULT_WEAPON_ID;

var r = 15;
var l = .92;
var s = .055;

function u(t,n){var e=n.position.x-t.position.x,i=n.position.y-t.position.y;return e*e+i*i}
function c(t,n){var e=.35*-Math.PI+n*(1.7*Math.PI/Math.max(1,14));return{targetUid:null,startX:t.position.x,startY:t.position.y,endX:t.position.x+6.2*Math.cos(e),endY:t.position.y+6.2*Math.sin(e),travelSeconds:l,launchDelaySeconds:n*s}}

export function executeLijingWeaponSkill(t,e,a,o,d){var p,g=t.getUnits(),h=g.find((function(t){return t.uid===d}));if(!h)throw new Error("owner unit not found");var y=i(e),f=function(t,e,i){var a=Math.max(0,Math.floor(i));if(a<=0)return[];for(var o,r=[],l=n(e);!(o=l()).done;){var s=o.value;"monster"===s.side&&s.hp>0&&r.push(s)}r.sort((function(n,e){return u(t,n)-u(t,e)})),r.length>a&&(r.length=a);return r}(h,g,null!=(p=e.maxTargets)?p:r),x=function(t,n,e){var i=t.getMonsterRouteGridPath();if(i.length<2)return[];for(var a=[],o=i[i.length-1],r=function(t,n,e){var i=73856093*t^19349663*n^83492791*e;return(i>>>=0)||2463534242}(n,i.length,Math.round(i[0].x+o.y)),u=function(){return(r=1664525*r+1013904223>>>0)/4294967295},c=0;c<e;c+=1){var d,p=e<=1?0:c/(e-1),g=p*(i.length-1),h=Math.min(i.length-2,Math.max(0,Math.floor(g))),y=Math.max(0,Math.min(1,g-h)),f=i[h],x=null!=(d=i[h+1])?d:f,I=x.x-f.x,m=x.y-f.y,v=Math.sqrt(I*I+m*m);v<=.001?(I=0,m=-1):(I/=v,m/=v);var S=-m,M=I,_=2*(u()-.5)*.32,k=2*(u()-.5)*.18,w=.72*p+.08*u();a.push({x:f.x+(x.x-f.x)*y+S*_+I*k,y:f.y+(x.y-f.y)*y+M*_+m*k,delaySeconds:l+c*s+.2*w})}return a}(t,h.uid,r),I=function(t,n){var e;return null!=(e=x[n])?e:{x:t.position.x,y:t.position.y,delaySeconds:l+n*s}},m=f.map((function(t,n){return{targetUid:t.uid,startX:h.position.x,startY:h.position.y,endX:I(t,n).x,endY:I(t,n).y,travelSeconds:l,launchDelaySeconds:Math.max(0,I(t,n).delaySeconds-l)}}));for(;m.length<r;)m.push(c(h,m.length));var v=Math.max(1,t.calculateHeroSkillDamage(o,h,e.baseDamage,e.attackMultiplier)),S=f.map((function(t,n){var e=I(t,n);return{targetUid:t.uid,impactX:e.x,impactY:e.y,delaySeconds:e.delaySeconds,damage:v,retargetMode:"nearestAtImpact",retargetRadius:1.05,statisticsSource:y,canCrit:!0}}));return a.remainingCooldown=e.cooldownSeconds,{skillId:e.skillId,presentationId:e.presentationId,ownerUid:h.uid,ownerUnitId:e.ownerHeroUnitId,groupId:o,projectiles:m,hitEvents:S,targetUnits:f.map((function(t){return{uid:t.uid,x:t.position.x,y:t.position.y,cellX:t.cell.x,cellY:t.cell.y}}))}}

export const LIJING_WEAPON_SKILL_CONFIG = {skillId:"eq_skill_weapon_lijing_pagoda_barrage",displayName:"天王箭雨",presentationId:"lijingArrowRain",ownerHeroUnitId:a,triggerWeaponId:o,cooldownSeconds:15,initialDelaySeconds:10.2,directionCount:r,range:999,hitWidth:0,baseDamage:190,attackMultiplier:4.4,maxTargets:r};

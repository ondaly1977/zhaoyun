// @ts-nocheck
// 逆向生成自 chunks:///_virtual/MonkeyKingWeaponSkill.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { createWeaponSkillDamageSource } from './WeaponSkillTypes';
import { MONKEY_KING_HERO_UNIT_ID, MONKEY_KING_DEFAULT_WEAPON_ID } from './MonkeyKingHero';

const n = createForOfIteratorHelperLoose;
const t = extendsHelper;
const i = cclegacy;
const o = createWeaponSkillDamageSource;
const r = MONKEY_KING_HERO_UNIT_ID;
const a = MONKEY_KING_DEFAULT_WEAPON_ID;

var u = 2*Math.PI;

function l(e,i,o,r,a,u,l){for(var d,s=l/2,c=[],p=n(a);!(d=p()).done;){var g=d.value,h=g.x-e,f=g.y-i,v=h*o+f*r;if(!(v<=0||v>u))Math.abs(-h*r+f*o)<=s&&c.push(t({},g,{distance:v}))}return c.sort((function(e,n){return e.distance-n.distance})),c.map((function(e){return{uid:e.uid,x:e.x,y:e.y,hp:e.hp,maxHp:e.maxHp}}))}

export function executeMonkeyKingWeaponSkill(e,t,i,r,a){var d=e.getUnits(),s=e.getCombatSystem(),c=d.find((function(e){return e.uid===a}));if(!c)throw new Error("owner unit not found");for(var p,g=o(t),h=d.filter((function(e){return"monster"===e.side&&e.hp>0})),f=new Map(h.map((function(e){return[e.uid,e]}))),v=h.map((function(e){return{uid:e.uid,x:e.position.x,y:e.position.y,hp:e.hp,maxHp:e.maxHp}})),y=function(e){for(var n=[],t=u/e,i=0;i<e;i+=1){var o=i*t;n.push([o,Math.cos(o),Math.sin(o)])}return n}(t.directionCount),x=new Map,I=[],m=new Set,M=n(y);!(p=M()).done;){var _=p.value,k=_[0],w=_[1],S=_[2],H=l(c.position.x,c.position.y,w,S,v,t.range,t.hitWidth);x.set(k,H);for(var K,D=n(H);!(K=D()).done;){var N=K.value;m.has(N.uid)||(m.add(N.uid),I.push(N))}}for(var W=0,U=I;W<U.length;W++){var O=U[W],E=Math.max(1,Math.min(O.hp,e.calculateHeroSkillDamage(r,c,t.baseDamage,t.attackMultiplier))),b=f.get(O.uid);b&&s.applyDirectDamage(c,b,E,g,!0)}var Y=function(e,t,i,o,r){for(var a,u=[],l=n(o);!(a=l()).done;){var d,s,c=a.value,p=c[0],g=c[1],h=c[2],f=null!=(d=r.get(p))?d:[],v=f.length>0?f[0]:null;u.push({targetUid:null!=(s=null==v?void 0:v.uid)?s:null,startX:t,startY:i,endX:t+g*e.range,endY:i+h*e.range})}return u}(t,c.position.x,c.position.y,y,x),L=I.map((function(e){var n=f.get(e.uid);return n?{uid:e.uid,x:e.x,y:e.y,cellX:n.cell.x,cellY:n.cell.y}:{uid:e.uid,x:e.x,y:e.y,cellX:Math.round(e.x),cellY:Math.round(e.y)}}));return i.remainingCooldown=t.cooldownSeconds,{skillId:t.skillId,presentationId:t.presentationId,ownerUid:c.uid,ownerUnitId:t.ownerHeroUnitId,groupId:r,projectiles:Y,targetUnits:L}}

export const MONKEY_KING_WEAPON_SKILL_CONFIG = {skillId:"eq_skill_weapon_swk_jgb_high",displayName:"金箍破阵",presentationId:"projectileBurst",ownerHeroUnitId:r,triggerWeaponId:a,cooldownSeconds:14,initialDelaySeconds:9.5,directionCount:12,range:720,hitWidth:56,baseDamage:135,attackMultiplier:3.8};

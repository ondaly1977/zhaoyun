// @ts-nocheck
// 逆向生成自 chunks:///_virtual/YoumingProjectileSkillLogic.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';

const e = createForOfIteratorHelperLoose;
const a = cclegacy;

var n = 10;
var o = 4;
var r = 1;
var i = .055;
var l = .48;
var u = 5.6;
var s = [0,-1,1,-2,2,-3,3];

function c(t,a,n,i,l,u){var s,c,d=Math.max(0,Math.floor(null!=(s=a.dotTicks)?s:o)),h=Math.max(.1,null!=(c=a.dotTickSeconds)?c:r);if(!(d<=0||0===l.length)){for(var g,p=new Map,f=e(l);!(g=f()).done;)for(var v=g.value,m=1;m<=d;m+=1){var S=v.impactDelaySeconds+m*h,M=.12*Math.ceil(S/.12),_=p.get(M);_?_.push(v.targetUid):p.set(M,[v.targetUid])}for(var I,x=function(){var o=I.value,r=o[0],l=o[1];t.scheduleTimer((function(){var o,r,s=t.getUnit(i);if(s)for(var c,d=Math.max(1,t.calculateHeroSkillDamage(n,s,null!=(o=a.dotBaseDamage)?o:0,null!=(r=a.dotAttackMultiplier)?r:0)),h=e(l);!(c=h()).done;){var g=c.value,p=t.getUnit(g);!p||"monster"!==p.side||p.hp<=0||t.getCombatSystem().applyDirectDamage(s,p,d,u,!0)}}),r)},E=e(p.entries());!(I=E()).done;)x()}}
function d(t,e){var a=e.position.x-t.position.x,n=e.position.y-t.position.y;return a*a+n*n}
function h(t,e,a,n,o,r){var i=.25*-Math.PI+e*(1.5*Math.PI/Math.max(1,a-1));return{targetUid:null,startX:t.position.x,startY:t.position.y,endX:t.position.x+Math.cos(i)*r,endY:t.position.y+Math.sin(i)*r,travelSeconds:n,launchDelaySeconds:e*o}}

export const YOUMING_PROJECTILE_TARGET_COUNT = 10;

export const YOUMING_PROJECTILE_DOT_TICKS = 4;

export const YOUMING_PROJECTILE_DOT_TICK_SECONDS = 1;

export const YOUMING_PROJECTILE_LAUNCH_STAGGER_SECONDS = .055;

export const YOUMING_PROJECTILE_TRAVEL_SECONDS = .48;

export const YOUMING_PROJECTILE_MISS_DISTANCE = 5.6;

export function buildYoumingProjectileSkillParts(t){var a,o,r,c,g=Math.max(1,Math.floor(null!=(a=t.targetCount)?a:n)),p=Math.max(.12,null!=(o=t.travelSeconds)?o:l),f=Math.max(0,null!=(r=t.launchStaggerSeconds)?r:i),v=Math.max(.1,null!=(c=t.missDistance)?c:u),m=function(t,a,n){for(var o,r=[],i=e(a);!(o=i()).done;){var l=o.value;"monster"===l.side&&l.hp>0&&r.push(l)}r.sort((function(e,a){return d(t,e)-d(t,a)}));for(var u=[],c=new Set,h=0,g=r;h<g.length;h++){var p=g[h],f=p.cell.x+","+p.cell.y;c.has(f)||(c.add(f),u.push(p))}var v=function(t,a){if(t.length<=a)return t;for(var n=[],o=new Set,r=0;r<a;r+=1){for(var i,l=1===a?0:Math.round(r*(t.length-1)/(a-1)),u=void 0,c=e(s);!(i=c()).done;){var d=t[l+i.value];if(d&&!o.has(d.uid)){u=d;break}}u&&(n.push(u),o.add(u.uid))}for(var h,g=e(t);!(h=g()).done;){var p=h.value;if(n.length>=a)break;o.has(p.uid)||(n.push(p),o.add(p.uid))}return n}(u,n);if(v.length>=n)return v;for(var m=new Set(v.map((function(t){return t.uid}))),S=0,M=r;S<M.length;S++){var _=M[S];if(v.length>=n)break;m.has(_.uid)||(v.push(_),m.add(_.uid))}return v}(t.owner,t.context.getUnits(),g),S=Math.max(1,t.context.calculateHeroSkillDamage(t.groupId,t.owner,t.config.baseDamage,t.config.attackMultiplier)),M=m.map((function(e,a){return{targetUid:e.uid,startX:t.owner.position.x,startY:t.owner.position.y,endX:e.position.x,endY:e.position.y,travelSeconds:p,launchDelaySeconds:a*f}})),_=m.map((function(e,a){return{targetUid:e.uid,impactX:e.position.x,impactY:e.position.y,delaySeconds:a*f+p,damage:S,retargetMode:"none",retargetRadius:0,statisticsSource:t.damageSource,canCrit:!0}}));for(;M.length<g;)M.push(h(t.owner,M.length,g,p,f,v));return{targets:m,projectiles:M,hitEvents:_}}

export function scheduleYoumingProjectileDot(t,e,a,n,o,r,i){c(t,e,a,n,[{targetUid:o,impactDelaySeconds:r}],i)}

export const scheduleYoumingProjectileDots = c;

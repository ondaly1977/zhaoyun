// @ts-nocheck
// 逆向生成自 chunks:///_virtual/FallingWeaponSkillLogic.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';

const n = createForOfIteratorHelperLoose;
const e = cclegacy;

var o = 30;
var a = .15;
var i = 1.5;
var r = .08;
var c = .16;
var l = .72;
var s = .08;
var u = .32;
var _ = .18;
var g = 1.35;
var L = 1.15;

function E(t){return a+i+r+c*(.86+t%4*.045)}
function d(t,n,e){if(void 0===e&&(e=o),n.length<2)return[];for(var a=[],i=n[n.length-1],r=function(t,n,e){var o=73856093*t^19349663*n^83492791*e;return(o>>>=0)||2463534242}(t,n.length,Math.round(n[0].x+i.y)),c=function(){return(r=1664525*r+1013904223>>>0)/4294967295},g=Math.max(1,Math.floor(e)),L=0;L<g;L+=1){var d,A=g<=1?0:L/(g-1),S=A*(n.length-1),p=Math.min(n.length-2,Math.max(0,Math.floor(S))),f=Math.max(0,Math.min(1,S-p)),h=n[p],N=null!=(d=n[p+1])?d:h,O=N.x-h.x,x=N.y-h.y,I=Math.sqrt(O*O+x*x);I<=.001?(O=0,x=-1):(O/=I,x/=I);var R=-x,m=O,v=2*(c()-.5)*u,y=2*(c()-.5)*_,F=A*l+c()*s;a.push({x:h.x+(N.x-h.x)*f+R*v+O*y,y:h.y+(N.y-h.y)*f+m*v+x*y,startDelaySeconds:F,impactDelaySeconds:F+E(L)})}return a}
function A(t,n,e,o){return{targetUid:t.uid,impactX:n.x,impactY:n.y,delaySeconds:n.impactDelaySeconds,damage:e,retargetMode:"nearestAtImpact",retargetRadius:L,statisticsSource:o.damageSource,canCrit:!0,controlSeconds:o.controlSeconds}}
function S(t,e,o,a,i){for(var r,c=null,l=a*a,s=n(t);!(r=s()).done;){var u=r.value;if(!("monster"!==u.side||u.hp<=0||i.has(u.uid))){var _=u.position.x-e,g=u.position.y-o,L=_*_+g*g;L>l||(c=u,l=L)}}return c}
function p(t,n,e){var o=n.position.x-t.position.x,a=n.position.y-t.position.y;return o*o+a*a<=e*e}

export const FALLING_WEAPON_DROP_COUNT = 30;

export const FALLING_WEAPON_RISE_SECONDS = .15;

export const FALLING_WEAPON_HOVER_SECONDS = 1.5;

export const FALLING_WEAPON_STAB_ANTICIPATION_SECONDS = .08;

export const FALLING_WEAPON_FALL_SECONDS = .16;

export const FALLING_WEAPON_STAGGER_SECONDS = .72;

export const FALLING_WEAPON_ROUTE_DELAY_JITTER_SECONDS = .08;

export const FALLING_WEAPON_ROUTE_LATERAL_JITTER_CELLS = .32;

export const FALLING_WEAPON_ROUTE_FORWARD_JITTER_CELLS = .18;

export const FALLING_WEAPON_ROUTE_TARGET_RADIUS_CELLS = 1.35;

export const FALLING_WEAPON_RETARGET_RADIUS_CELLS = 1.15;

export function buildFallingWeaponHitEvents(t){var e,a=d(t.owner.uid,t.context.getMonsterRouteGridPath(),t.config.directionCount||o),i=Math.max(0,Math.floor(null!=(e=t.config.maxTargets)?e:t.config.directionCount)),r=Math.max(1,t.context.calculateHeroSkillDamage(t.groupId,t.owner,t.config.baseDamage,t.config.attackMultiplier)),c=[],s=[],u=new Set;if(a.length>0){for(var _=0;_<a.length&&c.length<i;_+=1){var L=a[_],f=S(t.context.getUnits(),L.x,L.y,g,u);f&&(u.add(f.uid),s.push(f),c.push(A(f,L,r,t)))}return{hitEvents:c,targetUnits:s}}for(var h,N=0,O=n(t.context.getUnits());!(h=O()).done;){var x=h.value;if(N>=i)break;if(!("monster"!==x.side||x.hp<=0)&&p(t.owner,x,t.config.range)){var I=N/Math.max(1,i)*l,R={x:x.position.x,y:x.position.y,startDelaySeconds:I,impactDelaySeconds:I+E(N)};s.push(x),c.push(A(x,R,r,t)),N+=1}}return{hitEvents:c,targetUnits:s}}

export const buildFallingWeaponRouteImpactPoints = d;

export const getFallingWeaponImpactOffsetSeconds = E;

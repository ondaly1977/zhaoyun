// @ts-nocheck
// 逆向生成自 chunks:///_virtual/WangpoWeaponSkill.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { createWeaponSkillDamageSource } from './WeaponSkillTypes';
import { BattleGridRules } from './BattleGridRules';
import { WANGPO_HERO_UNIT_ID, WANGPO_EXCLUSIVE_WEAPON_ID } from './WangpoHero';

const n = createForOfIteratorHelperLoose;
const r = extendsHelper;
const t = cclegacy;
const a = createWeaponSkillDamageSource;
const o = BattleGridRules;
const l = WANGPO_HERO_UNIT_ID;
const i = WANGPO_EXCLUSIVE_WEAPON_ID;

var u = [0,5,8,11,14];
var s = [{x:1,y:0},{x:-1,y:0},{x:0,y:1},{x:0,y:-1}];
var f = "monster_boss_001";

function c(e){return e.map((function(e){return{targetUid:null,startX:e.x,startY:e.y,endX:e.x,endY:e.y,launchDelaySeconds:0,travelSeconds:3}}))}
function d(e,n,r,t){var a=Math.max(0,Math.floor(t));if(a<=0)return[];var o=e.filter((function(e){return"monster"===e.side&&e.hp>0&&p(e,n,r)>0}));return o.sort((function(e,r){return y(e,n)-y(r,n)})),o.length>a&&(o.length=a),o}
function p(e,r,t){for(var a,o=Math.max(.1,t)*Math.max(.1,t),l=0,i=n(r);!(a=i()).done;){var u=a.value,s=e.position.x-u.x,f=e.position.y-u.y;if(s*s+f*f<=o&&(l+=1)>=3)return l}return l}
function y(e,r){for(var t,a=Number.POSITIVE_INFINITY,o=n(r);!(t=o()).done;){var l=t.value,i=e.position.x-l.x,u=e.position.y-l.y;a=Math.min(a,i*i+u*u)}return a}
function h(e,n){return function(e){var n;return!!e.bossId||"boss"===e.monsterLabel||e.configId===f||e.configId.toLowerCase().includes("boss")||(null!=(n=e.tags)?n:[]).includes("boss")}(e)?Math.max(1,Math.round(2*n)):n}

export function executeWangpoWeaponSkill(e,t,l,i,f){var y,g=e.getUnits().find((function(e){return e.uid===f}));if(!g)throw new Error("owner unit not found");var m=Math.max(1,Math.floor(e.getHeroComposeLevel(i))),v=function(e,n){if(0===e.length)return[];var r=function(e,n){var r,t=Math.max(1,Math.floor(e));if(t>=5)return n;var a=null!=(r=u[t])?r:u[1];return Math.max(1,Math.min(n,a))}(n,e.length);if(r>=e.length)return e.map((function(e){return{x:e.x,y:e.y}}));if(r<=1){var t=e[0];return[{x:t.x,y:t.y}]}for(var a=[],o=new Set,l=0;l<r;l+=1){var i=Math.round(l*(e.length-1)/(r-1));if(!o.has(i)){o.add(i);var s=e[i];a.push({x:s.x,y:s.y})}}return a}(function(e){var t,a=e.getMap();if(!a)return[];var l=function(e,n){if(!function(e){if(e.length<2)return!1;for(var n=1;n<e.length;n+=1){var r=e[n-1],t=e[n];if(1!==Math.abs(t.x-r.x)+Math.abs(t.y-r.y))return!1}return!0}(n))return[];var r=n[0],t=n[n.length-1];if(o.sameCell(r,e.playerCoreCell))return n.map((function(e){return{x:e.x,y:e.y}}));if(o.sameCell(t,e.playerCoreCell))return[].concat(n).reverse().map((function(e){return{x:e.x,y:e.y}}));return n.map((function(e){return{x:e.x,y:e.y}}))}(a,e.getMonsterRouteGridPath());if(l.length>=2)return l;var i=function(e,t,a){var l,i=new Set((null!=(l=e.guaranteedRoute)?l:[]).map((function(e){return o.key(e)})));i.add(o.key(t)),i.add(o.key(a));var u=[r({},t)],f=new Map;f.set(o.key(t),null);for(;u.length>0;){var c=u.shift();if(o.sameCell(c,a))break;for(var d,p=n(s);!(d=p()).done;){var y=d.value,h={x:c.x+y.x,y:c.y+y.y},g=o.key(h);o.isInside(e,h)&&i.has(g)&&!f.has(g)&&(f.set(g,o.key(c)),u.push(h))}}var m=o.key(a);if(!f.has(m))return[];var v=[],x=m;for(;x;){var I;v.push(o.parseKey(x)),x=null!=(I=f.get(x))?I:null}return v.reverse()}(a,a.playerCoreCell,function(e){if(0===e.enemySpawnCells.length)return e.playerCoreCell;if(1===e.enemySpawnCells.length)return e.enemySpawnCells[0];for(var r,t=e.playerCoreCell.x,a=e.playerCoreCell.y,o=e.enemySpawnCells[0],l=Number.POSITIVE_INFINITY,i=n(e.enemySpawnCells);!(r=i()).done;){var u=r.value,s=u.x-t,f=u.y-a,c=s*s+f*f;c<l&&(l=c,o=u)}return o}(a));return i.length>0?i:(null!=(t=a.guaranteedRoute)?t:[]).map((function(e){return r({},e)}))}(e),m),x=a(t);(function(e,n,r,t,a,o){if(0===a.length)return;e.scheduleTimer((function(){var l,i,u=e.getUnits(),s=null!=(l=u.find((function(e){return e.uid===t.uid})))?l:t;if(!(s.hp<=0))for(var f=Math.max(1,e.calculateHeroSkillDamage(r,s,n.baseDamage,n.attackMultiplier)),c=0,y=d(u,a,n.hitWidth,null!=(i=n.maxTargets)?i:28);c<y.length;c++){var g=y[c],m=Math.min(3,p(g,a,n.hitWidth));if(!(m<=0)){var v=h(g,f)*m;e.getCombatSystem().applyDirectDamage(s,g,v,o,!0)}}}),3)})(e,t,i,g,v,x),l.remainingCooldown=t.cooldownSeconds;var I=d(e.getUnits(),v,t.hitWidth,null!=(y=t.maxTargets)?y:28);return{skillId:t.skillId,presentationId:t.presentationId,ownerUid:g.uid,ownerUnitId:t.ownerHeroUnitId,groupId:i,projectiles:c(v),targetUnits:I.map((function(e){return{uid:e.uid,x:e.position.x,y:e.position.y,cellX:e.cell.x,cellY:e.cell.y}}))}}

export const WANGPO_WEAPON_SKILL_CONFIG = {skillId:"eq_skill_weapon_wangpo_watermelon_bombs",displayName:"王婆卖瓜",presentationId:"wangpoWatermelonBombs",ownerHeroUnitId:l,triggerWeaponId:i,cooldownSeconds:13,initialDelaySeconds:8.2,directionCount:1,range:999,hitWidth:1.15,baseDamage:38,attackMultiplier:1,maxTargets:28};

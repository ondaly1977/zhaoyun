// @ts-nocheck
// 逆向生成自 chunks:///_virtual/NezhaWeaponSkill.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { createWeaponSkillDamageSource } from './WeaponSkillTypes';
import { BattleGridRules } from './BattleGridRules';
import { NEZHA_HERO_UNIT_ID, NEZHA_DEFAULT_WEAPON_ID } from './NezhaHero';

const n = createForOfIteratorHelperLoose;
const t = extendsHelper;
const r = cclegacy;
const a = createWeaponSkillDamageSource;
const o = BattleGridRules;
const l = NEZHA_HERO_UNIT_ID;
const i = NEZHA_DEFAULT_WEAPON_ID;

var u = [{x:1,y:0},{x:-1,y:0},{x:0,y:1},{x:0,y:-1}];

function s(e,n){var t=n.position.x-e.position.x,r=n.position.y-e.position.y;return t*t+r*r}

export function executeNezhaWeaponSkill(e,r,l,i,c){var d,p=e.getUnits(),f=p.find((function(e){return e.uid===c}));if(!f)throw new Error("owner unit not found");var y=function(e,t,r){var a=Math.max(0,Math.floor(r));if(a<=0)return[];for(var o,l=[],i=n(t);!(o=i()).done;){var u=o.value;"monster"===u.side&&u.hp>0&&l.push(u)}l.sort((function(n,t){return s(e,n)-s(e,t)})),l.length>a&&(l.length=a);return l}(f,p,null!=(d=r.maxTargets)?d:28);return function(e,r,l,i){var s,c,d=function(e){var r=e.getMap();if(!r)return[];var a=function(e,n){if(!function(e){if(e.length<2)return!1;for(var n=1;n<e.length;n+=1){var t=e[n-1],r=e[n];if(1!==Math.abs(r.x-t.x)+Math.abs(r.y-t.y))return!1}return!0}(n))return[];var t=n[0],r=n[n.length-1];if(o.sameCell(t,e.playerCoreCell))return n.map((function(e){return{x:e.x,y:e.y}}));if(o.sameCell(r,e.playerCoreCell))return[].concat(n).reverse().map((function(e){return{x:e.x,y:e.y}}));return[]}(r,e.getMonsterRouteGridPath());if(a.length>=2)return a;return function(e,r,a){var l,i=new Set((null!=(l=e.guaranteedRoute)?l:[]).map((function(e){return o.key(e)})));i.add(o.key(r)),i.add(o.key(a));var s=[t({},r)],c=new Map;c.set(o.key(r),null);for(;s.length>0;){var d=s.shift();if(o.sameCell(d,a))break;for(var p,f=n(u);!(p=f()).done;){var y=p.value,h={x:d.x+y.x,y:d.y+y.y},v=o.key(h);o.isInside(e,h)&&i.has(v)&&!c.has(v)&&(c.set(v,o.key(d)),s.push(h))}}var g=o.key(a);if(!c.has(g))return[];var m=[],k=g;for(;k;){var x;m.push(o.parseKey(k)),k=null!=(x=c.get(k))?x:null}return m.reverse()}(r,r.playerCoreCell,function(e){if(0===e.enemySpawnCells.length)return e.playerCoreCell;if(1===e.enemySpawnCells.length)return e.enemySpawnCells[0];for(var t,r=e.playerCoreCell.x,a=e.playerCoreCell.y,o=e.enemySpawnCells[0],l=Number.POSITIVE_INFINITY,i=n(e.enemySpawnCells);!(t=i()).done;){var u=t.value,s=u.x-r,c=u.y-a,d=s*s+c*c;d<l&&(l=d,o=u)}return o}(r))}(e);if(0===d.length)return;for(var p=new Set(d.map((function(e){return o.key(e)}))),f=a(r),y=null!=(s=r.dotTicks)?s:4,h=null!=(c=r.dotTickSeconds)?c:1,v=1;v<=y;v+=1)e.scheduleTimer((function(){for(var t,a,u=e.getUnits(),s=null!=(t=u.find((function(e){return e.uid===i.uid})))?t:i,c=n(u);!(a=c()).done;){var d,y,h=a.value;if(!("monster"!==h.side||h.hp<=0)&&p.has(o.key(h.cell))){var v=Math.min(h.hp,e.calculateHeroSkillDamage(l,s,null!=(d=r.dotBaseDamage)?d:0,null!=(y=r.dotAttackMultiplier)?y:0));v<=0||e.getCombatSystem().applyDirectDamage(s,h,v,f,!0)}}}),v*h)}(e,r,i,f),l.remainingCooldown=r.cooldownSeconds,{skillId:r.skillId,presentationId:r.presentationId,ownerUid:f.uid,ownerUnitId:r.ownerHeroUnitId,groupId:i,projectiles:[{targetUid:null,startX:f.position.x,startY:f.position.y,endX:f.position.x,endY:f.position.y}],targetUnits:y.map((function(e){return{uid:e.uid,x:e.position.x,y:e.position.y,cellX:e.cell.x,cellY:e.cell.y}}))}}

export const NEZHA_WEAPON_SKILL_CONFIG = {skillId:"eq_skill_weapon_nezha_fire_wheel_path",displayName:"风火巡天",presentationId:"nezhaFireWheelPath",ownerHeroUnitId:l,triggerWeaponId:i,cooldownSeconds:16,initialDelaySeconds:10.8,directionCount:1,range:999,hitWidth:2,baseDamage:0,attackMultiplier:0,dotBaseDamage:32,dotAttackMultiplier:.7,dotTicks:4,dotTickSeconds:1,maxTargets:28};

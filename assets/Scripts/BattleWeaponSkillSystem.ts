// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleWeaponSkillSystem.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { BattleEvents } from './BattleEvents';
import { doesHeroWeaponMatchExclusive, getHeroWeaponSkillDamageMultiplier, getHeroWeaponDotDamageMultiplier, getHeroWeaponCooldownMultiplier } from './HeroWeaponStats';
import { getBattleWeaponDefinition } from './BattleWeaponCatalog';
import { getWeaponSkillEntriesByHero } from './HeroWeaponSkillRegistry';

const t = createForOfIteratorHelperLoose;
const i = extendsHelper;
const n = cclegacy;
const r = BattleEvents;
const a = doesHeroWeaponMatchExclusive;
const o = getHeroWeaponSkillDamageMultiplier;
const s = getHeroWeaponDotDamageMultiplier;
const l = getHeroWeaponCooldownMultiplier;
const u = getBattleWeaponDefinition;
const c = getWeaponSkillEntriesByHero;

export class BattleWeaponSkillSystem {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        var t=this;
        this.activeSkillStates=new Map,this.equippedWeaponByGroup=new Map,this.timers=[],this.dueTimers=[],this.activeGroupIdsScratch=new Set,this.staleSkillStateKeysScratch=[],this.targetableMonstersScratch=[],this.skillContext=void 0,this.eventName=r.WeaponSkillTriggered,this.currentComposeGroups=[],this.nextTimerId=1,this.deps=e,this.skillContext={
            getUnits:function(){
                return t.deps.getUnits()
            },getUnit:function(e){
                return t.deps.getUnit(e)
            },getMap:function(){
                return t.deps.getMap()
            },getMonsterRouteGridPath:function(){
                return t.deps.getMonsterRouteGridPath()
            },getCombatSystem:function(){
                return t.deps.getCombatSystem()
            },getComposeGroups:function(){
                return t.currentComposeGroups
            },getUnitAttack:function(e){
                return t.deps.getUnitAttack(e)
            },getHeroComposeLevel:function(e){
                return t.deps.getHeroComposeLevel(e)
            },calculateHeroSkillDamage:function(e,i,n,r){
                return t.deps.calculateHeroSkillDamage(e,i,n,r)
            },scheduleTimer:function(e,i){
                return t.scheduleTimer(e,i)
            },emitEvent:function(e,i){
                return t.deps.emitEvent(e,i)
            }
        }
    }
    reset() {
        this.activeSkillStates.clear(),this.equippedWeaponByGroup.clear(),this.clearTimers(),this.dueTimers.length=0,this.activeGroupIdsScratch.clear(),this.staleSkillStateKeysScratch.length=0,this.targetableMonstersScratch.length=0,this.currentComposeGroups=[],this.nextTimerId=1
    }
    clearTimers() {
        this.timers.length=0
    }
    setEquippedWeapon(e,t) {
        e&&(t?this.equippedWeaponByGroup.set(e,t):this.equippedWeaponByGroup.delete(e))
    }
    getEquippedWeapon(e) {
        var t;
        return null!=(t=this.equippedWeaponByGroup.get(e))?t:null
    }
    getActiveTimerCount() {
        return this.timers.length
    }
    update(e) {
        this.updateTimers(e);
        var i=this.deps.getComposeGroups();
        this.currentComposeGroups=i,this.refreshActiveGroupStates(i);
        for(var n,r=this.collectTargetableMonsters(),a=0,o=t(this.activeSkillStates.values()); !(n=o()).done;
        ){
            var s,l,u,c=n.value;
            if(c.remainingCooldown>0)c.remainingCooldown-=e;
            else{
                var p=this.deps.getUnit(c.ownerUid);
                if(p&&"player"===p.side&&!(this.deps.isPlayerUnitDisabled(p)||null!=(s=(l=this.deps).isUnitSilenced)&&s.call(l,p)))if(this.hasCombatTargetInRange(p,r,c.skillConfig)){
                    c.combatEngagedSeconds+=e;
                    var d=Math.max(0,null!=(u=c.skillConfig.combatPrimerSeconds)?u:2.2);
                    if(!(c.combatEngagedSeconds<d)){
                        var g=this.getEquippedWeaponForGroup(c.groupId);
                        if(this.canTriggerHeroSkill(g,c.skillConfig))if(a>=4)c.remainingCooldown=Math.max(c.remainingCooldown,.12);
                        else{
                            var h=this.getEffectiveSkillConfig(c.skillConfig,g),m=c.execute(this.skillContext,h,c,c.groupId,p.uid);
                            a+=1,!1!==h.resetCombatPrimerOnTrigger&&(c.combatEngagedSeconds=0),this.emitSkillProjectiles(m)
                        }
                    }
                }else c.combatEngagedSeconds=0
            }
        }
    }
    getEquippedWeaponForGroup(e) {
        var t;
        return null!=(t=this.equippedWeaponByGroup.get(e))?t:null
    }
    refreshActiveGroupStates(e) {
        var i=this.activeGroupIdsScratch;
        i.clear();
        for(var n,r=t(e); !(n=r()).done;
        ){
            var a,o=n.value,s=c(o.recipe.heroUnitId);
            if(0!==s.length){
                var l=null!=(a=o.unitUids[0])?a:-1;
                i.add(o.groupId);
                for(var u,p=t(s); !(u=p()).done;
                ){
                    var d=u.value,g=this.getStateKey(o.groupId,d.config.skillId),h=this.activeSkillStates.get(g);
                    h?(h.ownerUid!==l&&(h.combatEngagedSeconds=0),h.ownerUid=l):this.activeSkillStates.set(g,{
                        skillId:d.config.skillId,skillConfig:d.config,execute:d.execute,groupId:o.groupId,ownerUid:l,remainingCooldown:d.config.initialDelaySeconds,combatEngagedSeconds:0
                    })
                }
            }
        }var m=this.staleSkillStateKeysScratch;
        m.length=0;
        for(var f,v=t(this.activeSkillStates.keys()); !(f=v()).done;
        ){
            var S=f.value,k=this.getGroupIdFromStateKey(S);
            i.has(k)||m.push(S)
        }for(var y=0; y<m.length;
        y+=1)this.activeSkillStates.delete(m[y]);
        m.length=0
    }
    emitSkillProjectiles(e) {
        var t,n=this.activeSkillStates.get(this.getStateKey(e.groupId,e.skillId)),r=this.getEquippedWeaponForGroup(e.groupId);
        this.deps.emitEvent(this.eventName,i({

        },e,{
            equippedWeaponId:r,skillDisplayName:null!=(t=null==n?void 0:n.skillConfig.displayName)?t:e.skillDisplayName
        }))
    }
    collectTargetableMonsters() {
        var e=this.targetableMonstersScratch;
        e.length=0;
        for(var i,n=t(this.deps.getUnits()); !(i=n()).done;
        ){
            var r=i.value;
            "monster"!==r.side||r.hp<=0||this.isMonsterJumping(r)||e.push(r)
        }return e
    }
    hasCombatTargetInRange(e,i,n) {
        for(var r,a=Math.max(.1,n.useSkillRangeForCombatCheck?n.range:this.deps.getUnitRange(e)),o=a*a,s=t(i); !(r=s()).done;
        ){
            var l=r.value;
            if(this.canOwnerTargetUnit(e,l)){
                var u=e.position.x-l.position.x,c=e.position.y-l.position.y;
                if(u*u+c*c<=o)return!0
            }
        }return!1
    }
    canOwnerTargetUnit(e,t) {
        var i,n,r,a=null!=(i=e.targetType)?i:"ground";
        if("all"===a)return!0;
        var o=(null==(n=t.tags)?void 0:n.includes("air"))||(null==(r=t.tags)?void 0:r.includes("flying"));
        return"air"===a?!!o:!o
    }
    isMonsterJumping(e) {
        var t,i;
        return(null!=(t=e.spawnJumpTimer)?t:0)>0||(null!=(i=e.jumpMoveTimer)?i:0)>0
    }
    scheduleTimer(e,t) {
        var i={
            id:this.nextTimerId,remainingSeconds:Math.max(0,t),callback:e,cancelled:!1
        };
        return this.nextTimerId+=1,this.timers.push(i),{
            cancel:function(){
                i.cancelled=!0
            }
        }
    }
    updateTimers(e) {
        if(0!==this.timers.length){
            var i=this.dueTimers;
            i.length=0;
            for(var n=this.timers,r=n.length,a=0,o=0; o<r;
            o+=1){
                var s=n[o];
                s.cancelled||(s.remainingSeconds-=e,s.remainingSeconds>0?(n[a]=s,a+=1):i.push(s))
            }n.length=a,i.length>1&&i.sort((function(e,t){
                return e.id-t.id
            }));
            for(var l,u=0,c=t(i); !(l=c()).done;
            ){
                var p=l.value;
                p.cancelled||(u>=18?(p.remainingSeconds=.03333333333333333,n.push(p)):(u+=1,p.callback()))
            }
        }
    }
    getStateKey(e,t) {
        return e+"::"+t
    }
    getGroupIdFromStateKey(e) {
        var t=e.indexOf("::");
        return t<0?e:e.slice(0,t)
    }
    canTriggerHeroSkill(e,t) {
        if(!e)return!0;
        if(a(e,t.triggerWeaponId))return!0;
        var i=u(e);
        return!(null!=i&&i.exclusiveHeroId)||i.exclusiveHeroId===t.ownerHeroUnitId
    }
    getEffectiveSkillConfig(e,t) {
        var n=o(t,e.triggerWeaponId),r=n*s(t),a=l(t);
        return 1===n&&1===r&&1===a?e:i({

        },e,{
            cooldownSeconds:Number((e.cooldownSeconds*a).toFixed(3)),baseDamage:this.scaleDamage(e.baseDamage,n),attackMultiplier:this.scaleMultiplier(e.attackMultiplier,n),secondaryBaseDamage:this.scaleOptionalDamage(e.secondaryBaseDamage,n),secondaryAttackMultiplier:this.scaleOptionalMultiplier(e.secondaryAttackMultiplier,n),dotBaseDamage:this.scaleOptionalDamage(e.dotBaseDamage,r),dotAttackMultiplier:this.scaleOptionalMultiplier(e.dotAttackMultiplier,r)
        })
    }
    scaleDamage(e,t) {
        return Math.max(1,Math.round(e*t))
    }
    scaleOptionalDamage(e,t) {
        return void 0===e?void 0:this.scaleDamage(e,t)
    }
    scaleMultiplier(e,t) {
        return Number((e*t).toFixed(3))
    }
    scaleOptionalMultiplier(e,t) {
        return void 0===e?void 0:this.scaleMultiplier(e,t)
    }
}

const e = BattleWeaponSkillSystem;

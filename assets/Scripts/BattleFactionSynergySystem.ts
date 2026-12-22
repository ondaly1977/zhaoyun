// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleFactionSynergySystem.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { BattleEvents } from './BattleEvents';

const n = createForOfIteratorHelperLoose;
const t = cclegacy;
const i = BattleEvents;

var a = [{synergyId:"dijie_route_suppression",displayName:"地界镇道",faction:"di",effectType:"routeSlowKnockback",requiredHeroIds:["hero_wukong","hero_di_bajie","hero_di_shaseng","hero_di_weizheng"],durationSeconds:10,cooldownSeconds:35,speedMultiplier:.82,knockbackIntervalSeconds:5,knockbackDistanceCells:.1,presentationId:"dijieRouteSuppression"},{synergyId:"tianjie_hand_attack_blessing",displayName:"天界祝攻",faction:"tian",effectType:"playerAttackBuff",requiredHeroIds:["hero_di_lijing","hero_tian_change","hero_tian_nezha","hero_tian_yangjian"],durationSeconds:10,cooldownSeconds:30,attackBuffMultiplier:1.3,presentationId:"tianjieHandAttackBuff"},{synergyId:"youming_huangquan_ghost_road",displayName:"黄泉鬼道",faction:"youming",effectType:"damage",requiredHeroIds:["hero_youming_yanwang","hero_youming_mengpo","hero_youming_niutou","hero_youming_mamian"],durationSeconds:15,cooldownSeconds:32,tickSeconds:1,baseDamage:55,attackMultiplier:1.2,targetMode:"all",presentationId:"huangquanGhostRoad"}];

function o(e){return Number.isInteger(e)?""+e:e.toFixed(1)}

export function getFactionSynergyTipSummary(e){var n=a.find((function(n){return n.faction===e}));if(!n)return"集齐羁绊：效果待配置。";if("playerAttackBuff"===n.effectType){var t;return"集齐羁绊：己方单位攻击力 +"+Math.max(0,Math.round(100*((null!=(t=n.attackBuffMultiplier)?t:1)-1)))+"%，持续 "+o(n.durationSeconds)+" 秒。"}if("routeSlowKnockback"===n.effectType){var i,r,s=Math.max(0,Math.round(100*(1-(null!=(i=n.speedMultiplier)?i:1)))),c=o(null!=(r=n.knockbackIntervalSeconds)?r:3);return"集齐羁绊：路线妖怪减速 "+s+"%，每 "+c+" 秒击退一次，持续 "+o(n.durationSeconds)+" 秒。"}if("damage"===n.effectType){var d;return"集齐羁绊：每 "+o(null!=(d=n.tickSeconds)?d:1)+" 秒对全场妖怪造成黄泉伤害，持续 "+o(n.durationSeconds)+" 秒。"}return"集齐羁绊：效果待配置。"}

export class BattleFactionSynergySystem {
    [key: string]: any;
    static [key: string]: any;
    constructor(e,n) {
        this.activeRemainingSeconds=0,this.tickRemainingSeconds=0,this.activeOwnerUid=null,this.activeDefinition=null,this.cooldownRemainingBySynergyId=new Map,this.targetScratch=[],this.ownerUidByHeroIdScratch=new Map,this.deps=e,this.events=n
    }
    reset() {
        this.activeRemainingSeconds=0,this.tickRemainingSeconds=0,this.activeOwnerUid=null,this.activeDefinition=null,this.cooldownRemainingBySynergyId.clear(),this.targetScratch.length=0,this.ownerUidByHeroIdScratch.clear()
    }
    update(e) {
        if(this.updateCooldowns(e),this.activeRemainingSeconds>0&&this.activeDefinition)this.updateActive(e);
        else{
            this.activeOwnerUid=null,this.activeDefinition=null;
            var n=this.findReadySynergy();
            n&&this.triggerSynergy(n.definition,n.ownerUid)
        }
    }
    updateCooldowns(e) {
        for(var t,i=n(this.cooldownRemainingBySynergyId.entries()); !(t=i()).done;
        ){
            var a=t.value,o=a[0],r=a[1],s=Math.max(0,r-e);
            s<=0?this.cooldownRemainingBySynergyId.delete(o):this.cooldownRemainingBySynergyId.set(o,s)
        }
    }
    triggerSynergy(e,n) {
        var t,a,o;
        (this.activeRemainingSeconds=e.durationSeconds,this.tickRemainingSeconds="routeSlowKnockback"===e.effectType?Math.max(.01,null!=(t=e.knockbackIntervalSeconds)?t:3):0,this.activeOwnerUid=n,this.activeDefinition=e,this.cooldownRemainingBySynergyId.set(e.synergyId,e.cooldownSeconds),"playerAttackBuff"===e.effectType)&&this.deps.applyPlayerAttackBuff(Math.max(0,null!=(a=e.attackBuffMultiplier)?a:1),e.durationSeconds);
        "routeSlowKnockback"===e.effectType&&this.deps.applyRouteSlowZone(Math.max(.15,null!=(o=e.speedMultiplier)?o:.7),e.durationSeconds);
        this.events.emit(i.FactionSynergyTriggered,{
            synergyId:e.synergyId,faction:e.faction,presentationId:e.presentationId,durationSeconds:e.durationSeconds,targetCells:"playerAttackBuff"===e.effectType?this.getComposedHeroCells():void 0
        })
    }
    updateActive(e) {
        var n,t;
        if(this.activeRemainingSeconds=Math.max(0,this.activeRemainingSeconds-e),"playerAttackBuff"!==(null==(n=this.activeDefinition)?void 0:n.effectType))if("routeSlowKnockback"!==(null==(t=this.activeDefinition)?void 0:t.effectType))for(this.tickRemainingSeconds-=e; this.tickRemainingSeconds<=0&&this.activeRemainingSeconds>0&&this.activeDefinition;
        ){
            var i;
            this.applySynergyTick(this.activeDefinition),this.tickRemainingSeconds+=Math.max(.01,null!=(i=this.activeDefinition.tickSeconds)?i:1)
        }else this.updateRouteKnockback(this.activeDefinition,e)
    }
    updateRouteKnockback(e,n) {
        var t;
        this.tickRemainingSeconds-=n;
        for(var i=Math.max(.01,null!=(t=e.knockbackIntervalSeconds)?t:3); this.tickRemainingSeconds<=0&&this.activeRemainingSeconds>0;
        ){
            var a;
            this.deps.knockbackMonstersOnRoute(Math.max(0,null!=(a=e.knockbackDistanceCells)?a:0))>0&&this.deps.awardHeroComposeExpByHeroIds(e.requiredHeroIds,1),this.tickRemainingSeconds+=i
        }
    }
    applySynergyTick(e) {
        var t,i,a=this.getActiveOwner(e);
        if(a){
            for(var o,r=this.deps.getCombatSystem(),s=Math.max(1,Math.floor((null!=(t=e.baseDamage)?t:0)+this.deps.getUnitAttack(a)*(null!=(i=e.attackMultiplier)?i:1))),c=this.getTargets(a,e),d={
                key:"synergy:"+e.synergyId,label:e.displayName,category:"synergy"
            },u=0,l=n(c); !(o=l()).done;
            ){
                var h=o.value;
                "monster"!==h.side||h.hp<=0||(u+=1,r.applyDirectDamage(a,h,Math.min(h.hp,s),d,!0),e.stunSeconds&&r.applyStunToMonster(a,h,e.stunSeconds,d))
            }u>0&&this.deps.awardHeroComposeExpByHeroIds(e.requiredHeroIds,1)
        }
    }
    getTargets(e,t) {
        var i,a=this,o=this.targetScratch;
        o.length=0;
        for(var r,s=n(this.deps.getUnits()); !(r=s()).done;
        ){
            var c=r.value;
            "monster"===c.side&&c.hp>0&&o.push(c)
        }if("all"===t.targetMode)return o;
        o.sort((function(n,t){
            return a.getDistanceSq(e,n)-a.getDistanceSq(e,t)
        }));
        var d=null!=(i=t.maxTargets)?i:o.length;
        return o.length>d&&(o.length=d),o
    }
    getDistanceSq(e,n) {
        var t=n.position.x-e.position.x,i=n.position.y-e.position.y;
        return t*t+i*i
    }
    getActiveOwner(e) {
        var n,t=this,i=this.deps.getUnits();
        if(null!==this.activeOwnerUid){
            var a=i.find((function(e){
                return e.uid===t.activeOwnerUid&&"player"===e.side
            }));
            if(a)return a
        }var o=this.getSynergyOwnerUid(e);
        return this.activeOwnerUid=o,null===o?null:null!=(n=i.find((function(e){
            return e.uid===o
        })))?n:null
    }
    findReadySynergy() {
        for(var e=0,n=a; e<n.length;
        e++){
            var t,i=n[e];
            if(!((null!=(t=this.cooldownRemainingBySynergyId.get(i.synergyId))?t:0)>0)){
                var o=this.getSynergyOwnerUid(i);
                if(null!==o)return{
                    definition:i,ownerUid:o
                }
            }
        }return null
    }
    getSynergyOwnerUid(e) {
        var t,i=this.deps.getComposeGroups(),a=this.ownerUidByHeroIdScratch;
        a.clear();
        for(var o,r=n(i); !(o=r()).done;
        ){
            var s=o.value;
            e.requiredHeroIds.includes(s.recipe.heroUnitId)&&0!==s.unitUids.length&&a.set(s.recipe.heroUnitId,s.unitUids[0])
        }for(var c,d=n(e.requiredHeroIds); !(c=d()).done;
        ){
            var u=c.value;
            if(!a.has(u))return null
        }return null!=(t=a.get(e.requiredHeroIds[0]))?t:null
    }
    getComposedHeroCells() {
        for(var e,t=[],i=new Set,a=n(this.deps.getComposeGroups()); !(e=a()).done;
        )for(var o,r=e.value,s=n(r.cells); !(o=s()).done;
        ){
            var c=o.value,d=c.x+","+c.y;
            i.has(d)||(i.add(d),t.push({
                x:c.x,y:c.y
            }))
        }return t
    }
}

const e = BattleFactionSynergySystem;

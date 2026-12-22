// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHitScheduler.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';

const e = createForOfIteratorHelperLoose;
const i = extendsHelper;
const s = cclegacy;

var a = 1/30;

export class BattleHitScheduler {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        this.hits=[],this.areaHits=[],this.dueHits=[],this.dueAreaHits=[],this.nextHitId=1,this.deps=t
    }
    clear() {
        this.hits.length=0,this.areaHits.length=0,this.dueHits.length=0,this.dueAreaHits.length=0,this.nextHitId=1
    }
    scheduleWeaponSkillHits(t,s) {
        if(s&&0!==s.length)for(var a,n=e(s); !(a=n()).done;
        ){
            var r=a.value;
            this.schedule(i({

            },r,{
                attackerUid:t
            }))
        }
    }
    scheduleAreaHit(t,e) {
        this.scheduleArea(i({

        },e,{
            attackerUid:t
        }))
    }
    getPendingHitCount() {
        return this.hits.length+this.areaHits.length
    }
    update(t) {
        0===this.hits.length&&0===this.areaHits.length||(this.collectDueAreaHits(t),this.collectDueTargetHits(t),this.sortDueHits(),this.applyDueHitsInOrder())
    }
    collectDueTargetHits(t) {
        this.dueHits.length=0;
        for(var e=0,i=0; i<this.hits.length;
        i+=1){
            var s=this.hits[i];
            s.remainingSeconds-=t,s.remainingSeconds>0?(this.hits[e]=s,e+=1):this.dueHits.push(s)
        }this.hits.length=e
    }
    applyDueHitsInOrder() {
        for(var t=0,e=0,i=0; t<this.dueHits.length||e<this.dueAreaHits.length;
        ){
            var s=this.dueHits[t],a=this.dueAreaHits[e];
            if(s&&(!a||s.id<=a.id)){
                if(i+1>24){
                    this.deferRemainingDueHits(t,e);
                    break
                }i+=1,this.applyHit(s),t+=1
            }else if(a){
                if(i+8>24){
                    this.deferRemainingDueHits(t,e);
                    break
                }i+=8,this.applyAreaHit(a),e+=1
            }
        }this.dueHits.length=0,this.dueAreaHits.length=0
    }
    sortDueHits() {
        this.dueHits.length>1&&this.dueHits.sort(t.compareScheduledHitIds),this.dueAreaHits.length>1&&this.dueAreaHits.sort(t.compareScheduledHitIds)
    }
    static compareScheduledHitIds(t,e) {
        return t.id-e.id
    }
    deferRemainingDueHits(t,e) {
        for(var i=t; i<this.dueHits.length;
        i+=1){
            var s=this.dueHits[i];
            s.remainingSeconds=a,this.hits.push(s)
        }for(var n=e; n<this.dueAreaHits.length;
        n+=1){
            var r=this.dueAreaHits[n];
            r.remainingSeconds=a,this.areaHits.push(r)
        }
    }
    collectDueAreaHits(t) {
        this.dueAreaHits.length=0;
        for(var e=0,i=0; i<this.areaHits.length;
        i+=1){
            var s=this.areaHits[i];
            s.remainingSeconds-=t,s.remainingSeconds>0?(this.areaHits[e]=s,e+=1):this.dueAreaHits.push(s)
        }this.areaHits.length=e
    }
    schedule(t) {
        var e=Math.max(0,Math.floor(t.damage));
        e<=0||(this.hits.push(i({

        },t,{
            damage:e,delaySeconds:Math.max(0,t.delaySeconds),remainingSeconds:Math.max(0,t.delaySeconds),id:this.nextHitId
        })),this.nextHitId+=1)
    }
    scheduleArea(t) {
        t.halfWidthCells<=0||t.damageMultiplier<=0||(this.areaHits.push(i({

        },t,{
            delaySeconds:Math.max(0,t.delaySeconds),remainingSeconds:Math.max(0,t.delaySeconds),id:this.nextHitId
        })),this.nextHitId+=1)
    }
    applyHit(t) {
        var e,i=this.deps.getUnit(t.attackerUid);
        if(i&&!(i.hp<=0)){
            var s,a,n=this.resolveTarget(t);
            if(n)if(this.deps.getCombatSystem().applyDirectDamage(i,n,t.damage,t.statisticsSource,!0===t.canCrit),(null!=(e=t.controlSeconds)?e:0)>0&&n.hp>0)this.deps.getCombatSystem().applyStunToMonster(i,n,null!=(s=t.controlSeconds)?s:0,t.statisticsSource,null!=(a=t.stunEffect)?a:"dizzy")
        }
    }
    applyAreaHit(t) {
        var e=this.deps.getUnit(t.attackerUid);
        !e||e.hp<=0||this.deps.getCombatSystem().applySquareAreaDamage(e,t.centerX,t.centerY,t.halfWidthCells,t.damageMultiplier,t.statisticsSource)
    }
    resolveTarget(t) {
        var i,s=Math.max(0,null!=(i=t.retargetRadius)?i:.8),a=null===t.targetUid?void 0:this.deps.getUnit(t.targetUid);
        if(this.isValidImpactTarget(a,t,s))return a;
        if("nearestAtImpact"!==t.retargetMode||s<=0)return null;
        for(var n,r=null,h=s*s,d=e(this.deps.getUnits()); !(n=d()).done;
        ){
            var u=n.value;
            if(this.isAliveMonster(u)){
                var l=this.getImpactDistanceSq(u,t);
                l>h||(r=u,h=l)
            }
        }return r
    }
    isValidImpactTarget(t,e,i) {
        return!!this.isAliveMonster(t)&&(i<=0||this.getImpactDistanceSq(t,e)<=i*i)
    }
    isAliveMonster(t) {
        return!!t&&"monster"===t.side&&t.hp>0
    }
    getImpactDistanceSq(t,e) {
        var i=t.position.x-e.impactX,s=t.position.y-e.impactY;
        return i*i+s*s
    }
}

const t = BattleHitScheduler;

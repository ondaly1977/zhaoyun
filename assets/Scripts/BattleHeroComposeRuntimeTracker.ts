// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHeroComposeRuntimeTracker.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { BattleHeroComposeSystem } from './BattleHeroComposeSystem';
import { BattleHeroComposeExpTracker } from './BattleHeroComposeExpTracker';

const e = createForOfIteratorHelperLoose;
const r = cclegacy;
const i = BattleHeroComposeSystem;
const n = BattleHeroComposeExpTracker;

export class BattleHeroComposeRuntimeTracker {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        var e=this;
        this.attackerUids=new Set,this.groupByUid=new Map,this.heroUnitIdByUid=new Map,this.exp=void 0,this.damageContributionByMonsterUid=new Map,this.currentGroups=[],this.dirty=!0,this.deps=t,this.exp=new n((function(){
            return e.deps.getMaxLevel()
        }))
    }
    clear() {
        this.attackerUids.clear(),this.groupByUid.clear(),this.heroUnitIdByUid.clear(),this.currentGroups=[],this.exp.clear(),this.damageContributionByMonsterUid.clear(),this.markDirty()
    }
    markDirty() {
        this.dirty=!0
    }
    getExp(t) {
        return this.exp.get(t)
    }
    isAttacker(t) {
        return"player"===t.side&&"hero_char"===t.unitClass&&(this.refreshIfNeeded(),this.attackerUids.has(t.uid))
    }
    getGroupIdByUnit(t) {
        var e;
        return this.refreshIfNeeded(),null!=(e=this.groupByUid.get(t))?e:null
    }
    getHeroUnitIdByUnit(t) {
        var e;
        return this.refreshIfNeeded(),null!=(e=this.heroUnitIdByUid.get(t))?e:null
    }
    getGroups() {
        return this.refreshIfNeeded(),this.currentGroups
    }
    syncStatistics() {
        var t=this;
        this.deps.recordGroups(this.getGroups(),(function(e){
            return t.exp.get(e)
        }))
    }
    recordDamage(t,e,r) {
        var i;
        if(!(r<=0||"monster"!==e.side)&&"player"===t.side&&"hero_char"===t.unitClass&&this.isAttacker(t)){
            var n=this.getGroupIdByUnit(t.uid);
            if(n){
                var s=this.damageContributionByMonsterUid.get(e.uid);
                s||(s=new Map,this.damageContributionByMonsterUid.set(e.uid,s)),s.set(n,(null!=(i=s.get(n))?i:0)+r)
            }
        }
    }
    awardKillExp(t,e) {
        var r=!1,i="player"===t.side&&"hero_char"===t.unitClass&&this.isAttacker(t)?this.getGroupIdByUnit(t.uid):null;
        return i&&(r=this.exp.awardKillExp(i,e)||r),r=this.awardAssistExp(e,i)||r,this.deleteMonsterContribution(e.uid),r
    }
    awardFlatExpByHeroIds(t,r) {
        var i=Math.max(0,Math.floor(r));
        if(i<=0||0===t.length)return!1;
        for(var n,s=!1,a=e(this.getGroups()); !(n=a()).done;
        ){
            var o=n.value;
            t.includes(o.recipe.heroUnitId)&&(s=this.exp.awardFlatExp(o.groupId,i)||s)
        }return s
    }
    awardFlatExpByGroupId(t,e) {
        var r=Math.max(0,Math.floor(e));
        return!(!t||r<=0)&&this.exp.awardFlatExp(t,r)
    }
    deleteMonsterContribution(t) {
        this.damageContributionByMonsterUid.delete(t)
    }
    refreshIfNeeded() {
        var t=this;
        if(this.dirty){
            this.attackerUids.clear(),this.groupByUid.clear(),this.heroUnitIdByUid.clear();
            var r=this.deps.getUnits(),n=i.compose(r,this.deps.getHeroRecipes());
            this.currentGroups=n,this.deps.recordGroups(n,(function(e){
                return t.exp.get(e)
            }));
            for(var s,a=new Set,o=e(n); !(s=o()).done;
            ){
                var u=s.value,d=u.unitUids[0];
                a.add(u.groupId),d>0&&this.attackerUids.add(d);
                for(var h,p=e(u.unitUids); !(h=p()).done;
                ){
                    var c=h.value;
                    this.groupByUid.set(c,u.groupId),this.heroUnitIdByUid.set(c,u.recipe.heroUnitId)
                }
            }for(var l,f=new Set(r.filter((function(t){
                return"player"===t.side
            })).map((function(t){
                return t.uid
            }))),g=e(this.deps.getReservedPlayerUnitUids()); !(l=g()).done;
            ){
                var v=l.value;
                Number.isInteger(v)&&v>0&&f.add(v)
            }this.exp.retainGroups(a,(function(e){
                return t.hasLiveUnitsForGroupId(e,f)
            })),this.dirty=!1
        }
    }
    hasLiveUnitsForGroupId(t,e) {
        var r=":uids:",i=t.indexOf(r);
        if(i<0)return!1;
        var n=t.slice(i+r.length);
        if(!n)return!1;
        var s=n.split("|").map((function(t){
            return Number(t)
        })).filter((function(t){
            return Number.isInteger(t)&&t>0
        }));
        return s.length>0&&s.every((function(t){
            return e.has(t)
        }))
    }
    awardAssistExp(t,r) {
        var i=this.damageContributionByMonsterUid.get(t.uid);
        if(!i||0===i.size)return!1;
        var n=this.getAssistExp(t);
        if(n<=0)return!1;
        for(var s,a=!1,o=Math.max(1,Math.floor(.08*t.maxHp)),u=e(i.entries()); !(s=u()).done;
        ){
            var d=s.value,h=d[0],p=d[1];
            h===r||p<o||(a=this.exp.awardFlatExp(h,n)||a)
        }return a
    }
    getAssistExp(t) {
        return"妖"===t.monsterLabel||"鬼"===t.monsterLabel?2:1
    }
}

const t = BattleHeroComposeRuntimeTracker;

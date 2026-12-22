// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleRouteGhostWaveSystem.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { BattleGridRules } from './BattleGridRules';
import { getBattleRouteIdentity } from './BattleRouteIdentity';

const e = createForOfIteratorHelperLoose;
const n = extendsHelper;
const a = cclegacy;
const r = BattleGridRules;
const s = getBattleRouteIdentity;

var i = "monster_route_ghost";
var o = "鬼";

export const ROUTE_GHOST_MONSTER_ID = "monster_route_ghost";

export const ROUTE_GHOST_LABEL = "鬼";

export class BattleRouteGhostWaveSystem {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        this.spawnedWaveKeys=new Set,this.deps=t
    }
    reset() {
        this.spawnedWaveKeys.clear()
    }
    onWaveStarted(t,n,a) {
        if(!(this.deps.getTrialOrder()<2)){
            var r=this.getGhostCount(t,n);
            if(!(r<=0)){
                var s=t+"/"+n;
                if(!this.spawnedWaveKeys.has(s)){
                    this.spawnedWaveKeys.add(s);
                    var l=this.pickRouteGhostSpawns(r);
                    if(0!==l.length)for(var u,h={
                        time:this.deps.getElapsedSeconds(),monsterId:i,count:l.length,intervalMs:0,spawnGroup:"player_side",stats:{
                            hp:this.getGhostHp(a),coreDamage:1,moveSpeedPercent:45,riceReward:3,label:o
                        },notes:"路线鬼 第 "+t+"/"+n+" 波：鬼 x"+l.length
                    },p=e(l); !(u=p()).done;
                    ){
                        var d=u.value;
                        this.deps.spawnGhost(h,d)
                    }
                }
            }
        }
    }
    getGhostCount(t,e) {
        if(t<2)return 0;
        var n=Math.max(1,Math.round(this.lerp(3,6,this.getTrialProgress()))),a=e<=2?1:this.clamp01((t-2)/Math.max(1,e-2)),r=Math.round(this.lerp(1,n,a));
        return Math.max(1,Math.min(n,r))
    }
    pickRouteGhostSpawns(t) {
        var e=this.getRouteGhostSpawnCandidates();
        return this.shuffle(e),e.slice(0,Math.max(0,Math.floor(t)))
    }
    getRouteGhostSpawnCandidates() {
        for(var t,a=this.deps.getMap(),i=this.deps.getPlayerCoreCell(),o=new Map,l=e(a.enemySpawnCells); !(t=l()).done;
        ){
            var u=t.value,h=this.deps.findRoutePath(u,i),p=s(h);
            if(p)for(var d=0; d<h.length-1;
            d+=1){
                var f=h[d];
                if(!(r.sameCell(f,i)||r.distance(f,i)<4)){
                    var v=h.slice(d).map((function(t){
                        return n({

                        },t)
                    }));
                    if(!(v.length<2)){
                        var c=r.key(f),m=o.get(c);
                        (!m||v.length<m.path.length)&&o.set(c,{
                            cell:n({

                            },f),path:v,routeIdentity:p
                        })
                    }
                }
            }
        }return Array.from(o.values())
    }
    getGhostHp(t) {
        var e,n,a=null!=(e=null!=(n=this.getNormalEquivalentMonsterHp(t))?n:t.stats.hp)?e:1;
        return Math.max(1,Math.floor(a*this.getGhostHpMultiplier()))
    }
    getNormalEquivalentMonsterHp(t) {
        var e,n,a,r,s,i=this.getEventStats(t);
        return null!=(e=null!=(n=null!=(a=null!=(r=null!=(s=this.findHpByLabel(i,"怪"))?s:this.findHpByLabel(i,"魈"))?r:this.divideHp(this.findHpByLabel(i,"精"),3))?a:this.divideHp(this.findHpByLabel(i,"妖"),10))?n:this.divideHp(this.findHpByLabel(i,"boss"),15))?e:this.findLowestPositiveHp(i)
    }
    getEventStats(t) {
        for(var a,r=[t.stats],s=e(null!=(i=t.spawnSequence)?i:[]); !(a=s()).done;
        ){
            var i,o=a.value;
            o.stats&&r.push(n({

            },t.stats,o.stats))
        }return r
    }
    findHpByLabel(t,n) {
        for(var a,r=e(t); !(a=r()).done;
        ){
            var s=a.value;
            if(s.label===n&&Number.isFinite(s.hp)&&s.hp>0)return s.hp
        }return null
    }
    findLowestPositiveHp(t) {
        var e,n=t.map((function(t){
            return t.hp
        })).filter((function(t){
            return Number.isFinite(t)&&t>0
        }));
        return n.sort((function(t,e){
            return t-e
        })),null!=(e=n[0])?e:null
    }
    divideHp(t,e) {
        return!t||!Number.isFinite(t)||t<=0?null:t/Math.max(1,e)
    }
    getGhostHpMultiplier() {
        var t=Math.max(2,Math.floor(this.deps.getTrialOrder()));
        return t<=10?1.5:t<=50?this.lerp(1.5,1.75,(t-10)/40):this.lerp(1.75,2,(t-50)/31)
    }
    getTrialProgress() {
        var t=Math.max(2,Math.floor(this.deps.getTrialOrder()));
        return this.clamp01((t-2)/Math.max(1,79))
    }
    lerp(t,e,n) {
        return t+(e-t)*this.clamp01(n)
    }
    clamp01(t) {
        return Number.isFinite(t)?Math.max(0,Math.min(1,t)):0
    }
    shuffle(t) {
        for(var e=t.length-1; e>0;
        e-=1){
            var n=Math.floor(this.deps.random()*(e+1)),a=[t[n],t[e]];
            t[e]=a[0],t[n]=a[1]
        }
    }
}

const t = BattleRouteGhostWaveSystem;

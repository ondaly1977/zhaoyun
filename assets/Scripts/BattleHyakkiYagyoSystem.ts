// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHyakkiYagyoSystem.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { BattleGridRules } from './BattleGridRules';
import { getBattleRouteIdentity } from './BattleRouteIdentity';

const t = createForOfIteratorHelperLoose;
const n = extendsHelper;
const a = cclegacy;
const r = BattleGridRules;
const s = getBattleRouteIdentity;

var i = "monster_hyakki_ghost";
var o = "鬼";
var l = ["hero_wukong","hero_di_bajie","hero_di_lijing","hero_di_shaseng","hero_di_weizheng","hero_tian_change","hero_tian_nezha","hero_tian_yangjian","hero_youming_mamian","hero_youming_mengpo","hero_youming_niutou","hero_youming_yanwang"];

function h(e){var t=Math.max(1,Math.floor(Number(e)||1));return t>=81?9:t<20?0:Math.max(2,Math.floor(t/10))}

export const getHyakkiYagyoWaveTotalForTrial = h;

export const HYAKKI_YAGYO_MONSTER_ID = "monster_hyakki_ghost";

export const HYAKKI_YAGYO_LABEL = "鬼";

export class BattleHyakkiYagyoSystem {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.triggered=!1,this.completed=!1,this.pendingWaves=[],this.deps=e
    }
    reset() {
        this.triggered=!1,this.completed=!1,this.pendingWaves.length=0
    }
    update() {
        if(!this.completed){
            var e=h(this.deps.getTrialOrder());
            if(!(e<=0)){
                var t=this.deps.getElapsedSeconds();
                this.hasCollectedAllRealmHeroes()?(this.triggered||this.activate(t,e),this.spawnDueWaves(t),this.triggered&&0===this.pendingWaves.length&&(this.completed=!0)):this.triggered&&this.deactivate()
            }
        }
    }
    isCleared() {
        return 0===this.pendingWaves.length
    }
    activate(e,t) {
        this.triggered=!0,this.pendingWaves.length=0,this.scheduleOccurrence(t,e)
    }
    deactivate() {
        this.triggered=!1,this.completed=!1,this.pendingWaves.length=0,this.deps.emitCancelled()
    }
    hasCollectedAllRealmHeroes() {
        for(var e=new Set(this.deps.getHeroGroups().map((function(e){
            return e.recipe.heroUnitId
        }))),t=0,n=l; t<n.length;
        t++){
            var a=n[t];
            if(!e.has(a))return!1
        }return!0
    }
    scheduleOccurrence(e,t) {
        for(var n=1; n<=e;
        n+=1){
            var a=t+3.8+15*(n-1);
            this.pendingWaves.push({
                waveNumber:n,waveTotal:e,spawnTimeSeconds:a
            })
        }this.deps.emitWarning({
            waveNumber:1,waveTotal:e,delaySeconds:3.8
        })
    }
    spawnDueWaves(e) {
        for(var t=this.pendingWaves.length-1; t>=0;
        t-=1){
            var n=this.pendingWaves[t];
            e+1e-6<n.spawnTimeSeconds||(this.pendingWaves.splice(t,1),this.spawnWave(n))
        }
    }
    spawnWave(e) {
        var n=this.getGhostSpawns();
        if(0!==n.length){
            this.deps.emitWaveStarted({
                waveIndex:e.waveNumber,waveTotal:e.waveTotal,isFinalWave:e.waveNumber>=e.waveTotal
            });
            for(var a,r={
                time:this.deps.getElapsedSeconds(),monsterId:i,count:n.length,intervalMs:0,spawnGroup:"player_side",stats:{
                    hp:this.getGhostHp(e.waveNumber),coreDamage:1,moveSpeedPercent:45,riceReward:3,label:o
                },notes:"百鬼夜行 第 "+e.waveNumber+"/"+e.waveTotal+" 波：鬼 x"+n.length
            },s=t(n); !(a=s()).done;
            ){
                var l=a.value;
                this.deps.spawnGhost(r,l)
            }
        }
    }
    getGhostSpawns() {
        for(var e,n=this.deps.getMap(),a=this.deps.getPlayerCoreCell(),i=new Map,o=t(n.enemySpawnCells); !(e=o()).done;
        ){
            var l=e.value,h=this.deps.findRoutePath(l,a),u=s(h);
            if(u)for(var d,v=t(this.getRouteSpawnsFromSpawnToCoreDistance(h,a,u)); !(d=v()).done;
            ){
                var p=d.value,g=r.key(p.cell),c=i.get(g);
                (!c||p.path.length<c.path.length)&&i.set(g,p)
            }
        }return Array.from(i.values())
    }
    getRouteSpawnsFromSpawnToCoreDistance(e,t,a) {
        var s;
        if(e.length<2)return[];
        for(var i=null!=(s=this.findNearestRouteIndexOutsideCore(e,t))?s:Math.max(0,e.length-2),o=[],l=0; l<=i;
        l+=1){
            var h=e[l];
            if(!(r.sameCell(h,t)||r.distance(h,t)<4)){
                var u=e.slice(l).map((function(e){
                    return n({

                    },e)
                }));
                u.length<2||o.push({
                    cell:n({

                    },h),path:u,routeIdentity:a
                })
            }
        }return o
    }
    findNearestRouteIndexOutsideCore(e,t) {
        var n,a;
        if(0===e.length)return null;
        for(var s=null,i=0; i<e.length;
        i+=1){
            var o=e[i];
            if(!r.sameCell(o,t)){
                var l=r.distance(o,t);
                l<4||(!s||l<s.distance||l===s.distance&&i>s.routeIndex)&&(s={
                    distance:l,routeIndex:i
                })
            }
        }return null!=(n=null==(a=s)?void 0:a.routeIndex)?n:null
    }
    getGhostHp(e) {
        var t,n,a=null!=(t=null!=(n=this.getNearestLeaderHpReference())?n:this.getCurrentWaveHpReference())?t:1,r=3.2+.18*Math.max(0,e-1);
        return Math.max(1,Math.floor(a*r*.15))
    }
    getNearestLeaderHpReference() {
        var e,n,a=this,r=this.deps.getWaveGroup();
        if(!r||0===r.events.length)return null;
        var s=Math.max(0,this.deps.getCurrentWaveIndex()-1),i=[];
        return r.events.forEach((function(e,n){
            for(var r,o=t(a.getEventStats(e)); !(r=o()).done;
            ){
                var l=r.value;
                "妖"!==l.label||!Number.isFinite(l.hp)||l.hp<=0||i.push({
                    hp:l.hp,distance:Math.abs(n-s)
                })
            }
        })),i.sort((function(e,t){
            return e.distance-t.distance
        })),null!=(e=null==(n=i[0])?void 0:n.hp)?e:null
    }
    getCurrentWaveHpReference() {
        var e=this.deps.getWaveGroup();
        if(!e||0===e.events.length)return null;
        var t=Math.max(0,Math.min(e.events.length-1,this.deps.getCurrentWaveIndex()-1)),n=e.events[t];
        return Number.isFinite(null==n?void 0:n.stats.hp)&&n.stats.hp>0?n.stats.hp:null
    }
    getEventStats(e) {
        for(var n,a=[e.stats],r=t(null!=(s=e.spawnSequence)?s:[]); !(n=r()).done;
        ){
            var s,i=n.value;
            i.stats&&a.push(i.stats)
        }return a
    }
}

const e = BattleHyakkiYagyoSystem;

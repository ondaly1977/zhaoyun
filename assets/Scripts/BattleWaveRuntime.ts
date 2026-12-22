// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleWaveRuntime.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { MONSTER_SPAWN_WARNING_LEAD_SECONDS } from './BattleConstants';

const n = createForOfIteratorHelperLoose;
const t = extendsHelper;
const a = cclegacy;
const s = MONSTER_SPAWN_WARNING_LEAD_SECONDS;

export class BattleWaveRuntime {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.pendingMonsterSpawns=[],this.queuedMonsterSpawns=[],this.battleElapsedSeconds=0,this.nextWaveEventIndex=0,this.currentWaveIndex=0,this.spawnedMonsterCount=0,this.nextPendingMonsterSpawnId=1,this.nextWaveUnlockTime=0,this.nextWaveClearDelaySeconds=null,this.nextWaveClearUnlockTime=null,this.deps=e
    }
    reset() {
        this.pendingMonsterSpawns.length=0,this.queuedMonsterSpawns.length=0,this.battleElapsedSeconds=0,this.nextWaveEventIndex=0,this.currentWaveIndex=0,this.spawnedMonsterCount=0,this.nextPendingMonsterSpawnId=1,this.nextWaveUnlockTime=0,this.nextWaveClearDelaySeconds=null,this.nextWaveClearUnlockTime=null
    }
    update(e) {
        var n=this.deps.getWaveGroup();
        n?(this.battleElapsedSeconds+=e,this.spawnDueQueuedMonsters(),this.maybeAccelerateNextWaveAfterClear(),this.maybeAcceleratePendingSpawnsAfterClear(),this.enqueueDueWaveEvents(n),this.updatePendingMonsterSpawns(n),this.spawnDueQueuedMonsters(),this.maybeAccelerateNextWaveAfterClear(),this.maybeAcceleratePendingSpawnsAfterClear()):this.deps.updateLegacyEnemySpawns(e)
    }
    markMonsterSpawned() {
        this.spawnedMonsterCount+=1
    }
    getCurrentWaveIndex() {
        return this.currentWaveIndex
    }
    getSpawnedMonsterCount() {
        return this.spawnedMonsterCount
    }
    getBattleElapsedSeconds() {
        return this.battleElapsedSeconds
    }
    setBattleElapsedSeconds(e) {
        this.battleElapsedSeconds=e
    }
    enqueueSupplementalMonsterWave(e,n) {
        void 0===n&&(n=this.currentWaveIndex);
        var t=Math.max(0,Math.floor(e.count));
        t<=0||this.pendingMonsterSpawns.push({
            id:this.nextPendingMonsterSpawnId++,event:e,waveIndex:Math.max(0,Math.floor(n)-1),remainingCount:t,spawnedCount:0,nextSpawnTime:this.battleElapsedSeconds,queuedSpawnCount:0
        })
    }
    replacePendingMonsterWave(e) {
        this.pendingMonsterSpawns.length=0,this.queuedMonsterSpawns.length=0,this.enqueueSupplementalMonsterWave(e)
    }
    forceAdvanceToNextWave() {
        var e=this.deps.getWaveGroup(),n=null==e?void 0:e.events[this.nextWaveEventIndex];
        return!(!e||!n)&&(this.pendingMonsterSpawns.length=0,this.queuedMonsterSpawns.length=0,this.nextWaveUnlockTime=this.battleElapsedSeconds,this.nextWaveClearDelaySeconds=null,this.nextWaveClearUnlockTime=null,this.battleElapsedSeconds=Math.max(this.battleElapsedSeconds,n.time),this.enqueueDueWaveEvents(e),this.updatePendingMonsterSpawns(e),!0)
    }
    forceAdvanceToWaveIndex(e) {
        var n=this.deps.getWaveGroup(),t=Math.max(0,Math.floor(e)-1),a=null==n?void 0:n.events[t];
        return!(!n||!a||t<this.nextWaveEventIndex)&&(this.pendingMonsterSpawns.length=0,this.queuedMonsterSpawns.length=0,this.nextWaveEventIndex=t,this.nextWaveUnlockTime=this.battleElapsedSeconds,this.nextWaveClearDelaySeconds=null,this.nextWaveClearUnlockTime=null,this.battleElapsedSeconds=Math.max(this.battleElapsedSeconds,a.time),this.enqueueDueWaveEvents(n),this.updatePendingMonsterSpawns(n),!0)
    }
    areAllWavesCleared(e) {
        var n=this.deps.getWaveGroup();
        return!!n&&n.events.length>0&&this.spawnedMonsterCount>0&&this.nextWaveEventIndex>=n.events.length&&0===this.pendingMonsterSpawns.length&&0===this.queuedMonsterSpawns.length&&!e
    }
    enqueueDueWaveEvents(e) {
        if(!(this.pendingMonsterSpawns.length>0||this.battleElapsedSeconds<this.nextWaveUnlockTime))for(; this.nextWaveEventIndex<e.events.length;
        ){
            var n=e.events[this.nextWaveEventIndex];
            if(0===this.nextWaveEventIndex&&n.time>this.battleElapsedSeconds)break;
            var t=this.nextWaveEventIndex,a=t+1;
            this.currentWaveIndex=a,this.nextWaveClearDelaySeconds=null,this.nextWaveClearUnlockTime=null,this.pendingMonsterSpawns.push({
                id:this.nextPendingMonsterSpawnId++,event:n,waveIndex:t,remainingCount:Math.max(0,n.count),spawnedCount:0,nextSpawnTime:this.battleElapsedSeconds,queuedSpawnCount:0
            }),this.nextWaveEventIndex+=1,this.deps.emitWaveChanged(a,e.events.length,e.id,!0===n.isFinalWave);
            break
        }
    }
    updatePendingMonsterSpawns(e) {
        for(var t=this.pendingMonsterSpawns.length-1; t>=0;
        t--){
            var a=this.pendingMonsterSpawns[t];
            if(a.remainingCount<=0)a.queuedSpawnCount<=0&&(this.deps.markWaveFullySpawned(a.waveIndex+1,a.event),this.scheduleNextWaveUnlock(e,a.waveIndex),this.pendingMonsterSpawns.splice(t,1));
            else if(a.nextSpawnTime<=this.battleElapsedSeconds){
                for(var i,l=Math.max(.05,1*a.event.intervalMs/1e3),o=this.getSpawnEventForIndex(a.event,a.spawnedCount),r=this.getSpawnCellsForGroup(o,a.spawnedCount),d=n(r); !(i=d()).done;
                ){
                    var u=i.value;
                    this.deps.showMonsterSpawnWarning(o,u),this.queuedMonsterSpawns.push({
                        pendingId:a.id,event:o,spawnCell:u,spawnTime:this.battleElapsedSeconds+s
                    })
                }a.queuedSpawnCount+=r.length,a.remainingCount-=1,a.spawnedCount+=1,a.nextSpawnTime+=l,a.remainingCount<=0&&a.queuedSpawnCount<=0&&(this.deps.markWaveFullySpawned(a.waveIndex+1,a.event),this.scheduleNextWaveUnlock(e,a.waveIndex),this.pendingMonsterSpawns.splice(t,1))
            }else a.remainingCount<=0&&a.queuedSpawnCount<=0&&(this.deps.markWaveFullySpawned(a.waveIndex+1,a.event),this.scheduleNextWaveUnlock(e,a.waveIndex),this.pendingMonsterSpawns.splice(t,1))
        }
    }
    spawnDueQueuedMonsters() {
        for(var e=this,n=function(n){
            var a=e.queuedMonsterSpawns[n]; if(a.spawnTime>e.battleElapsedSeconds)return t=n+=1,1;
            e.deps.spawnMonsterWaveEvent(a.event,a.spawnCell);
            var s=e.pendingMonsterSpawns.find((function(e){
                return e.id===a.pendingId
            }));
            s&&(s.queuedSpawnCount=Math.max(0,s.queuedSpawnCount-1)),e.queuedMonsterSpawns.splice(n,1),t=n
        },t=0;
        t<this.queuedMonsterSpawns.length;
        )n(t)
    }
    maybeAcceleratePendingSpawnsAfterClear() {
        if(!(0===this.pendingMonsterSpawns.length||this.queuedMonsterSpawns.length>0||this.deps.hasActivePlayerTargetMonsters()))for(var e,t=n(this.pendingMonsterSpawns); !(e=t()).done;
        ){
            var a=e.value;
            a.remainingCount<=0||a.spawnedCount<=0||(a.nextSpawnTime=Math.min(a.nextSpawnTime,this.battleElapsedSeconds+.25))
        }
    }
    scheduleNextWaveUnlock(e,n) {
        if(!e.events[n+1])return this.nextWaveUnlockTime=this.battleElapsedSeconds,this.nextWaveClearDelaySeconds=null,void(this.nextWaveClearUnlockTime=null);
        var t=this.getNextWaveMaxDelaySeconds(e,n),a=this.getNextWaveClearDelaySeconds(e,n,t);
        this.nextWaveUnlockTime=this.battleElapsedSeconds+t,this.nextWaveClearDelaySeconds=a,this.nextWaveClearUnlockTime=null,this.maybeAccelerateNextWaveAfterClear()
    }
    maybeAccelerateNextWaveAfterClear() {
        this.pendingMonsterSpawns.length>0||null===this.nextWaveClearDelaySeconds||(this.deps.hasActivePlayerTargetMonsters()?this.nextWaveClearUnlockTime=null:(null===this.nextWaveClearUnlockTime&&(this.nextWaveClearUnlockTime=this.battleElapsedSeconds+this.nextWaveClearDelaySeconds),this.nextWaveUnlockTime=Math.min(this.nextWaveUnlockTime,this.nextWaveClearUnlockTime)))
    }
    getNextWaveMaxDelaySeconds(e,n) {
        var t=e.events[n];
        return void 0!==(null==t?void 0:t.maxDelaySeconds)?Math.max(0,t.maxDelaySeconds):this.getNextWaveTimelineDelaySeconds(e,n)
    }
    getNextWaveClearDelaySeconds(e,n,t) {
        var a=e.events[n];
        return void 0!==(null==a?void 0:a.clearDelaySeconds)?Math.max(0,Math.min(t,a.clearDelaySeconds)):t
    }
    getNextWaveTimelineDelaySeconds(e,n) {
        var t=e.events[n],a=e.events[n+1];
        return t&&a?Math.max(0,a.time-t.time):0
    }
    getSpawnCellsForGroup(e,n) {
        var a,s,i=this,l=this.deps.getMap().enemySpawnCells,o="enemy_side"===e.spawnGroup?"enemy":"player",r=l.filter((function(e){
            return i.deps.getSpawnTargetSide(e)===o
        })).map((function(e){
            return t({

            },e)
        })),d=r.length>0?r:l.map((function(e){
            return t({

            },e)
        }));
        if(null!=(a=e.spawnCellIndexes)&&a.length)return e.spawnCellIndexes.map((function(e){
            return d[Math.max(0,Math.floor(e))]
        })).filter((function(e){
            return!!e
        })).map((function(e){
            return t({

            },e)
        }));
        if(null!=(s=e.spawnCellIndexCycle)&&s.length){
            var u,h=Math.max(0,Math.floor(n))%e.spawnCellIndexCycle.length,p=Math.max(0,Math.floor(null!=(u=e.spawnCellIndexCycle[h])?u:0)),v=d[p];
            return v?[t({

            },v)]:[]
        }return d
    }
    getSpawnEventForIndex(e,n) {
        var a,s,i,l,o,r=null==(a=e.spawnSequence)?void 0:a[n];
        return r?t({

        },e,{
            monsterId:null!=(s=r.monsterId)?s:e.monsterId,spawnCellIndexes:null!=(i=r.spawnCellIndexes)?i:e.spawnCellIndexes,bossId:null!=(l=r.bossId)?l:e.bossId,coreDefeatOnReach:null!=(o=r.coreDefeatOnReach)?o:e.coreDefeatOnReach,stats:t({

            },e.stats,r.stats)
        }):e
    }
}

const e = BattleWaveRuntime;

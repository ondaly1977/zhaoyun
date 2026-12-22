// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleRuntimePerformanceMonitor.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { BattleEvents } from './BattleEvents';
import { reportBattleRuntimePerformance } from './BattleRuntimePerformanceReporter';
import { isDouyinOpenHarmonyRuntime } from './DouyinRuntimeEnvironment';
import { PlatformSDK } from './PlatformSDK';

const e = cclegacy;
const a = BattleEvents;
const s = reportBattleRuntimePerformance;
const o = isDouyinOpenHarmonyRuntime;
const n = PlatformSDK;

var r = {activeTotal:0,pooledTotal:0,created:0,reused:0,released:0,keys:[]};

export class BattleRuntimePerformanceMonitor {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        this.sampleSeconds=0,this.frames=0,this.totalSimulatorUpdateMs=0,this.totalPageUpdateMs=0,this.maxSimulatorUpdateMs=0,this.maxPageUpdateMs=0,this.maxFrameMs=0,this.slowFrameCount=0,this.hitchFrameCount=0,this.lastWarnMs=0,this.lastOpenHarmonyReportMs=0,this.isOpenHarmonyRuntime=o(),this.deps=t
    }
    nowMs() {
        var t,e=null==(t=globalThis.performance)?void 0:t.now;
        return e?e.call(globalThis.performance):Date.now()
    }
    elapsedMsSince(t) {
        return Math.max(0,this.nowMs()-t)
    }
    shouldCaptureDetailedFrame(t) {
        return this.sampleSeconds+Math.max(0,t)>=1
    }
    recordFrame(t,e,o,n) {
        var i,m,l,u;
        this.sampleSeconds+=Math.max(0,t),this.frames+=1;
        var h=Math.max(0,1e3*t);
        if(this.maxFrameMs=Math.max(this.maxFrameMs,h),h>=33.4&&(this.slowFrameCount+=1),h>=50&&(this.hitchFrameCount+=1),this.totalSimulatorUpdateMs+=e,this.totalPageUpdateMs+=o,this.maxSimulatorUpdateMs=Math.max(this.maxSimulatorUpdateMs,e),this.maxPageUpdateMs=Math.max(this.maxPageUpdateMs,o),!(this.sampleSeconds<1)){
            var p={
                sampleSeconds:this.sampleSeconds,frames:this.frames,avgFps:this.sampleSeconds>0?this.frames/this.sampleSeconds:0,maxFrameMs:this.maxFrameMs,slowFrameCount:this.slowFrameCount,hitchFrameCount:this.hitchFrameCount,avgSimulatorUpdateMs:this.frames>0?this.totalSimulatorUpdateMs/this.frames:0,maxSimulatorUpdateMs:this.maxSimulatorUpdateMs,avgPageUpdateMs:this.frames>0?this.totalPageUpdateMs/this.frames:0,maxPageUpdateMs:this.maxPageUpdateMs,simulator:null!=(i=null==n?void 0:n.simulator)?i:null,board:null!=(m=null==n?void 0:n.board)?m:null,pageEffectNodeCount:null!=(l=null==n?void 0:n.pageEffectNodeCount)?l:0,pagePool:null!=(u=null==n?void 0:n.pagePool)?u:r
            };
            this.deps.emitEvent(a.BattleRuntimePerformanceSnapshot,p),s("snapshot",p),this.reportOpenHarmonySnapshot(p),this.isPerformanceConsoleLogEnabled()&&console.debug("[BattleRuntimePerformance]",p),this.shouldWarnPerformance(p)&&console.debug("[BattleRuntimePerformance] slow frame sample "+this.createWarningSummary(p)),this.resetSample()
        }
    }
    reset() {
        this.resetSample()
    }
    resetSample() {
        this.sampleSeconds=0,this.frames=0,this.totalSimulatorUpdateMs=0,this.totalPageUpdateMs=0,this.maxSimulatorUpdateMs=0,this.maxPageUpdateMs=0,this.maxFrameMs=0,this.slowFrameCount=0,this.hitchFrameCount=0
    }
    isPerformanceConsoleLogEnabled() {
        return!0===globalThis.BATTLE_PERF_LOG
    }
    reportOpenHarmonySnapshot(t) {
        var e,a,s;
        if(this.isOpenHarmonyRuntime){
            var o=Date.now();
            o-this.lastOpenHarmonyReportMs<15e3||(this.lastOpenHarmonyReportMs=o,n.logDiagnosticRealtime("info","battle_performance","openHarmony battle sample",{
                fps:Number(t.avgFps.toFixed(1)),frame_ms:Number(t.maxFrameMs.toFixed(1)),slow:t.slowFrameCount,hitch:t.hitchFrameCount,sim_ms:Number(t.maxSimulatorUpdateMs.toFixed(1)),page_ms:Number(t.maxPageUpdateMs.toFixed(1)),units:null==(e=t.simulator)?void 0:e.unitCount,monsters:null==(a=t.simulator)?void 0:a.monsterUnitCount,nodes:null==(s=t.board)?void 0:s.boardNodeCount,effects:t.pageEffectNodeCount,pool_active:t.pagePool.activeTotal,pool_idle:t.pagePool.pooledTotal
            }))
        }
    }
    shouldWarnPerformance(t) {
        if(!this.isPerformanceWarningEnabled())return!1;
        if(t.avgFps>=45&&t.hitchFrameCount<=0&&t.maxFrameMs<50)return!1;
        var e=this.nowMs();
        return!(e-this.lastWarnMs<15e3)&&(this.lastWarnMs=e,!0)
    }
    isPerformanceWarningEnabled() {
        var t=globalThis.BATTLE_PERF_WARN;
        return!0===t
    }
    createWarningSummary(t) {
        var e=t.simulator,a=t.board,s=["fps="+this.formatNumber(t.avgFps,1),"frame="+this.formatNumber(t.maxFrameMs,1)+"ms","sim="+this.formatNumber(t.maxSimulatorUpdateMs,1)+"ms","page="+this.formatNumber(t.maxPageUpdateMs,1)+"ms"];
        if(e){
            var o=e.updateTimings;
            s.push("wave="+e.waveIndex,"units="+e.unitCount,"monsters="+e.monsterUnitCount,"timers="+e.weaponSkillTimerCount,"hits="+e.scheduledHitCount+"/"+e.pendingCombatHitCount,"delta="+this.formatNumber(1e3*o.lastInputDeltaSeconds,0)+">"+this.formatNumber(1e3*o.lastUpdateDeltaSeconds,0)+"ms","clamp="+o.clampedFrameCount+"/"+this.formatNumber(o.clampedDiscardedSeconds,1)+"s","stages="+this.createSimulatorStageSummary(o))
        }return a&&s.push("nodes="+a.boardNodeCount,"budget="+a.skillVisualBudget.activeTotal+"/"+a.skillVisualBudget.deniedTotal),s.join(" ")
    }
    formatNumber(t,e) {
        return Number.isFinite(t)?t.toFixed(e):"0"
    }
    createSimulatorStageSummary(t) {
        var e=[["weapon",t.maxWeaponSkillsMs],["combat",t.maxCombatMs],["move",t.maxEnemyMovementMs],["hit",t.maxHitSchedulerMs],["wave",t.maxWaveSpawnsMs],["faction",t.maxFactionSynergiesMs],["boss",t.maxBossSkillsMs],["slow",t.maxSlowZonesMs]],a=e.reduce((function(t,e){
            return e[1]>t[1]?e:t
        }),e[0]),s=a[0],o=a[1];
        return s+":"+this.formatNumber(o,1)+"ms/total:"+this.formatNumber(t.maxTotalMs,1)+"ms"
    }
}

const t = BattleRuntimePerformanceMonitor;

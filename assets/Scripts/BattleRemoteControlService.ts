// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleRemoteControlService.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, game, Game } from 'cc';
import { GameLocalStorage } from './GameLocalStorage';
import { PlatformAccountService } from './PlatformAccountService';

const e = extendsHelper;
const r = asyncToGenerator;
const n = regeneratorRuntime;
const i = cclegacy;
const o = game;
const a = Game;
const s = GameLocalStorage;
const l = PlatformAccountService;

var u;
var c = "cdyyg_battle_control_sample_seed_v1";
var p = "cdyyg_battle_control_pending_v1";
var h = "cdyyg_battle_experiment_subject_v1";

export class BattleRemoteControlService {
    [key: string]: any;
    static [key: string]: any;
    static init() {
        var t;
        if(!this.initialized){
            this.initialized=!0,this.policy=this.createFallbackPolicy(this.platformGroupFromRuntime());
            var e=this.readPendingState();
            this.pending={
                battleCounters:e.battleCounters,adCounters:e.adCounters
            },this.outbox=null!=(t=e.outbox)?t:null,this.lastFlushAtMs=Date.now(),o.on(a.EVENT_HIDE,this.handleGameHide,this),this.refreshPolicy("app_start"),this.hasPendingCounters()&&this.flush("app_resume")
        }
    }
    static refreshPolicy(_a0) {
        var t=r(n().mark((function t(e){
            var r,i,o;
            return n().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:return r=++this.refreshSerial,t.next=3,l.post("/runtime-config/battle-hp/resolve",{
                        platform:l.getPlatformName(),appId:l.getRuntimeAppId(),subjectId:this.getExperimentSubjectId()
                    });
                    case 3:if(i=t.sent,r===this.refreshSerial){
                        t.next=6;
                        break
                    }return t.abrupt("return",!1);
                    case 6:if(o=this.normalizePolicy(i)){
                        t.next=9;
                        break
                    }return t.abrupt("return",!1);
                    case 9:return this.policy=o,t.abrupt("return",!0);
                    case 11:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    static createRunSnapshot(t) {
        var r=Math.max(1,Math.floor(Number(t)||1)),n=this.getHpPercentForTrial(r),i=e({
            platformGroup:this.policy.platformGroup,policyVersion:this.policy.policyVersion,hpPercent:n,hpMultiplier:n/100,samplePercent:this.policy.samplePercent,telemetrySampled:this.isStableSample(this.policy.samplePercent,this.policy.sampleSalt),source:this.policy.source
        },this.experimentSnapshotFields(this.policy));
        return this.activeSnapshot=i,this.activeTrialOrder=r,i
    }
    static normalizeRunSnapshot(t,r) {
        if(!t)return this.createRunSnapshot(r);
        var n=this.normalizePlatformGroup(t.platformGroup),i=this.toInteger(t.hpPercent,50,150),o=this.toInteger(t.samplePercent,0,100),a="string"==typeof t.policyVersion?t.policyVersion.trim().slice(0,64):"";
        if(!n||null===i||null===o||!a)return this.createRunSnapshot(r);
        var s=e({
            platformGroup:n,policyVersion:a,hpPercent:r<=1?100:i,hpMultiplier:r<=1?1:i/100,samplePercent:o,telemetrySampled:!0===t.telemetrySampled,source:"server"===t.source?"server":"fallback"
        },this.experimentSnapshotFields(t));
        return this.activeSnapshot=s,this.activeTrialOrder=Math.max(1,Math.floor(Number(r)||1)),s
    }
    static recordBattleStarted(t) {
        var e=t.remoteControl;
        if(null!=e&&e.telemetrySampled&&!(e.samplePercent<=0)){
            var r=Math.max(1,Math.floor(Number(t.trialOrder)||1));
            this.activeSnapshot=e,this.activeTrialOrder=r;
            var n=this.getOrCreateBattleCounter(e,r);
            n.battleStarted=Math.max(0,Math.floor(Number(n.battleStarted)||0))+1,this.persistPending(),this.flush("battle_start")
        }
    }
    static recordBattleResult(t,e) {
        var r,n=t.remoteControl;
        if(null!=n&&n.telemetrySampled&&!(n.samplePercent<=0)){
            var i=Math.max(1,Math.floor(Number(t.trialOrder)||1)),o=this.getOrCreateBattleCounter(n,i),a=0===Math.max(0,Math.floor(Number(null==(r=t.dynamicAssist)?void 0:r.trialFailCount)||0));
            a&&"win"===e?o.firstAttemptWin+=1:a?o.firstAttemptLose+=1:"win"===e?o.retryWin+=1:o.retryLose+=1,this.persistPending(),this.flush("battle_result")
        }
    }
    static recordAdRequest(t) {
        var e=this.getSampledAdCounter(t);
        e&&(e.requestCount+=1,this.afterAdCounterChanged())
    }
    static recordAdResult(t,e,r) {
        var n=this.getSampledAdCounter(t);
        n&&(e?n.completedCount+=1:n.notCompletedCount+=1,r&&(n.loadFailedCount+=1),this.afterAdCounterChanged())
    }
    static recordAdRewardGranted(t) {
        var e=this.getSampledAdCounter(t);
        e&&(e.rewardGrantedCount+=1,this.afterAdCounterChanged())
    }
    static getSampledAdCounter(t) {
        var r,n=this,i=null!=(r=this.activeSnapshot)?r:this.createRunSnapshot(1);
        if(!i.telemetrySampled||i.samplePercent<=0)return null;
        var o=String(t||"unknown").slice(0,64)||"unknown",a=this.pending.adCounters.find((function(t){
            return t.placement===o&&t.trialOrder===n.activeTrialOrder&&t.policyVersion===i.policyVersion&&t.hpPercent===i.hpPercent&&t.samplePercent===i.samplePercent
        }));
        if(a)return a;
        var s=e({
            placement:o,trialOrder:this.activeTrialOrder,policyVersion:i.policyVersion,hpPercent:i.hpPercent,samplePercent:i.samplePercent,requestCount:0,completedCount:0,notCompletedCount:0,loadFailedCount:0,rewardGrantedCount:0
        },this.experimentCounterFields(i));
        return this.pending.adCounters.length>=128&&this.pending.adCounters.shift(),this.pending.adCounters.push(s),s
    }
    static getOrCreateBattleCounter(t,r) {
        var n=this.pending.battleCounters.find((function(e){
            return e.trialOrder===r&&e.policyVersion===t.policyVersion&&e.hpPercent===t.hpPercent&&e.samplePercent===t.samplePercent
        }));
        if(n)return n;
        var i=e({
            trialOrder:r,policyVersion:t.policyVersion,hpPercent:t.hpPercent,samplePercent:t.samplePercent,firstAttemptWin:0,firstAttemptLose:0,retryWin:0,retryLose:0,battleStarted:0
        },this.experimentCounterFields(t));
        return this.pending.battleCounters.length>=128&&this.pending.battleCounters.shift(),this.pending.battleCounters.push(i),i
    }
    static afterAdCounterChanged() {
        this.persistPending(),Date.now()-this.lastFlushAtMs>=3e5&&this.flush("ad_interval")
    }
    static handleGameHide() {
        this.flush("app_hide")
    }
    static flush(_a0) {
        var t=r(n().mark((function t(e){
            var r,i;
            return n().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(!this.flushInFlight&&this.hasPendingCounters()){
                        t.next=2;
                        break
                    }return t.abrupt("return");
                    case 2:return this.flushInFlight=!0,this.outbox||(this.outbox={
                        batchId:this.createBatchId(),battleCounters:this.pending.battleCounters,adCounters:this.pending.adCounters
                    },this.pending={
                        battleCounters:[],adCounters:[]
                    },this.persistPending()),r=this.outbox,t.next=7,l.post("/telemetry/v1/summary",{
                        batchId:r.batchId,platform:l.getPlatformName(),appId:l.getRuntimeAppId(),battleCounters:r.battleCounters,adCounters:r.adCounters
                    });
                    case 7:!0===(null==(i=t.sent)?void 0:i.success)&&(this.lastFlushAtMs=Date.now(),this.outbox=null,this.persistPending()),this.flushInFlight=!1,!0===(null==i?void 0:i.success)&&this.hasPendingCounters()&&this.flush("queued");
                    case 11:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    static normalizePolicy(t) {
        if(!0!==(null==t?void 0:t.success))return null;
        var r=this.normalizePlatformGroup(t.platformGroup),n=this.toInteger(t.hp2To5Percent,50,150),i=this.toInteger(t.hp6To10Percent,50,150),o=this.toInteger(t.hp11To20Percent,50,150),a=this.toInteger(t.hp21To30Percent,50,150),s=this.toInteger(t.hp31To40Percent,50,150),l=this.toInteger(t.hp41PlusPercent,50,150),u=this.toInteger(t.samplePercent,0,100),c="string"==typeof t.policyVersion?t.policyVersion.trim().slice(0,64):"",p="string"==typeof t.sampleSalt?t.sampleSalt.trim().slice(0,64):"";
        if(!r||null===n||null===i||null===o||null===a||null===s||null===l||null===u||!c||!p)return null;
        var h=this.normalizeExperimentAssignment(t);
        return e({
            platformGroup:r,hp2To5Percent:n,hp6To10Percent:i,hp11To20Percent:o,hp21To30Percent:a,hp31To40Percent:s,hp41PlusPercent:l,samplePercent:u,policyVersion:c,sampleSalt:p,source:"server"
        },null!=h?h:{

        })
    }
    static createFallbackPolicy(t) {
        return void 0===t&&(t="other"),{
            platformGroup:t,hp2To5Percent:100,hp6To10Percent:100,hp11To20Percent:100,hp21To30Percent:100,hp31To40Percent:100,hp41PlusPercent:100,samplePercent:0,policyVersion:"fallback-100",sampleSalt:"battle-control-fallback-v1",source:"fallback"
        }
    }
    static normalizeExperimentAssignment(t) {
        if(void 0===t.experimentId&&void 0===t.variantId&&void 0===t.assignmentToken)return null;
        var e=this.toInteger(t.experimentId,1,Number.MAX_SAFE_INTEGER),r=this.toInteger(t.variantId,1,Number.MAX_SAFE_INTEGER),n="string"==typeof t.experimentName?t.experimentName.trim().slice(0,80):"",i="string"==typeof t.experimentTargetRange?t.experimentTargetRange.trim().slice(0,32):"",o="string"==typeof t.variantName?t.variantName.trim().slice(0,80):"",a="string"==typeof t.assignmentToken?t.assignmentToken.trim().slice(0,512):"";
        return null!==e&&null!==r&&n&&i&&o&&a?{
            experimentId:e,experimentName:n,experimentTargetRange:i,variantId:r,variantName:o,assignmentToken:a
        }:null
    }
    static experimentSnapshotFields(t) {
        var e=this.normalizeExperimentAssignment(t);
        return null!=e?e:{

        }
    }
    static experimentCounterFields(t) {
        return t.experimentId&&t.variantId&&t.assignmentToken?{
            experimentId:t.experimentId,variantId:t.variantId,assignmentToken:t.assignmentToken
        }:{

        }
    }
    static getHpPercentForTrial(t) {
        return t<=1?100:t<=5?this.policy.hp2To5Percent:t<=10?this.policy.hp6To10Percent:t<=20?this.policy.hp11To20Percent:t<=30?this.policy.hp21To30Percent:t<=40?this.policy.hp31To40Percent:this.policy.hp41PlusPercent
    }
    static platformGroupFromRuntime() {
        var t=String(l.getPlatformName()||"").toLowerCase();
        return"wechat"===t?"wechat":"douyin"===t?"douyin":"other"
    }
    static normalizePlatformGroup(t) {
        return"wechat"===t||"douyin"===t||"other"===t?t:null
    }
    static toInteger(t,e,r) {
        var n=Number(t);
        if(!Number.isFinite(n))return null;
        var i=Math.floor(n);
        return i>=e&&i<=r?i:null
    }
    static isStableSample(t,e) {
        if(t<=0)return!1;
        if(t>=100)return!0;
        var r=s.getItem(c);
        r||(r=Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,12),s.setItem(c,r));
        for(var n=2166136261,i=e+":"+r,o=0; o<i.length;
        o+=1)n^=i.charCodeAt(o),n=Math.imul(n,16777619);
        return(n>>>0)%1e4<100*t
    }
    static getExperimentSubjectId() {
        var t=s.getItem(h);
        return(!t||t.length<12)&&(t="be-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,14),s.setItem(h,t)),t.slice(0,96)
    }
    static readPendingState() {
        var t=s.getItem(p);
        if(!t)return{
            battleCounters:[],adCounters:[]
        };
        try{
            var e=JSON.parse(t);
            return{
                battleCounters:Array.isArray(e.battleCounters)?e.battleCounters.slice(0,128):[],adCounters:Array.isArray(e.adCounters)?e.adCounters.slice(0,128):[],outbox:e.outbox&&"string"==typeof e.outbox.batchId&&Array.isArray(e.outbox.battleCounters)&&Array.isArray(e.outbox.adCounters)?{
                    batchId:e.outbox.batchId.slice(0,96),battleCounters:e.outbox.battleCounters.slice(0,128),adCounters:e.outbox.adCounters.slice(0,128)
                }:null
            }
        }catch(t){
            return{
                battleCounters:[],adCounters:[]
            }
        }
    }
    static persistPending() {
        this.hasPendingCounters()?s.setItem(p,JSON.stringify(e({

        },this.pending,{
            outbox:this.outbox
        }))):s.removeItem(p)
    }
    static hasPendingCounters() {
        return this.pending.battleCounters.length>0||this.pending.adCounters.length>0||null!==this.outbox
    }
    static createBatchId() {
        return"bc-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,12)
    }
}

const t = BattleRemoteControlService;

u=BattleRemoteControlService,BattleRemoteControlService.initialized=!1,BattleRemoteControlService.refreshSerial=0,BattleRemoteControlService.flushInFlight=!1,BattleRemoteControlService.lastFlushAtMs=0,BattleRemoteControlService.activeSnapshot=null,BattleRemoteControlService.activeTrialOrder=1,BattleRemoteControlService.policy=u.createFallbackPolicy(),BattleRemoteControlService.pending={battleCounters:[],adCounters:[]},BattleRemoteControlService.outbox=null

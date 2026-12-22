// @ts-nocheck
// 逆向生成自 chunks:///_virtual/WechatLevelEventReporter.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { DailyRunService } from './DailyRunService';
import { BATTLE_TEST_CHAPTER_ID, HUAGUOSHAN_DEFENSE_CHAPTER_ID, EIGHTY_ONE_TRIAL_MAX_ORDER, BATTLE_TEST_TRIAL_ORDER } from './BattleModeConstants';
import { createPartnerSdkPackageConfig, DEFAULT_APP_ID_BY_PLATFORM } from './PlatformConfig';
import { DirectPlayActivationService } from './DirectPlayActivationService';

const t = cclegacy;
const r = DailyRunService;
const n = BATTLE_TEST_CHAPTER_ID;
const i = HUAGUOSHAN_DEFENSE_CHAPTER_ID;
const l = EIGHTY_ONE_TRIAL_MAX_ORDER;
const a = BATTLE_TEST_TRIAL_ORDER;
const o = createPartnerSdkPackageConfig;
const s = DEFAULT_APP_ID_BY_PLATFORM;
const u = DirectPlayActivationService;

var c = "10000003";

export class WechatLevelEventReporter {
    [key: string]: any;
    static [key: string]: any;
    static notifyBattleStartRequested(e) {
        var t=this;
        this.safely("notifyBattleStartRequested",(function(){
            if(t.isWechatRuntime()){
                var r=t.resolveTrialOrder(e);
                if(!t.shouldSkipTrial(r,"normal"!==e.mode)){
                    var n=t.buildTrialKey(r);
                    t.lastExitedTrialKey===n&&t.report({
                        levelResult:3,trialOrder:r,levelName:t.formatDefaultLevelName(r)
                    })
                }
            }
        }))
    }
    static reportBattleEnter(e) {
        var t=this;
        this.safely("reportBattleEnter",(function(){
            if(t.isWechatRuntime()&&!t.shouldSkipContext(e)){
                var r=t.normalizeTrialOrder(e.trialOrder),n=t.buildTrialKey(r),i=t.nextLoginCount(n);
                t.activeSession={
                    trialKey:n,startedAtMs:Date.now(),loginCount:i
                },t.lastExitedTrialKey=null,t.report({
                    levelResult:5,trialOrder:r,levelName:e.levelName,levelProgress:0,loginCount:i
                })
            }
        }))
    }
    static reportBattleExit(e) {
        var t=this;
        this.safely("reportBattleExit",(function(){
            var r,n;
            if(t.isWechatRuntime()&&!t.shouldSkipContext(e)){
                var i=t.normalizeTrialOrder(e.trialOrder),l=t.buildTrialKey(i),a=Math.max(1,Math.floor(e.totalWaves)),o=Math.max(0,Math.min(a,Math.floor(e.clearedThisRun))),s="win"===e.result?100:Math.max(0,Math.min(100,Math.round(o/a*100))),u=Math.max(0,Math.round(null!=(r=e.elapsedSeconds)?r:t.getElapsedSecondsFromActiveSession()));
                t.report({
                    levelResult:"win"===e.result?1:2,trialOrder:i,levelName:e.levelName,levelProgress:s,levelTime:"win"===e.result?u:void 0,externInfo:JSON.stringify({
                        wave_index:Math.max(0,Math.floor(e.waveIndex)),wave_total:a,trial_id:null!=(n=e.trialId)?n:""
                    })
                }),t.lastExitedTrialKey=l,t.activeSession=null
            }
        }))
    }
    static safely(e,t) {
        try{
            if(u.isBusinessActionBlocked())return;
            t()
        }catch(t){
            console.warn("[WechatLevelEventReporter] "+e+" failed",t)
        }
    }
    static report(e) {
        var t=this;
        if(!u.isBusinessActionBlocked()){
            var r=this.getManager();
            if(r){
                var n={
                    eventID:c,levelID:e.trialOrder,levelName:e.levelName,levelAction:1,levelResult:e.levelResult,gameVersion:this.getGameVersion(),success:function(r){
                        t.shouldLogDebug()&&console.info("[WechatLevelEventReporter] report success",e.levelResult,r)
                    },fail:function(t){
                        console.warn("[WechatLevelEventReporter] report failed",e.levelResult,t)
                    },complete:function(r){
                        t.shouldLogDebug()&&console.info("[WechatLevelEventReporter] report complete",e.levelResult,r)
                    }
                };
                void 0!==e.levelProgress&&(n.levelProgress=e.levelProgress),void 0!==e.levelTime&&(n.levelTime=e.levelTime),void 0!==e.loginCount&&(n.loginCount=e.loginCount),e.externInfo&&(n.externInfo=e.externInfo);
                try{
                    r.report(n)
                }catch(e){
                    console.warn("[WechatLevelEventReporter] report threw",e,n)
                }
            }
        }
    }
    static getManager() {
        var e;
        if(void 0!==this.manager)return this.manager;
        if(null==(e=wx)||!e.getMiniReportManager)return this.manager=null,this.manager;
        try{
            this.manager=wx.getMiniReportManager({
                eventList:[c],debug:this.shouldLogDebug()
            })
        }catch(e){
            console.warn("[WechatLevelEventReporter] getMiniReportManager failed",e),this.manager=null
        }return this.manager
    }
    static shouldLogDebug() {
        try{
            var e,t=null==(e=wx)||null==e.getAccountInfoSync||null==(e=e.getAccountInfoSync())||null==(e=e.miniProgram)?void 0:e.envVersion;
            return"develop"===t||"trial"===t
        }catch(e){
            return!1
        }
    }
    static isWechatRuntime() {
        return"undefined"!=typeof wx&&!!wx.getMiniReportManager
    }
    static shouldSkipContext(e) {
        return!(!e.isTestRun&&e.chapterId!==n&&e.chapterId!==i)||this.shouldSkipTrial(e.trialOrder,!1)
    }
    static shouldSkipTrial(e,t) {
        return t||e<=0||e>l
    }
    static resolveTrialOrder(e) {
        var t;
        return"trialTest"===e.mode?this.normalizeTrialOrder(null!=(t=e.trialOrder)?t:1):"heroWeaponActionTest"===e.mode?a:this.normalizeTrialOrder(r.getCurrentTrialOrder(l))
    }
    static normalizeTrialOrder(e) {
        return Math.max(1,Math.min(l,Math.floor(e)))
    }
    static buildTrialKey(e) {
        return"trial_"+this.normalizeTrialOrder(e)
    }
    static nextLoginCount(e) {
        var t,r=(null!=(t=this.loginCountByTrialKey.get(e))?t:0)+1;
        return this.loginCountByTrialKey.set(e,r),r
    }
    static getElapsedSecondsFromActiveSession() {
        return this.activeSession?Math.round((Date.now()-this.activeSession.startedAtMs)/1e3):0
    }
    static formatDefaultLevelName(e) {
        return"第"+this.normalizeTrialOrder(e)+"难"
    }
    static getGameVersion() {
        var e,t,r=globalThis.__MGSDK_CONFIG__,n=null!=(e=null!=(t=null==r?void 0:r.gameVersion)?t:o("wechat",this.getRuntimeAppId()).gameVersion)?e:"1362",i=Number.parseInt(String(n),10);
        return Number.isFinite(i)&&i>0?i:1362
    }
    static getRuntimeAppId() {
        try{
            var e,t;
            return null!=(e=null==(t=wx)||null==t.getAccountInfoSync||null==(t=t.getAccountInfoSync())||null==(t=t.miniProgram)?void 0:t.appId)?e:s.wechat
        }catch(e){
            return s.wechat
        }
    }
}

const e = WechatLevelEventReporter;

WechatLevelEventReporter.manager=void 0,WechatLevelEventReporter.activeSession=null,WechatLevelEventReporter.lastExitedTrialKey=null,WechatLevelEventReporter.loginCountByTrialKey=new Map

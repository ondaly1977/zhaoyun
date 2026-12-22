// @ts-nocheck
// 逆向生成自 chunks:///_virtual/DouyinThAnalytics.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { GameLocalStorage } from './GameLocalStorage';
import { DOUYIN_TH_ANALYTICS_EVENTS, DOUYIN_TH_ANALYTICS_PARAMS, DOUYIN_TH_ANALYTICS_VALUES } from './AnalyticsKeys';
import { DirectPlayActivationService } from './DirectPlayActivationService';

const t = extendsHelper;
const r = cclegacy;
const n = GameLocalStorage;
const o = DOUYIN_TH_ANALYTICS_EVENTS;
const i = DOUYIN_TH_ANALYTICS_PARAMS;
const l = DOUYIN_TH_ANALYTICS_VALUES;
const s = DirectPlayActivationService;

var a = o;
var u = i;
var c = l;
var _ = "cdyyg_douyin_th_level_enter_counts_v1";
var v = "first_battle";
var E = {SETTINGS:c.FUNCTION_SETTINGS,STAMINA:c.FUNCTION_STAMINA,STAMINA_VIDEO:c.FUNCTION_STAMINA_VIDEO,STAMINA_SHARE:c.FUNCTION_STAMINA_SHARE,SIDEBAR_REWARD:c.FUNCTION_SIDEBAR_REWARD,DESKTOP_SHORTCUT:c.FUNCTION_DESKTOP_SHORTCUT,SHOP:c.FUNCTION_SHOP,SHOP_COIN_ITEM:c.FUNCTION_SHOP_COIN_ITEM,SHOP_AD_ITEM:c.FUNCTION_SHOP_AD_ITEM,DEITY:c.FUNCTION_DEITY,BAG:c.FUNCTION_BAG,WHEEL:c.FUNCTION_WHEEL,WHEEL_LUCKY:c.FUNCTION_WHEEL_LUCKY};
var T = {SUCCESS:c.EXIT_SUCCESS,FAIL:c.EXIT_FAIL,SURRENDER:c.EXIT_SURRENDER};
var I = {stamina:c.AD_TIMING_STAMINA,deity_select_all:c.AD_TIMING_DEITY_SELECT_ALL,ad_shovel:c.AD_TIMING_AD_SHOVEL,battle_speed:c.AD_TIMING_BATTLE_SPEED,shop_item:c.AD_TIMING_SHOP_ITEM,double_reward:c.AD_TIMING_DOUBLE_REWARD,blessing_wheel:c.AD_TIMING_BLESSING_WHEEL,revive:c.AD_TIMING_REVIVE,expired_item_retention:c.AD_TIMING_EXPIRED_ITEM_RETENTION,emergency_knockback:c.AD_TIMING_EMERGENCY_KNOCKBACK,weapon_fragment_sweep:c.AD_TIMING_WEAPON_FRAGMENT_SWEEP};
var A = new Set(["deity_select_all","ad_shovel","battle_speed","emergency_knockback"]);

export class DouyinThAnalytics {
    [key: string]: any;
    static [key: string]: any;
    static trackInit() {
        var e=this;
        this.safely("trackInit",(function(){
            e.report(a.INIT)
        }))
    }
    static trackLoadComplete() {
        var e=this;
        this.safely("trackLoadComplete",(function(){
            e.report(a.LOAD_COMPLETE)
        }))
    }
    static trackTutorialStart(e) {
        var t=this;
        void 0===e&&(e={

        }),this.safely("trackTutorialStart",(function(){
            var r;
            t.currentTutorialStartedAtMs=Date.now(),t.report(a.TUTORIAL_START,((r={

            })[u.TUTORIAL_NAME]=v,r[u.LEVEL_NAME]=t.resolveContextLevelName(e),r[u.LEVEL_TYPE]=c.LEVEL_TYPE_MAIN,r))
        }))
    }
    static trackTutorialStep(e) {
        var t=this;
        this.safely("trackTutorialStep",(function(){
            var r;
            t.report(a.TUTORIAL_STEP,((r={

            })[u.TUTORIAL_NAME]=v,r[u.TUTORIAL_STEP]=e.step,r[u.TUTORIAL_STEP_INDEX]=t.toOptionalInt(e.stepIndex),r[u.TUTORIAL_ACTION]=e.action,r[u.LEVEL_NAME]=t.resolveContextLevelName(e),r[u.LEVEL_TYPE]=c.LEVEL_TYPE_MAIN,r[u.LEVEL_PROGRESS]=t.resolveProgress(e),r))
        }))
    }
    static trackTutorialFinish(e) {
        var t=this;
        this.safely("trackTutorialFinish",(function(){
            var r;
            t.report(a.TUTORIAL_FINISH,((r={

            })[u.TUTORIAL_NAME]=v,r[u.TUTORIAL_STEP]=e.step,r[u.TUTORIAL_STEP_INDEX]=t.toOptionalInt(e.stepIndex),r[u.TUTORIAL_RESULT]=e.result,r[u.REASON]=e.reason,r[u.TUTORIAL_DURATION]=t.resolveTutorialDurationSeconds(),r[u.LEVEL_NAME]=t.resolveContextLevelName(e),r[u.LEVEL_TYPE]=c.LEVEL_TYPE_MAIN,r[u.LEVEL_PROGRESS]=t.resolveProgress(e),r)),"skip"!==e.result&&"first_trial_clear"!==e.result||(t.currentTutorialStartedAtMs=0)
        }))
    }
    static trackVisitFunction(e) {
        var t=this;
        this.safely("trackVisitFunction",(function(){
            var r;
            t.report(a.VISIT_FUNCTION,((r={

            })[u.FUNCTION]=e,r))
        }))
    }
    static trackEnterLevel(e) {
        var t=this;
        void 0===e&&(e={

        }),this.safely("trackEnterLevel",(function(){
            var r,n=t.resolveLevelName(e),o=t.incrementLevelEnterCount(n);
            t.currentLevel={
                levelName:n,levelType:c.LEVEL_TYPE_MAIN,enterCount:o,startedAtMs:Date.now(),currentProgress:t.resolveProgress(e),adItemUseCount:0,nonAdItemUseCount:0,passiveItemUseCount:0,videoAdShowCount:0,videoAdCompleteCount:0,exitReported:!1
            },t.lastLevelContext={
                levelName:n,currentProgress:t.currentLevel.currentProgress
            },t.report(a.ENTER_LEVEL,((r={

            })[u.LEVEL_NAME]=n,r[u.LEVEL_TYPE]=c.LEVEL_TYPE_MAIN,r[u.LEVEL_ENTER_COUNT]=o,r)),t.trackFirstMapEnter(e)
        }))
    }
    static updateLevelProgress(e) {
        var t=this;
        this.safely("updateLevelProgress",(function(){
            t.currentLevel&&(t.currentLevel.currentProgress=Math.max(t.currentLevel.currentProgress,t.toInt(e)),t.lastLevelContext={
                levelName:t.currentLevel.levelName,currentProgress:t.currentLevel.currentProgress
            })
        }))
    }
    static recordBattleItemUse(e) {
        var t=this;
        this.safely("recordBattleItemUse",(function(){
            t.currentLevel&&(e.toLowerCase().startsWith("passive_")?t.currentLevel.passiveItemUseCount+=1:t.currentLevel.nonAdItemUseCount+=1)
        }))
    }
    static trackExitLevel(e,t) {
        var r=this;
        void 0===t&&(t={

        }),this.safely("trackExitLevel",(function(){
            var n,o,i,l=null!=(n=r.currentLevel)?n:r.createTransientLevelSession(t);
            if(!l.exitReported){
                l.exitReported=!0;
                var s=null!=(o=t.snapshot)?o:null,c=r.resolveDurationSeconds(l,s),_=Math.max(l.currentProgress,r.resolveProgress(t));
                r.report(a.EXIT_LEVEL,((i={

                })[u.LEVEL_NAME]=l.levelName,i[u.LEVEL_TYPE]=l.levelType,i[u.EXIT_TYPE]=e,i[u.AD_ITEM_USE_COUNT]=l.adItemUseCount,i[u.NON_AD_ITEM_USE_COUNT]=l.nonAdItemUseCount,i[u.PASSIVE_ITEM_USE_COUNT]=l.passiveItemUseCount,i[u.VIDEO_AD_SHOW_COUNT]=l.videoAdShowCount,i[u.VIDEO_AD_COMPLETE_COUNT]=l.videoAdCompleteCount,i[u.LEVEL_DURATION]=c,i[u.LEVEL_PROGRESS]=_,i)),r.trackFirstMapResult(e,t),r.lastLevelContext={
                    levelName:l.levelName,currentProgress:_
                },r.currentLevel===l&&(r.currentLevel=null)
            }
        }))
    }
    static trackClickAdButton(e) {
        var r=this;
        this.safely("trackClickAdButton",(function(){
            var n;
            r.report(a.CLICK_AD_BUTTON,t(((n={

            })[u.AD_TYPE]=c.AD_TYPE_VIDEO,n[u.AD_TIMING]=r.resolveAdTiming(e),n),r.createAdLevelParams(e)))
        }))
    }
    static trackAdShow(e,r) {
        var n=this;
        this.safely("trackAdShow",(function(){
            var o;
            n.currentLevel&&"rewarded"===r&&(n.currentLevel.videoAdShowCount+=1),n.report(a.AD_SHOW,t(((o={

            })[u.AD_TYPE]="rewarded"===r?c.AD_TYPE_REWARDED:c.AD_TYPE_INTERSTITIAL,o[u.AD_TIMING]=n.resolveAdTiming(e),o),n.createAdLevelParams(e)))
        }))
    }
    static trackAdComplete(e) {
        var r=this;
        this.safely("trackAdComplete",(function(){
            var n;
            r.currentLevel&&(r.currentLevel.videoAdCompleteCount+=1,A.has(e)&&(r.currentLevel.adItemUseCount+=1)),r.report(a.AD_COMPLETE,t(((n={

            })[u.AD_TYPE]=c.AD_TYPE_VIDEO,n[u.AD_TIMING]=r.resolveAdTiming(e),n),r.createAdLevelParams(e)))
        }))
    }
    static safely(e,t) {
        try{
            if(s.isBusinessActionBlocked())return;
            t()
        }catch(t){
            console.warn("[DouyinThAnalytics] "+e+" failed",t)
        }
    }
    static createTransientLevelSession(e) {
        return{
            levelName:this.resolveLevelName(e),levelType:c.LEVEL_TYPE_MAIN,enterCount:0,startedAtMs:Date.now(),currentProgress:this.resolveProgress(e),adItemUseCount:0,nonAdItemUseCount:0,passiveItemUseCount:0,videoAdShowCount:0,videoAdCompleteCount:0,exitReported:!1
        }
    }
    static createAdLevelParams(e) {
        var t,r,n,o,i=null!=(t=this.currentLevel)?t:"double_reward"===e||"revive"===e?this.lastLevelContext:null;
        return(o={

        })[u.LEVEL_NAME]=null!=(r=null==i?void 0:i.levelName)?r:0,o[u.LEVEL_PROGRESS]=null!=(n=null==i?void 0:i.currentProgress)?n:0,o
    }
    static resolveAdTiming(e) {
        var t;
        return null!=(t=I[e])?t:e
    }
    static trackFirstMapEnter(e) {
        var t,r=this.resolveFirstMapId(e);
        r&&this.report(a.FIRST_MAP_ENTER,((t={

        })[u.MAP_ID]=r,t))
    }
    static trackFirstMapResult(e,t) {
        var r,n=this.resolveFirstMapId(t);
        n&&this.report(e===T.SUCCESS?a.FIRST_MAP_WIN:a.FIRST_MAP_FAIL,((r={

        })[u.MAP_ID]=n,r))
    }
    static resolveFirstMapId(e) {
        var t,r,n;
        if(this.isFirstTrial(e)){
            var o=null!=(t=null==(r=e.map)?void 0:r.id)?t:null==(n=e.snapshot)||null==(n=n.map)?void 0:n.id;
            return"string"==typeof o&&o.length>0?o:void 0
        }
    }
    static isFirstTrial(e) {
        var t,r,n,o,i=null!=(t=e.runConfig)?t:null,l=null!=(r=e.snapshot)?r:null;
        if(!0===(null==i?void 0:i.isTestRun)||!0===(null==l?void 0:l.isTestRun))return!1;
        var s=this.toPositiveInt(null!=(n=null==l?void 0:l.trialOrder)?n:null==i?void 0:i.trialOrder),a=null!=(o=this.toPositiveInt(null==i?void 0:i.currentCycle))?o:1;
        return 1===s&&1===a
    }
    static resolveLevelName(e) {
        var t,r,n,o,i,l=null!=(t=e.runConfig)?t:null,s=null!=(r=e.snapshot)?r:null,a=this.toPositiveInt(null!=(n=null!=(o=null==s?void 0:s.trialOrder)?o:null==l?void 0:l.trialOrder)?n:e.levelName);
        if(!a)return 0;
        var u=Math.max(1,null!=(i=this.toPositiveInt(null==l?void 0:l.currentCycle))?i:1);
        return a+81*Math.max(0,u-1)
    }
    static resolveProgress(e) {
        var t,r,n,o,i=null!=(t=e.snapshot)?t:null;
        return this.toInt(null!=(r=null!=(n=null!=(o=e.progress)?o:null==i?void 0:i.currentTotalWave)?n:null==i?void 0:i.waveIndex)?r:0)
    }
    static resolveContextLevelName(e) {
        var t,r,n,o,i=this.resolveLevelName(e);
        return i>0?i:null!=(t=null!=(r=null==(n=this.currentLevel)?void 0:n.levelName)?r:null==(o=this.lastLevelContext)?void 0:o.levelName)?t:0
    }
    static resolveDurationSeconds(e,t) {
        var r,n=this.toOptionalNumber(null==t||null==(r=t.statistics)?void 0:r.elapsedSeconds);
        return void 0!==n?n:this.toNumber((Date.now()-e.startedAtMs)/1e3)
    }
    static resolveTutorialDurationSeconds() {
        if(!(this.currentTutorialStartedAtMs<=0))return this.toNumber((Date.now()-this.currentTutorialStartedAtMs)/1e3)
    }
    static incrementLevelEnterCount(e) {
        var t,r=String(e),n=this.readEnterCounts(),o=this.toInt(null!=(t=n[r])?t:0)+1;
        return n[r]=o,this.writeEnterCounts(n),o
    }
    static readEnterCounts() {
        try{
            var e=n.getItem(_);
            if(!e)return{

            };
            var t=JSON.parse(e);
            return t&&"object"==typeof t?t:{

            }
        }catch(e){
            return{

            }
        }
    }
    static writeEnterCounts(e) {
        try{
            n.setItem(_,JSON.stringify(e))
        }catch(e){

        }
    }
    static report(e,t) {
        void 0===t&&(t={

        });
        try{
            if(s.isBusinessActionBlocked())return;
            var r=this.compactParams(t),n="undefined"!=typeof tt,o=n?tt.reportAnalytics:void 0;
            if(!o)return void this.debugReport("skipped",e,r,{
                reason:n?"reportAnalytics_unavailable":"tt_unavailable",hasTt:n,hasReportAnalytics:!1
            });
            try{
                this.debugReport("sending",e,r,{
                    hasTt:n,hasReportAnalytics:!0
                }),o.call(tt,e,r),this.debugReport("sent",e,r)
            }catch(t){
                console.warn("[DouyinThAnalytics] report failed: "+e,t),this.debugReport("failed",e,r,{
                    error:this.formatDebugError(t)
                })
            }
        }catch(t){
            console.warn("[DouyinThAnalytics] report failed before send: "+e,t)
        }
    }
    static compactParams(e) {
        for(var t={

        },r=0,n=Object.keys(e); r<n.length;
        r++){
            var o=n[r],i=e[o];
            void 0!==i&&(t[o]="number"==typeof i?this.toNumber(i):i)
        }return t
    }
    static debugReport(e,t,r,n) {

    }
    static formatDebugError(e) {
        if(e instanceof Error)return e.message;
        if("string"==typeof e)return e;
        try{
            return JSON.stringify(e)
        }catch(e){
            return"unknown_error"
        }
    }
    static toInt(e) {
        var t=Math.floor(Number(e)||0);
        return Number.isFinite(t)?t:0
    }
    static toPositiveInt(e) {
        var t=Math.floor(Number(e));
        return Number.isFinite(t)&&t>0?t:void 0
    }
    static toOptionalInt(e) {
        if(null!=e&&""!==e){
            var t=Math.floor(Number(e));
            return Number.isFinite(t)?t:void 0
        }
    }
    static toNumber(e) {
        var t=Number(e);
        return Number.isFinite(t)?Math.round(100*t)/100:0
    }
    static toOptionalNumber(e) {
        if(null!=e&&""!==e){
            var t=Number(e);
            return Number.isFinite(t)?Math.round(100*t)/100:void 0
        }
    }
}

const e = DouyinThAnalytics;

DouyinThAnalytics.FUNCTIONS=E,DouyinThAnalytics.EXIT_TYPES=T,DouyinThAnalytics.currentLevel=null,DouyinThAnalytics.lastLevelContext=null,DouyinThAnalytics.currentTutorialStartedAtMs=0

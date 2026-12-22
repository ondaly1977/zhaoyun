// @ts-nocheck
// 逆向生成自 chunks:///_virtual/WechatIaaEventTracker.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { PlatformAccountService } from './PlatformAccountService';
import { WechatAmsService } from './WechatAmsService';
import { GameLocalStorage } from './GameLocalStorage';
import { WECHAT_IAA_REWARDED_PLACEMENT_CODES } from './WechatIaaTrackingConfig';

const t = extendsHelper;
const r = cclegacy;
const n = PlatformAccountService;
const a = WechatAmsService;
const i = GameLocalStorage;
const o = WECHAT_IAA_REWARDED_PLACEMENT_CODES;

var l = {LOAD_FINISH:"LOAD_FINISH",TUTORIAL_START:"TUTORIAL_START",TUTORIAL_FINISH:"TUTORIAL_FINISH",LEVEL_ENTER:"LEVEL_ENTER",LEVEL_EXIT:"LEVEL_EXIT",LEVEL_LOSE:"LEVEL_LOSE",LEVEL_PASS:"LEVEL_PASS",AD_PLACEMENT_SHOW:"AD_PLACEMENT_SHOW",AD_CLICK:"AD_CLICK",AD_VIDEO_FINISH:"AD_VIDEO_FINISH",AD_IMPRESSION:"AD_IMPRESSION"};
var c = o;
var s = Object.freeze({interstitial:2,grid:3,banner:4});
var u = "cdyyg_ams_tutorial_eligible_v1";
var d = "cdyyg_ams_tutorial_started_v1";
var v = "cdyyg_ams_tutorial_finished_v1";
var m = "cdyyg_ams_tutorial_finish_pending_v1";

export const WECHAT_IAA_MANUAL_EVENTS = {LOAD_FINISH:"LOAD_FINISH",TUTORIAL_START:"TUTORIAL_START",TUTORIAL_FINISH:"TUTORIAL_FINISH",LEVEL_ENTER:"LEVEL_ENTER",LEVEL_EXIT:"LEVEL_EXIT",LEVEL_LOSE:"LEVEL_LOSE",LEVEL_PASS:"LEVEL_PASS",AD_PLACEMENT_SHOW:"AD_PLACEMENT_SHOW",AD_CLICK:"AD_CLICK",AD_VIDEO_FINISH:"AD_VIDEO_FINISH",AD_IMPRESSION:"AD_IMPRESSION"};

export class WechatIaaEventTracker {
    [key: string]: any;
    static [key: string]: any;
    static configureTutorialLifecycle(e) {
        var t=this;
        this.isWechatRuntime()&&(e&&!this.hasTutorialLifecycleMarker()&&this.writeTutorialMarker(u),this.tutorialIdentityBoundDisposer||(this.tutorialIdentityBoundDisposer=a.onOpenIdBound((function(){
            t.tutorialIdentityBound=!0,t.reportTutorialStart(),t.readTutorialMarker(m)&&t.reportTutorialFinish()
        }))))
    }
    static configureRewardedPlacementCodes(e) {
        var r=this,n=t({

        },c);
        e&&Object.keys(e).forEach((function(t){
            var a=t.trim(),i=e[t];
            a&&r.isPositiveInteger(i)?n[a]=i:console.warn("[WechatIaaEventTracker] Ignored invalid rewarded placement code.",{
                placement:t,code:i
            })
        })),this.rewardedPlacementCodes=n,this.warnedUnmappedPlacementKeys.clear()
    }
    static reportLoadFinish() {
        var e=this;
        this.safely("reportLoadFinish",(function(){
            e.emit(l.LOAD_FINISH)
        }))
    }
    static reportTutorialStart() {
        var e=this;
        this.safely("reportTutorialStart",(function(){
            e.isWechatRuntime()&&e.readTutorialMarker(u)&&!e.readTutorialMarker(d)&&!e.readTutorialMarker(v)&&e.tutorialIdentityBound&&("accepted"===a.track(l.TUTORIAL_START,{
                first:!0
            })&&e.writeTutorialMarker(d))
        }))
    }
    static reportTutorialFinish() {
        var e=this;
        this.safely("reportTutorialFinish",(function(){
            if(e.isWechatRuntime()&&e.readTutorialMarker(u)&&!e.readTutorialMarker(v))if(e.readTutorialMarker(d)&&e.tutorialIdentityBound){
                if("accepted"===a.reportTutorialFinish())return e.writeTutorialMarker(v),void e.clearTutorialMarker(m);
                e.writeTutorialMarker(m)
            }else e.writeTutorialMarker(m)
        }))
    }
    static reportLevelEnter(e,t) {
        var r=this;
        this.safely("reportLevelEnter",(function(){
            if(r.isWechatRuntime()){
                var n=r.normalizeLevelContext(e);
                if(n){
                    r.activeLevel&&console.warn("[WechatIaaEventTracker] Replacing an unfinished active level session.",{
                        previousLevelId:r.activeLevel.context.levelId,nextLevelId:n.levelId
                    }),r.activeLevel={
                        context:n,startedAtMs:Date.now(),completedRewardedAdCount:0,itemCounts:new Map
                    };
                    var a=r.toLevelEnterParams(n),i=t?r.createLevelEnterEnricher(n,a,t):void 0;
                    r.emit(l.LEVEL_ENTER,a,i)
                }else r.warnInvalidLevelContext("LEVEL_ENTER",e)
            }
        }))
    }
    static reportLevelExit(e) {
        void 0===e&&(e={

        }),this.completeActiveLevel(l.LEVEL_EXIT,e)
    }
    static reportLevelResult(e,t) {
        void 0===t&&(t={

        });
        var r="pass"===e?l.LEVEL_PASS:l.LEVEL_LOSE;
        this.completeActiveLevel(r,t)
    }
    static recordLevelItemUse(e,t) {
        var r=this;
        void 0===t&&(t=1),this.safely("recordLevelItemUse",(function(){
            var n;
            if(r.isWechatRuntime()&&r.activeLevel)if(r.isNonNegativeInteger(e)&&r.isPositiveInteger(t)){
                var a=null!=(n=r.activeLevel.itemCounts.get(e))?n:0;
                r.activeLevel.itemCounts.set(e,a+t)
            }else console.warn("[WechatIaaEventTracker] Ignored invalid level item usage.",{
                itemType:e,amount:t
            })
        }))
    }
    static reportRewardedPlacementVisible(e) {
        this.reportRewardedPlacementEvent(l.AD_PLACEMENT_SHOW,e,!1)
    }
    static reportRewardedPlacementClick(e) {
        this.reportRewardedPlacementEvent(l.AD_CLICK,e,!1)
    }
    static reportRewardedVideoFinish(e) {
        this.reportRewardedPlacementEvent(l.AD_VIDEO_FINISH,e,!0)
    }
    static reportNonRewardedAdImpression(e) {
        var t=this;
        this.safely("reportNonRewardedAdImpression",(function(){
            t.emit(l.AD_IMPRESSION,{
                ad_type:s[e]
            })
        }))
    }
    static resetRuntimeStateForTest() {
        var e;
        this.activeLevel=null,this.rewardedPlacementCodes=t({

        },c),this.warnedUnmappedPlacementKeys.clear(),this.tutorialIdentityBound=!1,null==(e=this.tutorialIdentityBoundDisposer)||e.call(this),this.tutorialIdentityBoundDisposer=null
    }
    static completeActiveLevel(e,t) {
        var r=this;
        this.safely("completeActiveLevel:"+e,(function(){
            if(r.isWechatRuntime()){
                var n=r.activeLevel;
                if(n){
                    var a=r.mergeLevelContext(n.context,t);
                    if(!a)return r.warnInvalidLevelContext(e,t),void(r.activeLevel=null);
                    var i=r.toLevelEndParams(n,a,t.durationSeconds);
                    r.activeLevel=null,r.emit(e,i)
                }else console.warn("[WechatIaaEventTracker] Ignored "+e+"; no active level session.")
            }
        }))
    }
    static reportRewardedPlacementEvent(e,t,r) {
        var n=this;
        this.safely("reportRewardedPlacementEvent:"+e,(function(){
            if(n.isWechatRuntime()){
                r&&n.activeLevel&&(n.activeLevel.completedRewardedAdCount+=1);
                var a=n.resolveRewardedPlacementCode(t);
                null!==a&&n.emit(e,{
                    ad_placement_name:a
                })
            }
        }))
    }
    static hasTutorialLifecycleMarker() {
        return this.readTutorialMarker(u)||this.readTutorialMarker(d)||this.readTutorialMarker(v)||this.readTutorialMarker(m)
    }
    static readTutorialMarker(e) {
        try{
            return"1"===i.getItem(e)
        }catch(e){
            return!1
        }
    }
    static writeTutorialMarker(e) {
        try{
            i.setItem(e,"1")
        }catch(e){
            console.warn("[WechatIaaEventTracker] Failed to persist Tencent tutorial-funnel state.",e)
        }
    }
    static clearTutorialMarker(e) {
        try{
            i.removeItem(e)
        }catch(e){
            console.warn("[WechatIaaEventTracker] Failed to clear Tencent tutorial-funnel state.",e)
        }
    }
    static emit(e,t,r) {
        if(void 0===t&&(t={

        }),this.isWechatRuntime()){
            var n=a;
            null==n.track||n.track(e,t,r)
        }
    }
    static createLevelEnterEnricher(e,r,n) {
        var a=this;
        return function(){
            var i,o=n();
            if(!o)return r;
            var l=a.normalizeLevelContext(t({

            },e,o,{
                levelId:null!=(i=o.levelId)?i:e.levelId
            }));
            return l?a.toLevelEnterParams(l):r
        }
    }
    static toLevelEnterParams(e) {
        var t={
            level_id:e.levelId
        };
        return this.assignLevelSharedParams(t,e),e.enterLevelName&&(t.enter_level_name=e.enterLevelName),t
    }
    static toLevelEndParams(e,t,r) {
        var n={
            level_id:t.levelId,ad_cnt:e.completedRewardedAdCount,duration:this.normalizeDurationSeconds(r,e.startedAtMs)
        };
        this.assignLevelSharedParams(n,t);
        var a=this.toItemParam(e.itemCounts);
        return a.length>0&&(n.items=a),n
    }
    static assignLevelSharedParams(e,t) {
        void 0!==t.enterLevelId&&(e.enter_level_id=t.enterLevelId),t.gameMode&&(e.game_mode=t.gameMode),void 0!==t.levelValue&&(e.level_value=t.levelValue),void 0!==t.chapterId&&(e.chapter_id=t.chapterId),void 0!==t.coinAmount&&(e.coin_amount=t.coinAmount),void 0!==t.staminaValue&&(e.stamina_value=t.staminaValue)
    }
    static mergeLevelContext(e,r) {
        var n;
        return this.normalizeLevelContext(t({

        },e,r,{
            levelId:null!=(n=r.levelId)?n:e.levelId
        }))
    }
    static normalizeLevelContext(e) {
        if(!this.isPositiveInteger(e.levelId))return null;
        var t={
            levelId:e.levelId
        },r=this.normalizeEnterLevelId(e.enterLevelId);
        void 0!==r&&(t.enterLevelId=r);
        var n=this.normalizeText(e.enterLevelName);
        n&&(t.enterLevelName=n);
        var a=this.normalizeNonNegativeInteger(e.staminaValue);
        void 0!==a&&(t.staminaValue=a);
        var i=this.normalizeNonNegativeInteger(e.levelValue);
        void 0!==i&&(t.levelValue=i);
        var o=this.normalizeText(e.gameMode);
        o&&(t.gameMode=o);
        var l=this.normalizeNonNegativeInteger(e.chapterId);
        void 0!==l&&(t.chapterId=l);
        var c=this.normalizeCoinAmount(e.coinAmount);
        return void 0!==c&&(t.coinAmount=c),t
    }
    static toItemParam(e) {
        var t=this;
        return Array.from(e.entries()).filter((function(e){
            var r=e[0],n=e[1];
            return t.isNonNegativeInteger(r)&&t.isPositiveInteger(n)
        })).sort((function(e,t){
            return e[0]-t[0]
        })).map((function(e){
            return"{item_type:"+e[0]+",item_num:"+e[1]+"}"
        }))
    }
    static resolveRewardedPlacementCode(e) {
        var t="string"==typeof e?e.trim():"",r=t?this.rewardedPlacementCodes[t]:void 0;
        if(this.isPositiveInteger(r))return r;
        var n=t||"<empty>";
        return this.warnedUnmappedPlacementKeys.has(n)||(this.warnedUnmappedPlacementKeys.add(n),console.warn("[WechatIaaEventTracker] Skipped rewarded-ad event because Tencent ad_placement_name is unmapped.",{
            placement:t||e
        })),null
    }
    static normalizeDurationSeconds(e,t) {
        return"number"==typeof e&&Number.isFinite(e)?Math.max(0,Math.round(e)):Math.max(0,Math.round((Date.now()-t)/1e3))
    }
    static normalizeEnterLevelId(e) {
        if(!("number"!=typeof e||!Number.isFinite(e)||e<0||e>1))return Math.round(100*e)/100
    }
    static normalizeNonNegativeInteger(e) {
        return this.isNonNegativeInteger(e)?e:void 0
    }
    static normalizeCoinAmount(e) {
        if("number"==typeof e&&Number.isFinite(e)&&e>=0)return Math.floor(e)
    }
    static normalizeText(e) {
        if("string"==typeof e)return e.trim()||void 0
    }
    static isPositiveInteger(e) {
        return"number"==typeof e&&Number.isFinite(e)&&Number.isInteger(e)&&e>0
    }
    static isNonNegativeInteger(e) {
        return"number"==typeof e&&Number.isFinite(e)&&Number.isInteger(e)&&e>=0
    }
    static isWechatRuntime() {
        try{
            return"wechat"===n.getPlatformName()
        }catch(e){
            return!1
        }
    }
    static warnInvalidLevelContext(e,t) {
        console.warn("[WechatIaaEventTracker] Skipped "+e+"; a positive integer levelId is required.",t)
    }
    static safely(e,t) {
        try{
            t()
        }catch(t){
            console.warn("[WechatIaaEventTracker] "+e+" failed",t)
        }
    }
}

const e = WechatIaaEventTracker;

WechatIaaEventTracker.activeLevel=null,WechatIaaEventTracker.rewardedPlacementCodes=t({},c),WechatIaaEventTracker.warnedUnmappedPlacementKeys=new Set,WechatIaaEventTracker.tutorialIdentityBound=!1,WechatIaaEventTracker.tutorialIdentityBoundDisposer=null

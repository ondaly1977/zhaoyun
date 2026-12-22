// @ts-nocheck
// 逆向生成自 chunks:///_virtual/DouyinFeedRevisitService.ts（System.register 反编译，局部变量名已混淆）
import { asyncToGenerator, regeneratorRuntime, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { GameLocalStorage } from './GameLocalStorage';
import { DOUYIN_TRACKING_STORAGE_KEYS, ANALYTICS_PARAMS, REALTIME_LOG_TAGS, REALTIME_LOG_MESSAGES } from './AnalyticsKeys';
import { getDouyinFeedRevisitContentId } from './DouyinCustomerAcquisitionFlow';
import { DirectPlayActivationService } from './DirectPlayActivationService';
import { PlatformSDK } from './PlatformSDK';
import { EIGHTY_ONE_TRIAL_CHAPTER_ID } from './BattleModeConstants';

const t = asyncToGenerator;
const r = regeneratorRuntime;
const i = extendsHelper;
const n = cclegacy;
const s = GameLocalStorage;
const a = DOUYIN_TRACKING_STORAGE_KEYS;
const c = ANALYTICS_PARAMS;
const u = REALTIME_LOG_TAGS;
const o = REALTIME_LOG_MESSAGES;
const l = getDouyinFeedRevisitContentId;
const S = DirectPlayActivationService;
const h = PlatformSDK;
const b = EIGHTY_ONE_TRIAL_CHAPTER_ID;

var E = 864e5;
var f = a.FEED_REVISIT_SUBSCRIBE_RETRY_AT;
var d = a.FEED_REVISIT_LAST_STORE_AT;
var R = c;
var F = u;
var D = o;
var I = {allScene:!0,type:"play"};

function p(e,t,r){return new Promise((function(i){var n=!1,s=setTimeout((function(){n||(n=!0,i(r))}),t);e.then((function(e){n||(n=!0,clearTimeout(s),i(e))}),(function(){n||(n=!0,clearTimeout(s),i(r))}))}))}

export class DouyinFeedRevisitService {
    [key: string]: any;
    static [key: string]: any;
    static resetRuntimeStateForTest() {
        this.subscribeInFlight=!1,this.checkInFlight=!1,this.storeInFlight=!1,this.cachedSubscribed=null,this.lastStoreAtMs=null
    }
    static prefetchSubscribeStatusOnBattleEnter() {
        var e=this;
        this.canUseFeedApis()&&!this.checkInFlight&&(this.checkInFlight=!0,this.refreshSubscribeStatus().catch((function(){

        })).finally((function(){
            e.checkInFlight=!1
        })))
    }
    static syncSubscribeOnRewardClaim(_a0) {
        var e=t(r().mark((function e(t){
            var i,n,s,a,c,u;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(this.canUseFeedApis()&&this.isOfficialEightyOneTrialClaim(t)){
                        e.next=2;
                        break
                    }return e.abrupt("return");
                    case 2:if(!0!==this.cachedSubscribed){
                        e.next=6;
                        break
                    }return this.clearSubscribeRetryAt(),this.storeFeedDataIfEligible("reward_claim_subscribed"),e.abrupt("return");
                    case 6:if(!this.subscribeInFlight&&!this.isSubscribeRetryCoolingDown()){
                        e.next=8;
                        break
                    }return e.abrupt("return");
                    case 8:return this.subscribeInFlight=!0,i=l(),e.prev=10,e.next=13,p(h.requestFeedSubscribe({
                        allScene:!0,type:"play"
                    }),2e3,{
                        success:!1,reason:"timeout"
                    });
                    case 13:if((s=e.sent).success){
                        e.next=18;
                        break
                    }return this.writeSubscribeRetryAt(Date.now()+E),h.logRealtime("warn",F.FEED,D.FEED_REVISIT_SUBSCRIBE_REJECTED,((c={

                    })[R.CONTENT_ID]=i,c[R.SCENE]=2,c[R.REASON]=null!=(a=s.reason)?a:"unknown",c)),e.abrupt("return");
                    case 18:this.cachedSubscribed=!0,this.clearSubscribeRetryAt(),h.logRealtime("info",F.FEED,D.FEED_REVISIT_SUBSCRIBE_SUCCESS,((n={

                    })[R.CONTENT_ID]=i,n[R.SCENE]=2,n)),this.storeFeedDataIfEligible("reward_claim_subscribe"),e.next=28;
                    break;
                    case 24:e.prev=24,e.t0=e.catch(10),this.writeSubscribeRetryAt(Date.now()+E),h.logRealtime("warn",F.FEED,D.FEED_REVISIT_SUBSCRIBE_THREW,((u={

                    })[R.CONTENT_ID]=i,u[R.SCENE]=2,u[R.REASON]=e.t0 instanceof Error?e.t0.message:"unknown",u));
                    case 28:return e.prev=28,this.subscribeInFlight=!1,e.finish(28);
                    case 31:case"end":return e.stop()
                }
            }),e,this,[[10,24,28,31]])
        })));

        return e.apply(this,arguments)
    }
    static storeFeedDataIfSubscribed(e) {
        void 0===e&&(e="enter_game"),this.canUseFeedApis()&&!1!==this.cachedSubscribed&&(!0!==this.cachedSubscribed&&this.getLastStoreAtMs()<=0||this.storeFeedDataIfEligible(e))
    }
    static storeFeedDataIfEligible(e) {
        this.storeRevisitFeedData(e)
    }
    static refreshSubscribeStatus() {
        var e=t(r().mark((function e(){
            var t;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.next=2,p(h.checkFeedSubscribeStatus(i({

                    },I)),8e3,{
                        supported:!1,subscribed:!1,reason:"timeout"
                    });
                    case 2:if(!0===(t=e.sent).supported){
                        e.next=5;
                        break
                    }return e.abrupt("return");
                    case 5:this.cachedSubscribed=!0===t.subscribed,this.cachedSubscribed&&(this.clearSubscribeRetryAt(),this.storeFeedDataIfEligible("battle_enter_subscribed"));
                    case 7:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static storeRevisitFeedData(_a0) {
        var e=t(r().mark((function e(t){
            var i,n,s,a,c,u,o;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(this.canStoreFeedData()&&!this.storeInFlight){
                        e.next=2;
                        break
                    }return e.abrupt("return",!1);
                    case 2:if(!this.isStoreIntervalCoolingDown()){
                        e.next=4;
                        break
                    }return e.abrupt("return",!0);
                    case 4:return this.storeInFlight=!0,i=l(),n=Date.now()+6e4,e.prev=7,e.next=10,h.storeFeedData({
                        scene:2,contentID:i,leftValue:"timeStampMs",operator:">=",rightValue:""+n,status:1,extra:"extra"
                    });
                    case 10:if(!(c=e.sent).success){
                        e.next=15;
                        break
                    }return this.writeLastStoreAt(Date.now()),h.logRealtime("info",F.FEED,D.FEED_REVISIT_REPORT_SUCCESS,((u={

                    })[R.CONTENT_ID]=i,u[R.SCENE]=2,u[R.READY_AT_MS]=n,u[R.SOURCE]=t,u)),e.abrupt("return",!0);
                    case 15:return h.logRealtime("warn",F.FEED,D.FEED_REVISIT_REPORT_FAILED,((a={

                    })[R.CONTENT_ID]=i,a[R.SCENE]=2,a[R.READY_AT_MS]=n,a[R.SOURCE]=t,a[R.REASON]=null!=(s=c.reason)?s:"unknown",a)),e.abrupt("return",!1);
                    case 19:return e.prev=19,e.t0=e.catch(7),h.logRealtime("warn",F.FEED,D.FEED_REVISIT_REPORT_THREW,((o={

                    })[R.CONTENT_ID]=i,o[R.SCENE]=2,o[R.SOURCE]=t,o[R.REASON]=e.t0 instanceof Error?e.t0.message:"unknown",o)),e.abrupt("return",!1);
                    case 23:return e.prev=23,this.storeInFlight=!1,e.finish(23);
                    case 26:case"end":return e.stop()
                }
            }),e,this,[[7,19,23,26]])
        })));

        return e.apply(this,arguments)
    }
    static canUseFeedApis() {
        if(S.isBusinessActionBlocked())return!1;
        var e=h.getCapabilities();
        return!!e.feedSubscribe&&!!e.feedData
    }
    static canStoreFeedData() {
        return this.canUseFeedApis()&&!!h.getCapabilities().feedData
    }
    static isOfficialEightyOneTrialClaim(e) {
        return"win"===e.result&&(!(e.isTestRun||e.isCreator||e.isHuaguoshan)&&(!e.directPlayPreviewOnly&&!e.preserveMainlineProgress&&e.chapterId===b))
    }
    static isSubscribeRetryCoolingDown() {
        var e=this.readSubscribeRetryAt();
        return null!==e&&Date.now()<e
    }
    static isStoreIntervalCoolingDown() {
        var e=this.getLastStoreAtMs();
        return e>0&&Date.now()-e<36e5
    }
    static getLastStoreAtMs() {
        return null!==this.lastStoreAtMs||(this.lastStoreAtMs=this.readLastStoreAt()),this.lastStoreAtMs
    }
    static readLastStoreAt() {
        try{
            var e=s.getItem(d),t=Number(e);
            if(Number.isFinite(t)&&t>0)return Math.floor(t)
        }catch(e){
            console.warn("[DouyinFeedRevisitService] Failed to read last storeFeedData time.",e)
        }return 0
    }
    static writeLastStoreAt(e) {
        var t=Math.max(0,Math.floor(e));
        this.lastStoreAtMs=t;
        try{
            s.setItem(d,""+t)
        }catch(e){
            console.warn("[DouyinFeedRevisitService] Failed to write last storeFeedData time.",e)
        }
    }
    static readSubscribeRetryAt() {
        try{
            var e=s.getItem(f),t=Number(e);
            if(Number.isFinite(t)&&t>0)return Math.floor(t)
        }catch(e){
            console.warn("[DouyinFeedRevisitService] Failed to read subscribe retry time.",e)
        }return null
    }
    static writeSubscribeRetryAt(e) {
        try{
            s.setItem(f,""+Math.max(0,Math.floor(e)))
        }catch(e){
            console.warn("[DouyinFeedRevisitService] Failed to write subscribe retry time.",e)
        }
    }
    static clearSubscribeRetryAt() {
        try{
            s.removeItem(f)
        }catch(e){
            console.warn("[DouyinFeedRevisitService] Failed to clear subscribe retry time.",e)
        }
    }
}

const e = DouyinFeedRevisitService;

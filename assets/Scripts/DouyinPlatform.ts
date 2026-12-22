// @ts-nocheck
// 逆向生成自 chunks:///_virtual/DouyinPlatform.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose, createClass, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, game } from 'cc';
import { ANALYTICS_EVENTS, ANALYTICS_PARAMS, REALTIME_LOG_TAGS, REALTIME_LOG_MESSAGES, DOUYIN_REPORT_SCENE_IDS, AD_REPORT_VALUES } from './AnalyticsKeys';
import { hasDouyinAdConfig, DOUYIN_PLATFORM_CONFIG, createPartnerSdkPackageConfig, getDouyinShareMaterialConfig, createDouyinPlatformConfig } from './PlatformConfig';
import { DouyinThAnalytics } from './DouyinThAnalytics';
import { PartnerSDKBridge } from './PartnerSDKBridge';
import { scheduleRuntimeDelay } from './RuntimeTimer';
import { getDouyinRuntimeEnvironment } from './DouyinRuntimeEnvironment';

const t = extendsHelper;
const n = createForOfIteratorHelperLoose;
const r = createClass;
const i = asyncToGenerator;
const a = regeneratorRuntime;
const o = cclegacy;
const s = game;
const l = ANALYTICS_EVENTS;
const u = ANALYTICS_PARAMS;
const d = REALTIME_LOG_TAGS;
const c = REALTIME_LOG_MESSAGES;
const f = DOUYIN_REPORT_SCENE_IDS;
const E = AD_REPORT_VALUES;
const h = hasDouyinAdConfig;
const S = DOUYIN_PLATFORM_CONFIG;
const _ = createPartnerSdkPackageConfig;
const p = getDouyinShareMaterialConfig;
const A = createDouyinPlatformConfig;
const I = DouyinThAnalytics;
const m = PartnerSDKBridge;
const D = scheduleRuntimeDelay;
const v = getDouyinRuntimeEnvironment;

var P = new Set(["021036","101036","181036","261036"]);
var R = l;
var g = u;
var T = d;
var C = c;
var y = f;
var w = E;

export class DouyinPlatform {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        var e=this;
        this.name="douyin",this.launchInfo={

        },this.runtimeAppId=null,this.lastInterstitialAt=0,this.preloadedRewardedAds=new Map,this.preloadingRewardedAdUnitIds=new Set,this.interstitialAd=null,this.realtimeLogger=null,this.bridge=new m,this.partnerSdkConfig=_("douyin",S.appId),this.platformConfig=S,this.shareMaterialConfig=p(S.appId),this.feedLaunchInfo={
            isFeedDirect:!1,channel:"unknown",status:"unknown"
        },this.feedStatusListenerInstalled=!1,this.reportedFeedActiveKey=null,this.directPlayActivated=!1,this.directPlayAbandoned=!1,this.partnerServicesStarted=!1,this.runtimeEnvironment=v(),this.memoryWarningListenerInstalled=!1,this.lastMemoryWarningGcAt=0,this.feedDirectStatusHandlers=new Set,this.feedStatusChangeHandler=function(t){
            e.handleFeedStatusChange(t)
        },this.memoryWarningHandler=function(t){
            var n;
            e.logRealtime("warn","memory","memory warning received",{
                level:null==t?void 0:t.level,runtime_platform:null==(n=e.runtimeEnvironment.systemInfo)?void 0:n.platform
            });
            var r=Date.now();
            r-e.lastMemoryWarningGcAt<3e4||(e.lastMemoryWarningGcAt=r,e.triggerGC("memory_warning"))
        }
    }
    static isAvailable() {
        return"undefined"!=typeof tt
    }
    init() {
        var e=i(a().mark((function e(){
            var t,n,r,i,o,s,l,u,d,c,f,E,S,I,m,D,v,P,R,y=this;
            return a().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:this.realtimeLogger=null!=(t=this.safeCall("getRealtimeLogManager",(function(){
                        var e;
                        return null==(e=tt)||null==e.getRealtimeLogManager?void 0:e.getRealtimeLogManager()
                    })))?t:null,null==(n=this.realtimeLogger)||null==n.setFilterMsg||n.setFilterMsg("cdyyg"),this.runtimeAppId=this.getRuntimeAppId(),P=this.resolveConfigAppId(this.runtimeAppId),this.platformConfig=A(P),this.partnerSdkConfig=_("douyin",P),this.shareMaterialConfig=p(P),this.installPartnerSdkConfig(),this.launchInfo=this.normalizeLaunchInfo(this.safeCall("getLaunchOptionsSync",(function(){
                        var e;
                        return null==(e=tt)||null==e.getLaunchOptionsSync?void 0:e.getLaunchOptionsSync()
                    }))),this.refreshFeedLaunchInfo(),this.bridge.setActivationAllowed(!this.isDirectPlayPending()),this.reportFeedPrelaunchIfNeeded("init"),this.installFeedStatusListener(),this.installMemoryWarningListener(),this.installDefaultShareMenu(),null==(r=tt)||null==r.onShow||r.onShow((function(e){
                        var t;
                        y.launchInfo=y.normalizeLaunchInfo(e),y.refreshFeedLaunchInfo(),y.reportFeedPrelaunchIfNeeded("onShow"),y.installFeedStatusListener(),y.logRealtime("info",T.LIFECYCLE,C.ON_SHOW,((t={

                        })[g.SCENE]=y.launchInfo.scene,t[g.FROM_SIDEBAR]=y.isFromSidebar(),t[g.IS_FEED_DIRECT]=y.feedLaunchInfo.isFeedDirect?1:0,t[g.FEED_CHANNEL]=y.feedLaunchInfo.channel,t))
                    })),R=this.getPerformanceMode(),this.logRealtime("info",T.STARTUP,"runtime environment",{
                        open_harmony:this.runtimeEnvironment.isOpenHarmony?1:0,platform:null!=(i=null==(o=this.runtimeEnvironment.systemInfo)?void 0:o.platform)?i:"unknown",system:null!=(s=null==(l=this.runtimeEnvironment.systemInfo)?void 0:l.system)?s:"unknown",model:null!=(u=null==(d=this.runtimeEnvironment.systemInfo)?void 0:d.model)?u:"unknown",brand:null!=(c=null==(f=this.runtimeEnvironment.systemInfo)?void 0:f.brand)?c:"unknown",client:null!=(E=null==(S=this.runtimeEnvironment.systemInfo)?void 0:S.version)?E:"unknown",sdk:null!=(I=null==(m=this.runtimeEnvironment.systemInfo)?void 0:m.SDKVersion)?I:"unknown"
                    }),this.logRealtime("info",T.STARTUP,C.INIT,((v={

                    })[g.SCENE]=this.launchInfo.scene,v[g.IS_FEED_DIRECT]=this.feedLaunchInfo.isFeedDirect?1:0,v[g.FEED_CHANNEL]=this.feedLaunchInfo.channel,v[g.FEED_GAME_SCENE]=this.feedLaunchInfo.feedGameScene,v[g.FEED_GAME_CONTENT_ID]=this.feedLaunchInfo.feedGameContentId,v[g.APP_ID]=this.platformConfig.appId,v[g.RUNTIME_APP_ID]=null!=(D=this.runtimeAppId)?D:"unknown",v[g.FALLBACK_APP_ID]=P!==this.runtimeAppId?P:"",v[g.APP_CONFIGURED]=h(P)?1:0,v[g.CHANNEL_ID]=this.partnerSdkConfig.channelId,v[g.GAME_ID]=this.partnerSdkConfig.gameId,v[g.HIGH_PERFORMANCE]=R.highPerformance?1:0,v[g.HIGH_PERFORMANCE_PLUS]=R.highPerformancePlus?1:0,v)),this.startPartnerServicesOnce();
                    case 20:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    getLaunchInfo() {
        return this.launchInfo
    }
    getFeedLaunchInfo() {
        return t({

        },this.feedLaunchInfo)
    }
    onFeedDirectStatusChange(e) {
        var t=this;
        return this.feedDirectStatusHandlers.add(e),e(this.getFeedLaunchInfo()),function(){
            t.feedDirectStatusHandlers.delete(e)
        }
    }
    checkOfficialAccountFollowState() {
        var e;
        return this.runtimeEnvironment.isOpenHarmony?Promise.resolve({
            supported:!1,followed:null,reason:"openharmony_unsupported"
        }):null!=(e=tt)&&e.checkFollowAwemeState?new Promise((function(e){
            try{
                null==tt.checkFollowAwemeState||tt.checkFollowAwemeState({
                    success:function(t){
                        var n="boolean"==typeof t.hasFollowed?t.hasFollowed:null;
                        e({
                            supported:!0,followed:n,reason:null===n?"missing_follow_state":void 0,raw:t
                        })
                    },fail:function(t){
                        var n;
                        e({
                            supported:!0,followed:null,reason:null!=(n=t.errMsg)?n:"check_failed",raw:t
                        })
                    }
                })
            }catch(t){
                e({
                    supported:!0,followed:null,reason:"check_threw",raw:t
                })
            }
        })):Promise.resolve({
            supported:!1,followed:null,reason:"api_unavailable"
        })
    }
    openOfficialAccountProfile() {
        var e;
        return this.runtimeEnvironment.isOpenHarmony?Promise.resolve(!1):null!=(e=tt)&&e.openAwemeUserProfile?new Promise((function(e){
            try{
                null==tt.openAwemeUserProfile||tt.openAwemeUserProfile({
                    success:function(){
                        return e(!0)
                    },fail:function(){
                        return e(!1)
                    }
                })
            }catch(t){
                e(!1)
            }
        })):Promise.resolve(!1)
    }
    isFromSidebar() {
        var e=this.launchInfo.scene;
        return!!e&&P.has(e)
    }
    setPreferredFramesPerSecond(e,t) {
        var n;
        void 0===t&&(t="unspecified");
        var r=Math.max(1,Math.floor(e));
        if(this.runtimeEnvironment.isOpenHarmony)try{
            var i;
            s.frameRate=r,this.logRealtime("info",T.FPS,"engine frame rate set",((i={

            })[g.FPS]=r,i[g.REASON]=t,i.runtime_platform="openHarmony",i))
        }catch(e){
            var a;
            console.warn("[DouyinPlatform] engine frame rate fallback failed",e),this.logRealtime("warn",T.FPS,"engine frame rate fallback failed",((a={

            })[g.FPS]=r,a[g.REASON]=t,a))
        }else if(null!=(n=tt)&&n.setPreferredFramesPerSecond)try{
            var o;
            tt.setPreferredFramesPerSecond(r),this.logRealtime("info",T.FPS,C.PREFERRED_FPS_SET,((o={

            })[g.FPS]=r,o[g.REASON]=t,o))
        }catch(e){
            try{
                var l;
                tt.setPreferredFramesPerSecond({
                    fps:r
                }),this.logRealtime("info",T.FPS,C.PREFERRED_FPS_SET_OPTIONS,((l={

                })[g.FPS]=r,l[g.REASON]=t,l))
            }catch(n){
                var u;
                console.warn("[DouyinPlatform] setPreferredFramesPerSecond failed",e,n),this.logRealtime("warn",T.FPS,C.PREFERRED_FPS_FAILED,((u={

                })[g.FPS]=r,u[g.REASON]=t,u))
            }
        }
    }
    reportStartupInteractive(e) {
        var t,n=this;
        if(this.feedLaunchInfo.isFeedDirect&&null!=(t=tt)&&t.reportScene){
            var r=Math.max(0,Math.round(e));
            try{
                var i,a,o,s;
                tt.reportScene({
                    sceneId:y.STARTUP_INTERACTIVE,costTime:r,dimension:(s={

                    },s[g.SCENE]=null!=(i=this.launchInfo.scene)?i:"unknown",s[g.FROM_SIDEBAR]=this.isFromSidebar()?"1":"0",s[g.IS_FEED_DIRECT]=this.feedLaunchInfo.isFeedDirect?"1":"0",s[g.FEED_CHANNEL]=this.feedLaunchInfo.channel,s[g.FEED_GAME_SCENE]=""+(null!=(a=this.feedLaunchInfo.feedGameScene)?a:""),s[g.FEED_GAME_CONTENT_ID]=null!=(o=this.feedLaunchInfo.feedGameContentId)?o:"",s),success:function(){
                        var e;
                        n.logRealtime("info",T.STARTUP,C.STARTUP_INTERACTIVE_REPORTED,((e={

                        })[g.COST_MS]=r,e))
                    },fail:function(e){
                        var t;
                        console.warn("[DouyinPlatform] startup interactive report failed",e),n.logRealtime("warn",T.STARTUP,C.STARTUP_INTERACTIVE_REPORT_FAILED,((t={

                        })[g.COST_MS]=r,t))
                    }
                })
            }catch(e){
                var l;
                console.warn("[DouyinPlatform] reportScene startup interactive threw",e),this.logRealtime("warn",T.STARTUP,C.STARTUP_INTERACTIVE_REPORT_THREW,((l={

                })[g.COST_MS]=r,l))
            }
        }
    }
    setKeepScreenOn(e,t) {
        var n,r=this;
        if(void 0===t&&(t="unspecified"),null!=(n=tt)&&n.setKeepScreenOn)try{
            tt.setKeepScreenOn({
                keepScreenOn:e,success:function(){
                    var n;
                    r.logRealtime("info",T.SCREEN,C.KEEP_SCREEN_ON_SET,((n={

                    })[g.KEEP_SCREEN_ON]=e?1:0,n[g.REASON]=t,n))
                },fail:function(n){
                    var i;
                    console.warn("[DouyinPlatform] setKeepScreenOn failed",n),r.logRealtime("warn",T.SCREEN,C.KEEP_SCREEN_ON_FAILED,((i={

                    })[g.KEEP_SCREEN_ON]=e?1:0,i[g.REASON]=t,i[g.ERR_MSG]="string"==typeof n?n:null==n?void 0:n.errMsg,i[g.ERR_CODE]="string"==typeof n||null==n?void 0:n.errCode,i))
                }
            })
        }catch(n){
            var i;
            console.warn("[DouyinPlatform] setKeepScreenOn threw",n),this.logRealtime("warn",T.SCREEN,C.KEEP_SCREEN_ON_THREW,((i={

            })[g.KEEP_SCREEN_ON]=e?1:0,i[g.REASON]=t,i))
        }
    }
    getWindowInfo() {
        return null
    }
    triggerGC(e) {
        var t;
        if(void 0===e&&(e="unspecified"),null!=(t=tt)&&t.triggerGC)try{
            var n;
            tt.triggerGC(),this.logRealtime("info",T.GC,C.TRIGGER_GC_REQUESTED,((n={

            })[g.REASON]=e,n))
        }catch(t){
            var r;
            console.warn("[DouyinPlatform] triggerGC failed",t),this.logRealtime("warn",T.GC,C.TRIGGER_GC_FAILED,((r={

            })[g.REASON]=e,r))
        }
    }
    logRealtime(e,t,n,r) {
        var i;
        if(void 0===r&&(r={

        }),!this.isDirectPlayPending()){
            var a=this.realtimeLogger;
            if(a){
                var o=null!=(i=a[e])?i:a.log;
                if(o){
                    var s=this.createRealtimeLogPayload(t,n,r);
                    try{
                        o.call(a,s)
                    }catch(e){
                        console.warn("[DouyinPlatform] realtime log failed",e)
                    }
                }
            }
        }
    }
    showRewardedVideo(e) {
        var t,n,r=this;
        if(this.isDirectPlayPending())return Promise.resolve({
            completed:!1,reason:"unavailable"
        });
        var i,a,o,s,l=this.platformConfig.ads.rewardedVideoAdUnitIds[e];
        if(!l)return console.warn("[DouyinPlatform] Missing rewarded video adUnitId: "+e,((a={

        })[g.APP_ID]=this.platformConfig.appId,a[g.RUNTIME_APP_ID]=null!=(i=this.runtimeAppId)?i:"unknown",a[g.PLACEMENT]=e,a)),this.logRealtime("warn",T.AD,C.MISSING_REWARDED_AD_UNIT,((s={

        })[g.APP_ID]=this.platformConfig.appId,s[g.RUNTIME_APP_ID]=null!=(o=this.runtimeAppId)?o:"unknown",s[g.PLACEMENT]=e,s)),Promise.resolve({
            completed:!1,reason:"unavailable"
        });
        var u=this.takeRewardedAd(e,l);
        return u?(this.bridge.reportAdEvent(((t={

        })[g.AD_UNIT_ID]=l,t[g.AD_TYPE]=w.TYPE_REWARD,t[g.AD_ACTIVITY]=w.ACTIVITY_SHOW,t[g.AD_OPPORTUNITY]=e,t)),this.logRealtime("info",T.AD,C.SHOW_REWARDED_REQUEST,((n={

        })[g.APP_ID]=this.platformConfig.appId,n[g.PLACEMENT]=e,n[g.AD_UNIT_ID]=l,n)),new Promise((function(t){
            var n=!1,i=!1,a=!1,o=null,s=function(){
                o&&(o.cancel(),o=null)
            },d=function(t){
                s(),o=D((function(){
                    var a,o,s,u;
                    n||i||(console.warn("[DouyinPlatform] rewarded video open timed out: "+e,((o={

                    })[g.APP_ID]=r.platformConfig.appId,o[g.RUNTIME_APP_ID]=null!=(a=r.runtimeAppId)?a:"unknown",o[g.AD_UNIT_ID]=l,o[g.STAGE]=t,o)),r.logRealtime("warn",T.AD,C.REWARDED_OPEN_TIMED_OUT,((u={

                    })[g.APP_ID]=r.platformConfig.appId,u[g.RUNTIME_APP_ID]=null!=(s=r.runtimeAppId)?s:"unknown",u[g.PLACEMENT]=e,u[g.AD_UNIT_ID]=l,u[g.STAGE]=t,u)),c({
                        completed:!1,reason:"open_timeout"
                    }))
                }),15)
            },c=function(e){
                n||(n=!0,s(),u.offClose(f),u.offError(E),r.releaseRewardedAd(l,u),t(e))
            },f=function(t){
                var n,i,a,o=!1!==(null==t?void 0:t.isEnded);
                r.bridge.reportAdEvent(((n={

                })[g.AD_UNIT_ID]=l,n[g.AD_TYPE]=w.TYPE_REWARD,n[g.AD_ACTIVITY]=w.ACTIVITY_CLOSE,n[g.AD_OPPORTUNITY]=e,n)),r.logRealtime("info",T.AD,C.REWARDED_VIDEO_CLOSE,((a={

                })[g.APP_ID]=r.platformConfig.appId,a[g.RUNTIME_APP_ID]=null!=(i=r.runtimeAppId)?i:"unknown",a[g.PLACEMENT]=e,a[g.AD_UNIT_ID]=l,a[g.COMPLETED]=o?1:0,a[g.IS_ENDED]=!0===(null==t?void 0:t.isEnded)?1:!1===(null==t?void 0:t.isEnded)?0:-1,a)),o&&I.trackAdComplete(e),c(o?{
                    completed:!0
                }:{
                    completed:!1,reason:"not_completed"
                })
            },E=function(t){
                var n,o,s,u;
                console.warn("[DouyinPlatform] rewarded video error: "+e,((o={

                })[g.APP_ID]=r.platformConfig.appId,o[g.RUNTIME_APP_ID]=null!=(n=r.runtimeAppId)?n:"unknown",o[g.AD_UNIT_ID]=l,o.error=t,o)),r.logRealtime("warn",T.AD,C.REWARDED_VIDEO_ERROR,((u={

                })[g.APP_ID]=r.platformConfig.appId,u[g.RUNTIME_APP_ID]=null!=(s=r.runtimeAppId)?s:"unknown",u[g.PLACEMENT]=e,u[g.AD_UNIT_ID]=l,u[g.ERR_CODE]=null==t?void 0:t.errCode,u[g.ERR_MSG]=null==t?void 0:t.errMsg,u)),i||a?c({
                    completed:!1,reason:"show_failed"
                }):h("on_error",t)
            },h=function(t,o){
                var f,E,h,S;
                if(!n&&!a){
                    a=!0,console.warn("[DouyinPlatform] rewarded video show failed, trying load: "+e,((E={

                    })[g.APP_ID]=r.platformConfig.appId,E[g.RUNTIME_APP_ID]=null!=(f=r.runtimeAppId)?f:"unknown",E[g.AD_UNIT_ID]=l,E[g.REASON]=t,E.error=o,E)),r.logRealtime("warn",T.AD,C.REWARDED_SHOW_FAILED_LOADING,((S={

                    })[g.APP_ID]=r.platformConfig.appId,S[g.RUNTIME_APP_ID]=null!=(h=r.runtimeAppId)?h:"unknown",S[g.PLACEMENT]=e,S[g.AD_UNIT_ID]=l,S[g.REASON]=t,S));
                    try{
                        u.load().then((function(){
                            var t;
                            if(!n)return r.bridge.reportAdEvent(((t={

                            })[g.AD_UNIT_ID]=l,t[g.AD_TYPE]=w.TYPE_REWARD,t[g.AD_ACTIVITY]=w.ACTIVITY_LOAD,t[g.AD_OPPORTUNITY]=e,t)),d("retry_show"),u.show().then((function(){
                                i=!0,I.trackAdShow(e,"rewarded"),s()
                            }))
                        })).catch((function(t){
                            var i,a,o,s;
                            n||(console.warn("[DouyinPlatform] rewarded video load/show failed: "+e,((a={

                            })[g.APP_ID]=r.platformConfig.appId,a[g.RUNTIME_APP_ID]=null!=(i=r.runtimeAppId)?i:"unknown",a[g.AD_UNIT_ID]=l,a.error=t,a)),r.logRealtime("warn",T.AD,C.REWARDED_LOAD_SHOW_FAILED,((s={

                            })[g.APP_ID]=r.platformConfig.appId,s[g.RUNTIME_APP_ID]=null!=(o=r.runtimeAppId)?o:"unknown",s[g.PLACEMENT]=e,s[g.AD_UNIT_ID]=l,s)),c({
                                completed:!1,reason:"load_failed"
                            }))
                        }))
                    }catch(t){
                        var _,p,A,m;
                        console.warn("[DouyinPlatform] rewarded video load threw: "+e,((p={

                        })[g.APP_ID]=r.platformConfig.appId,p[g.RUNTIME_APP_ID]=null!=(_=r.runtimeAppId)?_:"unknown",p[g.AD_UNIT_ID]=l,p.error=t,p)),r.logRealtime("warn",T.AD,C.REWARDED_LOAD_THREW,((m={

                        })[g.APP_ID]=r.platformConfig.appId,m[g.RUNTIME_APP_ID]=null!=(A=r.runtimeAppId)?A:"unknown",m[g.PLACEMENT]=e,m[g.AD_UNIT_ID]=l,m)),c({
                            completed:!1,reason:"api_error"
                        })
                    }
                }
            };
            u.onClose(f),u.onError(E);
            try{
                d("show"),u.show().then((function(){
                    i=!0,I.trackAdShow(e,"rewarded"),s()
                })).catch((function(e){
                    h("show_rejected",e)
                }))
            }catch(t){
                var S,_,p,A;
                console.warn("[DouyinPlatform] rewarded video show threw: "+e,((_={

                })[g.APP_ID]=r.platformConfig.appId,_[g.RUNTIME_APP_ID]=null!=(S=r.runtimeAppId)?S:"unknown",_[g.AD_UNIT_ID]=l,_.error=t,_)),r.logRealtime("warn",T.AD,C.REWARDED_SHOW_THREW,((A={

                })[g.APP_ID]=r.platformConfig.appId,A[g.RUNTIME_APP_ID]=null!=(p=r.runtimeAppId)?p:"unknown",A[g.PLACEMENT]=e,A[g.AD_UNIT_ID]=l,A)),h("show_threw",t)
            }
        }))):Promise.resolve({
            completed:!1,reason:"api_error"
        })
    }
    showInterstitial(_a0) {
        var e=i(a().mark((function e(t){
            var n,r,i,o,s,l,u;
            return a().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!this.isDirectPlayPending()){
                        e.next=2;
                        break
                    }return e.abrupt("return",!1);
                    case 2:if(!((i=Date.now())-this.lastInterstitialAt<9e4)){
                        e.next=5;
                        break
                    }return e.abrupt("return",!1);
                    case 5:if(this.platformConfig.ads.interstitialEnabled){
                        e.next=7;
                        break
                    }return e.abrupt("return",!1);
                    case 7:if((o=this.platformConfig.ads.interstitialAdUnitId)&&null!=(n=tt)&&n.createInterstitialAd){
                        e.next=11;
                        break
                    }return console.warn("[DouyinPlatform] Interstitial unavailable: "+t),e.abrupt("return",!1);
                    case 11:return s=null!=(r=this.interstitialAd)?r:tt.createInterstitialAd({
                        adUnitId:o
                    }),this.interstitialAd=s,this.lastInterstitialAt=i,e.prev=14,this.bridge.reportAdEvent(((l={

                    })[g.AD_UNIT_ID]=o,l[g.AD_TYPE]=w.TYPE_INTERSTITIAL,l[g.AD_ACTIVITY]=w.ACTIVITY_LOAD,l[g.AD_OPPORTUNITY]=t,l)),e.next=18,null==s.load?void 0:s.load();
                    case 18:return this.bridge.reportAdEvent(((u={

                    })[g.AD_UNIT_ID]=o,u[g.AD_TYPE]=w.TYPE_INTERSTITIAL,u[g.AD_ACTIVITY]=w.ACTIVITY_SHOW,u[g.AD_OPPORTUNITY]=t,u)),e.next=21,s.show();
                    case 21:return I.trackAdShow(t,"interstitial"),e.abrupt("return",!0);
                    case 25:return e.prev=25,e.t0=e.catch(14),console.warn("[DouyinPlatform] Interstitial failed: "+t,e.t0),e.abrupt("return",!1);
                    case 29:case"end":return e.stop()
                }
            }),e,this,[[14,25]])
        })));

        return e.apply(this,arguments)
    }
    shareAppMessage(e) {
        var t,n,r,i,a=this;
        if(void 0===e&&(e={

        }),this.runtimeEnvironment.isOpenHarmony)return this.trackEvent(R.SHARE_RESULT,((i={

        })[g.SUCCESS]=!1,i[g.REASON]="openharmony_unsupported",i)),Promise.resolve(!1);
        if(null==(t=tt)||!t.shareAppMessage)return console.warn("[DouyinPlatform] shareAppMessage unavailable."),Promise.resolve(!1);
        var o=this.serializeShareQuery(e.query);
        this.trackEvent(R.SHARE_REQUEST,((n={

        })[g.SOURCE]=null!=o?o:"stamina",n));
        var s=null!=(r=e.templateId)?r:this.resolveDouyinShareTemplateId(o),l=this.bridge.appendShareQuery(o);
        return new Promise((function(t){
            var n=!1,r=function(e){
                n||(n=!0,t(e))
            };
            try{
                var i,o,u;
                tt.shareAppMessage({
                    title:null!=(i=e.title)?i:"四圣试禅心",desc:null!=(o=e.desc)?o:"来试试这局能闯到第几难",imageUrl:e.imageUrl,templateId:s,query:l,success:function(){
                        var e;
                        a.trackEvent(R.SHARE_RESULT,((e={

                        })[g.SUCCESS]=!0,e)),r(!0)
                    },fail:function(e){
                        var t,n;
                        console.warn("[DouyinPlatform] shareAppMessage failed",e),a.trackEvent(R.SHARE_RESULT,((n={

                        })[g.SUCCESS]=!1,n[g.REASON]=null!=(t=null==e?void 0:e.errMsg)?t:"share_failed",n)),r(!1)
                    },complete:function(){
                        return r(!1)
                    }
                }),a.trackEvent(R.SHARE_PANEL_REQUESTED,((u={

                })[g.SUCCESS]=!0,u))
            }catch(e){
                var d;
                console.warn("[DouyinPlatform] shareAppMessage threw",e),a.trackEvent(R.SHARE_RESULT,((d={

                })[g.SUCCESS]=!1,d[g.REASON]="api_error",d)),r(!1)
            }
        }))
    }
    navigateToSidebar() {
        var e,t,n=this;
        return null!=(e=tt)&&e.navigateToScene?(this.trackEvent(R.SIDEBAR_REQUEST),new Promise((function(e){
            var t;
            null==(t=tt)||null==t.navigateToScene||t.navigateToScene({
                scene:"sidebar",success:function(t){
                    var r;
                    n.trackEvent(R.SIDEBAR_RESULT,((r={

                    })[g.SUCCESS]=!0,r)),e(!0)
                },fail:function(t){
                    var r;
                    console.warn("[DouyinPlatform] navigateToSidebar failed",t),n.trackEvent(R.SIDEBAR_RESULT,((r={

                    })[g.SUCCESS]=!1,r[g.REASON]="navigate_failed",r)),e(!1)
                }
            })
        }))):(console.warn("[DouyinPlatform] navigateToScene unavailable."),this.trackEvent(R.SIDEBAR_RESULT,((t={

        })[g.SUCCESS]=!1,t[g.REASON]="api_unavailable",t)),Promise.resolve(!1))
    }
    checkDesktopShortcut() {
        var e,t=this;
        return this.isDirectPlayPending()?Promise.resolve({
            supported:!0,exists:!1,reason:"direct_play_pending"
        }):null!=(e=tt)&&e.addShortcut?tt.checkShortcut?new Promise((function(e){
            try{
                null==tt.checkShortcut||tt.checkShortcut({
                    success:function(n){
                        var r;
                        t.trackEvent(R.DESKTOP_SHORTCUT_CHECK,((r={

                        })[g.SUCCESS]=!0,r[g.EXISTS]=!0===(null==n?void 0:n.exist),r[g.NEED_UPDATE]=!0===(null==n?void 0:n.needUpdate),r)),e({
                            supported:!0,exists:!0===(null==n?void 0:n.exist),needUpdate:!0===(null==n?void 0:n.needUpdate),raw:n
                        })
                    },fail:function(n){
                        var r,i,a;
                        console.warn("[DouyinPlatform] checkShortcut failed",n),t.trackEvent(R.DESKTOP_SHORTCUT_CHECK,((i={

                        })[g.SUCCESS]=!1,i[g.REASON]=null!=(r=null==n?void 0:n.errMsg)?r:"check_failed",i[g.ERR_CODE]=null==n?void 0:n.errCode,i)),e({
                            supported:!0,exists:!1,reason:null!=(a=null==n?void 0:n.errMsg)?a:"check_failed",raw:n
                        })
                    }
                })
            }catch(r){
                var n;
                console.warn("[DouyinPlatform] checkShortcut threw",r),t.trackEvent(R.DESKTOP_SHORTCUT_CHECK,((n={

                })[g.SUCCESS]=!1,n[g.REASON]="api_error",n)),e({
                    supported:!0,exists:!1,reason:"api_error",raw:r
                })
            }
        })):Promise.resolve({
            supported:!0,exists:!1,reason:"check_unavailable"
        }):Promise.resolve({
            supported:!1,exists:!1,reason:"api_unavailable"
        })
    }
    addDesktopShortcut() {
        var e,t,n=this;
        return this.isDirectPlayPending()?Promise.resolve({
            success:!1,reason:"direct_play_pending"
        }):null!=(e=tt)&&e.addShortcut?(this.trackEvent(R.DESKTOP_SHORTCUT_REQUEST),new Promise((function(e){
            try{
                null==tt.addShortcut||tt.addShortcut({
                    success:function(t){
                        var r;
                        n.trackEvent(R.DESKTOP_SHORTCUT_RESULT,((r={

                        })[g.SUCCESS]=!0,r)),e({
                            success:!0,raw:t
                        })
                    },fail:function(t){
                        var r,i;
                        console.warn("[DouyinPlatform] addShortcut failed",t);
                        var a=21500===(null==t?void 0:t.errCode)?"user_gesture_required":null!=(r=null==t?void 0:t.errMsg)?r:"add_failed";
                        n.trackEvent(R.DESKTOP_SHORTCUT_RESULT,((i={

                        })[g.SUCCESS]=!1,i[g.REASON]=a,i[g.ERR_CODE]=null==t?void 0:t.errCode,i)),e({
                            success:!1,reason:a,raw:t
                        })
                    }
                })
            }catch(r){
                var t;
                console.warn("[DouyinPlatform] addShortcut threw",r),n.trackEvent(R.DESKTOP_SHORTCUT_RESULT,((t={

                })[g.SUCCESS]=!1,t[g.REASON]="api_error",t)),e({
                    success:!1,reason:"api_error",raw:r
                })
            }
        }))):(console.warn("[DouyinPlatform] addShortcut unavailable."),this.trackEvent(R.DESKTOP_SHORTCUT_RESULT,((t={

        })[g.SUCCESS]=!1,t[g.REASON]="api_unavailable",t)),Promise.resolve({
            success:!1,reason:"api_unavailable"
        }))
    }
    createGameClubButton(e) {
        return null
    }
    checkFeedSubscribeStatus(e) {
        var n;
        if(void 0===e&&(e={
            allScene:!0
        }),this.runtimeEnvironment.isOpenHarmony)return Promise.resolve({
            supported:!1,subscribed:!1,reason:"openharmony_unsupported"
        });
        if(this.isDirectPlayPending())return Promise.resolve({
            supported:!1,subscribed:!1,reason:"direct_play_pending"
        });
        if(null==(n=tt)||!n.checkFeedSubscribeStatus)return Promise.resolve({
            supported:!1,subscribed:!1,reason:"api_unavailable"
        });
        if(!1!==e.allScene&&!this.supportsFeedAllSceneSubscribe())return Promise.resolve({
            supported:!1,subscribed:!1,reason:"all_scene_unavailable"
        });
        var r=this.normalizeFeedSubscribeOptions(e);
        return new Promise((function(e){
            try{
                null==tt.checkFeedSubscribeStatus||tt.checkFeedSubscribeStatus(t({

                },r,{
                    success:function(t){
                        e({
                            supported:!0,subscribed:!0===(null==t?void 0:t.status),raw:t
                        })
                    },fail:function(t){
                        var n;
                        console.warn("[DouyinPlatform] checkFeedSubscribeStatus failed",t),e({
                            supported:!0,subscribed:!1,reason:null!=(n=null==t?void 0:t.errMsg)?n:"check_failed",raw:t
                        })
                    }
                }))
            }catch(t){
                console.warn("[DouyinPlatform] checkFeedSubscribeStatus threw",t),e({
                    supported:!0,subscribed:!1,reason:"api_error",raw:t
                })
            }
        }))
    }
    requestFeedSubscribe(e) {
        var n,r,i,a=this;
        if(void 0===e&&(e={
            allScene:!0
        }),this.runtimeEnvironment.isOpenHarmony)return Promise.resolve({
            success:!1,reason:"openharmony_unsupported"
        });
        if(this.isDirectPlayPending())return Promise.resolve({
            success:!1,reason:"direct_play_pending"
        });
        if(null==(n=tt)||!n.requestFeedSubscribe)return this.trackEvent(R.FEED_SUBSCRIBE_RESULT,((r={

        })[g.SUCCESS]=!1,r[g.REASON]="api_unavailable",r)),Promise.resolve({
            success:!1,reason:"api_unavailable"
        });
        if(!1!==e.allScene&&!this.supportsFeedAllSceneSubscribe())return this.trackEvent(R.FEED_SUBSCRIBE_RESULT,((i={

        })[g.SUCCESS]=!1,i[g.REASON]="all_scene_unavailable",i)),Promise.resolve({
            success:!1,reason:"all_scene_unavailable"
        });
        var o=this.normalizeFeedSubscribeOptions(e),s=this.createFeedSubscribeAnalyticsParams(o);
        return this.trackEvent(R.FEED_SUBSCRIBE_REQUEST,s),new Promise((function(e){
            try{
                null==tt.requestFeedSubscribe||tt.requestFeedSubscribe(t({

                },o,{
                    success:function(n){
                        var r,i=!0===(null==n?void 0:n.success)||!0===(null==n?void 0:n.status);
                        a.trackEvent(R.FEED_SUBSCRIBE_RESULT,t({

                        },s,((r={

                        })[g.SUCCESS]=i,r))),e({
                            success:i,reason:i?void 0:"rejected",raw:n
                        })
                    },fail:function(n){
                        var r,i,o;
                        console.warn("[DouyinPlatform] requestFeedSubscribe failed",n),a.trackEvent(R.FEED_SUBSCRIBE_RESULT,t({

                        },s,((i={

                        })[g.SUCCESS]=!1,i[g.REASON]=null!=(r=null==n?void 0:n.errMsg)?r:"request_failed",i))),e({
                            success:!1,reason:null!=(o=null==n?void 0:n.errMsg)?o:"request_failed",raw:n
                        })
                    }
                }))
            }catch(r){
                var n;
                console.warn("[DouyinPlatform] requestFeedSubscribe threw",r),a.trackEvent(R.FEED_SUBSCRIBE_RESULT,t({

                },s,((n={

                })[g.SUCCESS]=!1,n[g.REASON]="api_error",n))),e({
                    success:!1,reason:"api_error",raw:r
                })
            }
        }))
    }
    storeFeedData(e) {
        var n,r,i,a=this;
        return this.isDirectPlayPending()?Promise.resolve({
            success:!1,reason:"direct_play_pending"
        }):null!=(n=tt)&&n.storeFeedData?(this.trackEvent(R.FEED_DATA_STORE,((r={

        })[g.SCENE]=e.scene,r[g.CONTENT_ID]=e.contentID,r[g.STATUS]=e.status,r[g.RIGHT_VALUE]=e.rightValue,r)),new Promise((function(n){
            try{
                null==tt.storeFeedData||tt.storeFeedData(t({

                },e,{
                    success:function(t){
                        var r;
                        a.trackEvent(R.FEED_DATA_RESULT,((r={

                        })[g.SCENE]=e.scene,r[g.CONTENT_ID]=e.contentID,r[g.SUCCESS]=!0,r)),n({
                            success:!0,status:null==t?void 0:t.status,extra:null==t?void 0:t.extra,raw:t
                        })
                    },fail:function(t){
                        var r,i,o,s;
                        console.warn("[DouyinPlatform] storeFeedData failed",{
                            options:e,error:t
                        }),a.trackEvent(R.FEED_DATA_RESULT,((o={

                        })[g.SCENE]=e.scene,o[g.CONTENT_ID]=e.contentID,o[g.SUCCESS]=!1,o[g.REASON]=null!=(r=null==t?void 0:t.errMsg)?r:"store_failed",o[g.ERR_CODE]=null!=(i=null==t?void 0:t.errCode)?i:null==t?void 0:t.errNo,o)),n({
                            success:!1,reason:null!=(s=null==t?void 0:t.errMsg)?s:"store_failed",raw:t
                        })
                    }
                }))
            }catch(t){
                var r;
                console.warn("[DouyinPlatform] storeFeedData threw",{
                    options:e,error:t
                }),a.trackEvent(R.FEED_DATA_RESULT,((r={

                })[g.SCENE]=e.scene,r[g.CONTENT_ID]=e.contentID,r[g.SUCCESS]=!1,r[g.REASON]="api_error",r)),n({
                    success:!1,reason:"api_error",raw:t
                })
            }
        }))):(this.trackEvent(R.FEED_DATA_RESULT,((i={

        })[g.SCENE]=e.scene,i[g.CONTENT_ID]=e.contentID,i[g.SUCCESS]=!1,i[g.REASON]="api_unavailable",i)),Promise.resolve({
            success:!1,reason:"api_unavailable"
        }))
    }
    getFeedData(e) {
        var n;
        return this.isDirectPlayPending()?Promise.resolve({
            success:!1,reason:"direct_play_pending"
        }):null!=(n=tt)&&n.getFeedData?new Promise((function(n){
            try{
                null==tt.getFeedData||tt.getFeedData(t({

                },e,{
                    success:function(e){
                        n({
                            success:!0,status:null==e?void 0:e.status,extra:null==e?void 0:e.extra,raw:e
                        })
                    },fail:function(e){
                        var t;
                        console.warn("[DouyinPlatform] getFeedData failed",e),n({
                            success:!1,reason:null!=(t=null==e?void 0:e.errMsg)?t:"query_failed",raw:e
                        })
                    }
                }))
            }catch(e){
                console.warn("[DouyinPlatform] getFeedData threw",e),n({
                    success:!1,reason:"api_error",raw:e
                })
            }
        })):Promise.resolve({
            success:!1,reason:"api_unavailable"
        })
    }
    trackEvent(e,t) {
        if(void 0===t&&(t={

        }),!this.isDirectPlayPending())try{
            var n=this.createFeedAnalyticsParams(t),r="undefined"!=typeof tt,i=r?tt.reportAnalytics:void 0;
            if(!i)return void this.debugReportAnalytics("skipped",e,n,{
                reason:r?"reportAnalytics_unavailable":"tt_unavailable",hasTt:r,hasReportAnalytics:!1
            });
            try{
                this.debugReportAnalytics("sending",e,n,{
                    hasTt:r,hasReportAnalytics:!0
                }),i.call(tt,e,n),this.debugReportAnalytics("sent",e,n)
            }catch(t){
                console.warn("[DouyinPlatform] reportAnalytics failed: "+e,t),this.debugReportAnalytics("failed",e,n,{
                    error:this.formatDebugError(t)
                })
            }
        }catch(t){
            console.warn("[DouyinPlatform] trackEvent failed: "+e,t)
        }
    }
    checkSensitiveText(_a0,_a1) {
        var e=i(a().mark((function e(t,n){
            return a().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return void 0===n&&(n=4),e.abrupt("return",this.bridge.checkSensitiveText(t,n));
                    case 2:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    reportPartnerRoleLevel(e) {
        try{
            this.bridge.reportRoleLevel(e)
        }catch(e){
            console.warn("[DouyinPlatform] partner role level report failed",e)
        }
    }
    takeRewardedAd(e,t) {
        var n=this.preloadedRewardedAds.get(t);
        return n?(this.preloadedRewardedAds.delete(t),n):this.createRewardedAd(e,t)
    }
    createRewardedAd(e,t) {
        var n,r,i,a;
        if(null==(n=tt)||!n.createRewardedVideoAd)return console.warn("[DouyinPlatform] createRewardedVideoAd unavailable."),null;
        try{
            a=tt.createRewardedVideoAd({
                adUnitId:t
            })
        }catch(n){
            var o,s,l,u;
            return console.warn("[DouyinPlatform] createRewardedVideoAd failed.",((s={

            })[g.APP_ID]=this.platformConfig.appId,s[g.RUNTIME_APP_ID]=null!=(o=this.runtimeAppId)?o:"unknown",s[g.PLACEMENT]=e,s[g.AD_UNIT_ID]=t,s.error=n,s)),this.logRealtime("error",T.AD,C.REWARDED_AD_CREATE_FAILED,((u={

            })[g.APP_ID]=this.platformConfig.appId,u[g.RUNTIME_APP_ID]=null!=(l=this.runtimeAppId)?l:"unknown",u[g.PLACEMENT]=e,u[g.AD_UNIT_ID]=t,u)),null
        }return this.logRealtime("info",T.AD,C.REWARDED_AD_CREATED,((i={

        })[g.APP_ID]=this.platformConfig.appId,i[g.RUNTIME_APP_ID]=null!=(r=this.runtimeAppId)?r:"unknown",i[g.PLACEMENT]=e,i[g.AD_UNIT_ID]=t,i)),a
    }
    releaseRewardedAd(e,t) {
        this.preloadedRewardedAds.get(e)===t&&this.preloadedRewardedAds.delete(e)
    }
    installPartnerSdkConfig() {
        var e=globalThis;
        e.__MGSDK_CONFIG__?this.partnerSdkConfig=e.__MGSDK_CONFIG__:e.__MGSDK_CONFIG__=this.partnerSdkConfig
    }
    preloadRewardedAds() {
        var e=this;
        if(!this.shouldDeferRewardedAdInitialization())for(var t=this.platformConfig.ads.rewardedVideoAdUnitIds,n=new Set,r=function(){
            var r=a[i],o=t[r]; if(!o||n.has(o)||e.preloadedRewardedAds.has(o)||e.preloadingRewardedAdUnitIds.has(o))return 0;
            n.add(o);
            var s=e.createRewardedAd(r,o);
            if(!s)return 0;
            e.preloadingRewardedAdUnitIds.add(o),s.load().then((function(){
                var t;
                e.preloadingRewardedAdUnitIds.delete(o),e.bridge.reportAdEvent(((t={

                })[g.AD_UNIT_ID]=o,t[g.AD_TYPE]=w.TYPE_REWARD,t[g.AD_ACTIVITY]=w.ACTIVITY_LOAD,t[g.AD_OPPORTUNITY]=r,t)),e.preloadedRewardedAds.has(o)||e.preloadedRewardedAds.set(o,s)
            })).catch((function(t){
                var n,i,a,l;
                e.preloadingRewardedAdUnitIds.delete(o),e.releaseRewardedAd(o,s),console.warn("[DouyinPlatform] rewarded video preload failed: "+r,((i={

                })[g.APP_ID]=e.platformConfig.appId,i[g.RUNTIME_APP_ID]=null!=(n=e.runtimeAppId)?n:"unknown",i[g.AD_UNIT_ID]=o,i.error=t,i)),e.logRealtime("warn",T.AD,C.REWARDED_PRELOAD_FAILED,((l={

                })[g.APP_ID]=e.platformConfig.appId,l[g.RUNTIME_APP_ID]=null!=(a=e.runtimeAppId)?a:"unknown",l[g.PLACEMENT]=r,l[g.AD_UNIT_ID]=o,l))
            }))
        },i=0,a=Object.keys(t);
        i<a.length;
        i++)r()
    }
    refreshFeedLaunchInfo() {
        var e=this.createFeedStateKey(this.feedLaunchInfo),t=this.createFeedAttributionKey(this.feedLaunchInfo),n=this.createFeedLaunchInfo(this.launchInfo);
        t===this.createFeedAttributionKey(n)&&"unknown"!==this.feedLaunchInfo.status&&(n.status=this.feedLaunchInfo.status),this.feedLaunchInfo=n,this.isDirectPlayPending()&&this.bridge.setActivationAllowed(!1),e!==this.createFeedStateKey(this.feedLaunchInfo)&&this.notifyFeedDirectStatusChange()
    }
    createFeedLaunchInfo(e) {
        var t,n=e.scene,r=null!=(t=e.query)?t:{

        },i=!!n&&n.endsWith("3041"),a=this.parseNumber(r[g.FEED_GAME_CHANNEL]);
        return{
            isFeedDirect:i,scene:n,feedGameScene:this.parseNumber(r[g.FEED_GAME_SCENE]),feedGameExtra:this.parseString(r[g.FEED_GAME_EXTRA]),feedGameContentId:this.parseString(r[g.FEED_GAME_CONTENT_ID]),feedGameChannel:a,channel:this.resolveFeedChannel(a),status:i?"prelaunch":"unknown"
        }
    }
    reportFeedPrelaunchIfNeeded(e) {

    }
    installFeedStatusListener() {
        var e;
        if(!this.feedStatusListenerInstalled&&this.feedLaunchInfo.isFeedDirect&&null!=(e=tt)&&e.onFeedStatusChange)try{
            tt.onFeedStatusChange(this.feedStatusChangeHandler),this.feedStatusListenerInstalled=!0,this.logRealtime("info",T.FEED,C.FEED_STATUS_LISTENER_INSTALLED,this.createFeedAnalyticsParams())
        }catch(e){
            console.warn("[DouyinPlatform] onFeedStatusChange failed",e),this.logRealtime("warn",T.FEED,C.FEED_STATUS_LISTENER_FAILED,this.createFeedAnalyticsParams())
        }
    }
    handleFeedStatusChange(e) {
        if(this.feedLaunchInfo.isFeedDirect){
            var t=null==e?void 0:e.type;
            if("feedEnter"!==t){
                if("feedExit"===t){
                    if(this.feedLaunchInfo.status="exit",!this.directPlayActivated)return this.directPlayAbandoned=!0,void this.notifyFeedDirectStatusChange();
                    var n=this.createFeedAnalyticsParams();
                    this.trackEvent(R.FEED_DIRECT_EXIT,n),this.logRealtime("info",T.FEED,C.FEED_DIRECT_EXIT,n),this.notifyFeedDirectStatusChange()
                }
            }else{
                if(this.directPlayAbandoned)return;
                this.feedLaunchInfo.status="active",this.directPlayActivated=!0,this.bridge.setActivationAllowed(!0),this.startPartnerServicesOnce();
                var r=this.createFeedAttributionKey(this.feedLaunchInfo);
                if(this.reportedFeedActiveKey!==r){
                    this.reportedFeedActiveKey=r;
                    var i=this.createFeedAnalyticsParams();
                    this.trackEvent(R.FEED_DIRECT_ACTIVE,i),this.logRealtime("info",T.FEED,C.FEED_DIRECT_ACTIVE,i)
                }this.notifyFeedDirectStatusChange()
            }
        }
    }
    startPartnerServicesOnce() {
        var e=this;
        this.partnerServicesStarted||this.directPlayAbandoned||this.isDirectPlayPending()||(this.partnerServicesStarted=!0,this.bridge.setActivationAllowed(!0),this.bridge.initAndLogin().then((function(){
            return e.installDefaultShareMenu()
        }),(function(){
            return e.installDefaultShareMenu()
        })),this.preloadRewardedAds())
    }
    isDirectPlayPending() {
        return this.feedLaunchInfo.isFeedDirect&&!this.directPlayActivated
    }
    shouldDeferRewardedAdInitialization() {
        return this.isDirectPlayPending()
    }
    notifyFeedDirectStatusChange() {
        if(!(this.feedDirectStatusHandlers.size<=0))for(var e,t=this.getFeedLaunchInfo(),r=n(this.feedDirectStatusHandlers); !(e=r()).done;
        ){
            (0,e.value)(t)
        }
    }
    createFeedAnalyticsParams(e) {
        var n;
        return void 0===e&&(e={

        }),this.cleanAnalyticsParams(t(((n={

        })[g.IS_FEED_DIRECT]=this.feedLaunchInfo.isFeedDirect,n[g.FEED_GAME_SCENE]=this.feedLaunchInfo.feedGameScene,n[g.FEED_GAME_EXTRA]=this.feedLaunchInfo.feedGameExtra,n[g.FEED_GAME_CONTENT_ID]=this.feedLaunchInfo.feedGameContentId,n[g.FEED_GAME_CHANNEL]=this.feedLaunchInfo.feedGameChannel,n[g.FEED_CHANNEL]=this.feedLaunchInfo.channel,n[g.FEED_STATUS]=this.feedLaunchInfo.status,n),e))
    }
    normalizeFeedSubscribeOptions(e) {
        var t=!1===e.allScene?{
            scene:e.scene,contentID:e.contentID
        }:{
            allScene:!0
        };
        return e.type&&(t.type=e.type),t
    }
    createFeedSubscribeAnalyticsParams(e) {
        var t;
        return(t={

        })[g.ALL_SCENE]=!0===e.allScene,t[g.SUBSCRIBE_SCENE]=e.scene,t[g.SUBSCRIBE_CONTENT_ID]=e.contentID,t[g.SUBSCRIBE_TYPE]=e.type,t
    }
    installDefaultShareMenu() {
        var e,t=this;
        this.runtimeEnvironment.isOpenHarmony||null!=(e=tt)&&e.onShareAppMessage&&(this.safeCall("showShareMenu",(function(){
            var e;
            return null==(e=tt)||null==e.showShareMenu?void 0:e.showShareMenu({
                fail:function(e){
                    console.warn("[DouyinPlatform] showShareMenu failed",e)
                }
            })
        })),tt.onShareAppMessage((function(e){
            var n,r,i=t.bridge.appendShareQuery(void 0);
            return t.trackEvent(R.SHARE_REQUEST,((r={

            })[g.SOURCE]=null!=(n=null==e?void 0:e.channel)?n:"menu",r)),{
                title:"四圣试禅心",desc:"来试试这局能闯到第几难",templateId:t.shareMaterialConfig.defaultMaterialId,query:i,success:function(){
                    var e;
                    t.trackEvent(R.SHARE_RESULT,((e={

                    })[g.SUCCESS]=!0,e))
                },fail:function(e){
                    var n,r;
                    console.warn("[DouyinPlatform] menu share failed",e),t.trackEvent(R.SHARE_RESULT,((r={

                    })[g.SUCCESS]=!1,r[g.REASON]=null!=(n=null==e?void 0:e.errMsg)?n:"share_failed",r))
                }
            }
        })))
    }
    supportsFeedAllSceneSubscribe() {
        var e;
        return!(null!=(e=tt)&&e.canIUse)||tt.canIUse("checkFeedSubscribeStatus.object.allScene")
    }
    installMemoryWarningListener() {
        var e;
        if(!this.memoryWarningListenerInstalled&&null!=(e=tt)&&e.onMemoryWarning)try{
            var t;
            tt.onMemoryWarning(this.memoryWarningHandler),this.memoryWarningListenerInstalled=!0,this.logRealtime("info","memory","memory warning listener installed",{
                runtime_platform:null==(t=this.runtimeEnvironment.systemInfo)?void 0:t.platform
            })
        }catch(e){
            console.warn("[DouyinPlatform] onMemoryWarning registration failed",e)
        }
    }
    createFeedAttributionKey(e) {
        var t,n,r,i,a;
        return void 0===e&&(e=this.feedLaunchInfo),[null!=(t=e.scene)?t:"",null!=(n=e.feedGameScene)?n:"",null!=(r=e.feedGameContentId)?r:"",null!=(i=e.feedGameChannel)?i:"",null!=(a=e.feedGameExtra)?a:""].join("|")
    }
    createFeedStateKey(e) {
        return void 0===e&&(e=this.feedLaunchInfo),this.createFeedAttributionKey(e)+"|"+(e.isFeedDirect?1:0)+"|"+e.channel+"|"+e.status
    }
    resolveFeedChannel(e) {
        return 1===e?"revisit":2===e?"acquisition":"unknown"
    }
    parseNumber(e) {
        var t=Number(e);
        if(Number.isFinite(t))return t
    }
    parseString(e) {
        if(null!=e){
            var t=""+e;
            return t.length>0?t:void 0
        }
    }
    normalizeLaunchInfo(e) {
        var t=null!=e?e:{

        };
        return{
            scene:void 0===t.scene?void 0:""+t.scene,query:t.query,raw:e
        }
    }
    resolveDouyinShareTemplateId(e) {
        return null!=e&&e.includes("source=stamina_share")?this.shareMaterialConfig.adAndShareMaterialId:this.shareMaterialConfig.defaultMaterialId
    }
    serializeShareQuery(e) {
        if(e)return"string"==typeof e?e:Object.keys(e).map((function(t){
            var n;
            return encodeURIComponent(t)+"="+encodeURIComponent(null!=(n=e[t])?n:"")
        })).join("&")
    }
    getRuntimeAppId() {
        var e;
        return null!=(e=this.safeCall("getAccountInfoSync",(function(){
            var e;
            return null==(e=tt)||null==e.getAccountInfoSync||null==(e=e.getAccountInfoSync())||null==(e=e.miniProgram)?void 0:e.appId
        })))?e:null
    }
    resolveConfigAppId(e) {
        return h(e)?e:S.appId
    }
    getPerformanceMode() {
        var e="undefined"==typeof GameGlobal?null:GameGlobal;
        return{
            highPerformance:!0===(null==e?void 0:e.isIOSHighPerformanceMode),highPerformancePlus:!0===(null==e?void 0:e.isIOSHighPerformanceModePlus)
        }
    }
    createRealtimeLogPayload(e,t,n) {
        var r=this.cleanRealtimeParams(n);
        return("["+e+"] "+t+(Object.keys(r).length>0?" "+JSON.stringify(r):"")).slice(0,220)
    }
    cleanRealtimeParams(e) {
        for(var t={

        },n=0,r=Object.keys(e); n<r.length;
        n++){
            var i=r[n],a=e[i];
            void 0!==a&&(t[i]=a)
        }return t
    }
    cleanAnalyticsParams(e) {
        for(var t={

        },n=0,r=Object.keys(e); n<r.length;
        n++){
            var i=r[n],a=e[i];
            void 0!==a&&(t[i]=a)
        }return t
    }
    debugReportAnalytics(e,t,n,r) {

    }
    formatDebugError(e) {
        if(e instanceof Error)return e.message;
        if("string"==typeof e)return e;
        try{
            return JSON.stringify(e)
        }catch(e){
            return"unknown_error"
        }
    }
    safeCall(e,t) {
        try{
            return t()
        }catch(t){
            return void console.warn("[DouyinPlatform] "+e+" failed",t)
        }
    }
    get capabilities() {
        return{
            rewardedVideo:"undefined"!=typeof tt&&!!tt.createRewardedVideoAd,interstitial:"undefined"!=typeof tt&&!!tt.createInterstitialAd,sidebar:"undefined"!=typeof tt&&!!tt.navigateToScene,shortcut:"undefined"!=typeof tt&&!!tt.addShortcut,gameClub:!1,realtimeLog:"undefined"!=typeof tt&&!!tt.getRealtimeLogManager,preferredFps:!this.runtimeEnvironment.isOpenHarmony&&"undefined"!=typeof tt&&!!tt.setPreferredFramesPerSecond,keepScreenOn:"undefined"!=typeof tt&&!!tt.setKeepScreenOn,gc:"undefined"!=typeof tt&&!!tt.triggerGC,analytics:"undefined"!=typeof tt&&!!tt.reportAnalytics,share:!this.runtimeEnvironment.isOpenHarmony&&"undefined"!=typeof tt&&!!tt.shareAppMessage,feedDirect:"undefined"!=typeof tt&&!!tt.getLaunchOptionsSync&&!!tt.reportScene,feedSubscribe:!this.runtimeEnvironment.isOpenHarmony&&"undefined"!=typeof tt&&!!tt.checkFeedSubscribeStatus&&!!tt.requestFeedSubscribe,feedData:"undefined"!=typeof tt&&!!tt.storeFeedData
        }
    }
}

const e = DouyinPlatform;

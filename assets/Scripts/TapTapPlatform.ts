// @ts-nocheck
// 逆向生成自 chunks:///_virtual/TapTapPlatform.ts（System.register 反编译，局部变量名已混淆）
import { createClass, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, director, Director } from 'cc';
import { scheduleRuntimeDelay } from './RuntimeTimer';
import { createTapTapPlatformConfig, DEFAULT_APP_ID_BY_PLATFORM, createPartnerSdkPackageConfig, hasTapTapAdConfig } from './PlatformConfig';
import { PartnerSDKBridge } from './PartnerSDKBridge';

const n = createClass;
const t = asyncToGenerator;
const r = regeneratorRuntime;
const a = cclegacy;
const o = director;
const i = Director;
const u = scheduleRuntimeDelay;
const c = createTapTapPlatformConfig;
const l = DEFAULT_APP_ID_BY_PLATFORM;
const s = createPartnerSdkPackageConfig;
const p = hasTapTapAdConfig;
const d = PartnerSDKBridge;

function f(e){return!!e&&"function"==typeof e.then}

export class TapTapPlatform {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.name="taptap",this.runtimeAppId=null,this.launchInfo={

        },this.platformConfig=c(l.taptap),this.partnerSdkConfig=s("taptap",l.taptap),this.bridge=new d,this.rewardedAds=new Map,this.postLobbyStartupScheduled=!1
    }
    static isAvailable() {
        return"undefined"!=typeof tap||e.isTapTapRuntimeFlag()
    }
    init() {
        var e=t(r().mark((function e(){
            var n,t,a,o,i=this;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:this.runtimeAppId=this.getRuntimeAppId(),o=null!=(n=this.runtimeAppId)?n:l.taptap,this.platformConfig=c(o),this.partnerSdkConfig=s("taptap",o),this.installRuntimeFlags(o),this.installPartnerSdkConfig(),this.launchInfo=this.normalizeLaunchInfo(this.safeCall("getLaunchOptionsSync",(function(){
                        var e;
                        return null==(e=tap)||null==e.getLaunchOptionsSync?void 0:e.getLaunchOptionsSync()
                    }))),this.setKeepScreenOn(!0,"taptap_init"),null==(t=tap)||null==t.onShow||t.onShow((function(e){
                        i.launchInfo=i.normalizeLaunchInfo(e),i.setKeepScreenOn(!0,"taptap_on_show")
                    })),console.info("[TapTapPlatform] init",{
                        scene:this.launchInfo.scene,appId:this.platformConfig.appId,runtimeAppId:null!=(a=this.runtimeAppId)?a:"unknown",configured:p(o),partnerChannelId:this.partnerSdkConfig.channelId,partnerGameId:this.partnerSdkConfig.gameId
                    }),this.schedulePostLobbyStartup();
                    case 11:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    getLaunchInfo() {
        return this.launchInfo
    }
    getFeedLaunchInfo() {
        return{
            isFeedDirect:!1,scene:this.launchInfo.scene,channel:"unknown",status:"unknown"
        }
    }
    onFeedDirectStatusChange(e) {
        return e(this.getFeedLaunchInfo()),function(){

        }
    }
    isFromSidebar() {
        return!1
    }
    setPreferredFramesPerSecond(e,n) {
        var t;
        void 0===n&&(n="unspecified");
        var r=null==(t=tap)?void 0:t.setPreferredFramesPerSecond;
        if(r){
            var a=Math.max(1,Math.floor(e));
            try{
                r(a)
            }catch(e){
                try{
                    r({
                        fps:a
                    })
                }catch(e){
                    console.warn("[TapTapPlatform] setPreferredFramesPerSecond failed",{
                        reason:n,error:e
                    })
                }
            }
        }
    }
    setKeepScreenOn(e,n) {
        var t;
        if(void 0===n&&(n="unspecified"),null!=(t=tap)&&t.setKeepScreenOn)try{
            tap.setKeepScreenOn({
                keepScreenOn:e,fail:function(e){
                    console.warn("[TapTapPlatform] setKeepScreenOn failed",{
                        reason:n,error:e
                    })
                }
            })
        }catch(e){
            console.warn("[TapTapPlatform] setKeepScreenOn threw",{
                reason:n,error:e
            })
        }
    }
    getWindowInfo() {
        var e,n,t,r,a,o=null!=(e=this.safeCall("getWindowInfo",(function(){
            var e,n,t;
            return null!=(e=null==(n=tap)||null==n.getWindowInfo?void 0:n.getWindowInfo())?e:null==(t=tap)||null==t.getSystemInfoSync?void 0:t.getSystemInfoSync()
        })))?e:null,i=null!=(n=null!=(t=null==o?void 0:o.windowWidth)?t:null==o?void 0:o.screenWidth)?n:0,u=null!=(r=null!=(a=null==o?void 0:o.windowHeight)?a:null==o?void 0:o.screenHeight)?r:0;
        return i<=0||u<=0?null:{
            width:i,height:u,pixelRatio:null==o?void 0:o.pixelRatio,raw:o
        }
    }
    reportStartupInteractive(e) {
        var n;
        this.trackEvent("startup_interactive",{
            scene:null!=(n=this.launchInfo.scene)?n:"unknown",cost_ms:Math.max(0,Math.round(e))
        })
    }
    triggerGC(e) {
        void 0===e&&(e="unspecified");
        try{
            var n;
            null==(n=tap)||null==n.triggerGC||n.triggerGC()
        }catch(n){
            console.warn("[TapTapPlatform] triggerGC failed",{
                reason:e,error:n
            })
        }
    }
    logRealtime(e,n,t,r) {
        void 0===r&&(r={

        }),"warn"===e?console.warn("[TapTapPlatform]["+n+"] "+t,r):"error"===e&&console.error("[TapTapPlatform]["+n+"] "+t,r)
    }
    showRewardedVideo(_a0) {
        var e=t(r().mark((function e(n){
            var t,a,o,i,c=this;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(o=this.platformConfig.ads.rewardedVideoAdUnitIds[n],console.info("[TapTapPlatform] rewarded video request",{
                        placement:n,appId:this.platformConfig.appId,adUnitId:null!=o?o:"missing",apiAvailable:!(null==(t=tap)||!t.createRewardedVideoAd)
                    }),o&&null!=(a=tap)&&a.createRewardedVideoAd){
                        e.next=5;
                        break
                    }return console.warn("[TapTapPlatform] missing rewarded video config",{
                        placement:n,appId:this.platformConfig.appId
                    }),e.abrupt("return",{
                        completed:!1,reason:"unavailable"
                    });
                    case 5:if(i=this.getRewardedAd(o)){
                        e.next=8;
                        break
                    }return e.abrupt("return",{
                        completed:!1,reason:"api_error"
                    });
                    case 8:return this.reportPartnerAdEvent(o,n,"load"),e.abrupt("return",new Promise((function(e){
                        var t=!1,r=!1,a=null,l=function(){
                            var e;
                            null==(e=a)||e.cancel(),a=null
                        },s=function(r){
                            t||(t=!0,l(),function(){
                                try{
                                    null==i.offClose||i.offClose(h),null==i.offError||i.offError(m)
                                }catch(e){

                                }
                            }(),console.info("[TapTapPlatform] rewarded video result",{
                                placement:n,appId:c.platformConfig.appId,adUnitId:o,completed:r.completed,reason:r.completed?"completed":r.reason
                            }),e(r))
                        },p=function(e){
                            l(),a=u((function(){
                                t||r||(console.warn("[TapTapPlatform] rewarded video open timed out",{
                                    placement:n,stage:e
                                }),s({
                                    completed:!1,reason:"open_timeout"
                                }))
                            }),6)
                        },d=function(){
                            t||(r=!0,l())
                        },h=function(e){
                            !0===(null==e?void 0:e.isEnded)&&c.reportPartnerAdEvent(o,n,"close",1),s(!0===(null==e?void 0:e.isEnded)?{
                                completed:!0
                            }:{
                                completed:!1,reason:"not_completed"
                            })
                        },m=function(e){
                            console.warn("[TapTapPlatform] rewarded video error",{
                                placement:n,error:e
                            }),s({
                                completed:!1,reason:"show_failed"
                            })
                        };
                        try{
                            null==i.onClose||i.onClose(h),null==i.onError||i.onError(m),p("show"),c.reportPartnerAdEvent(o,n,"show");
                            var _=i.show();
                            f(_)?_.then(d).catch((function(){
                                return function(){
                                    if(i.load){
                                        var e=i.load();
                                        Promise.resolve(e).then((function(){
                                            if(!t)return p("retry_show"),c.reportPartnerAdEvent(o,n,"show"),Promise.resolve(i.show()).then(d)
                                        })).catch((function(e){
                                            console.warn("[TapTapPlatform] rewarded video load/show failed",{
                                                placement:n,loadError:e
                                            }),s({
                                                completed:!1,reason:"load_failed"
                                            })
                                        }))
                                    }else s({
                                        completed:!1,reason:"show_failed"
                                    })
                                }()
                            })):d()
                        }catch(e){
                            console.warn("[TapTapPlatform] rewarded video threw",e),s({
                                completed:!1,reason:"api_error"
                            })
                        }
                    })));
                    case 10:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    showInterstitial(_a0) {
        var e=t(r().mark((function e(n){
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.abrupt("return",!1);
                    case 1:case"end":return e.stop()
                }
            }),e)
        })));

        return e.apply(this,arguments)
    }
    shareAppMessage(e) {
        var n,t=this;
        return void 0===e&&(e={

        }),null!=(n=tap)&&n.shareAppMessage?new Promise((function(n){
            var r=!1,a=function(e){
                r||(r=!0,n(e))
            };
            try{
                null==tap.shareAppMessage||tap.shareAppMessage({
                    title:e.title,desc:e.desc,imageUrl:e.imageUrl,query:t.bridge.appendShareQuery(t.serializeShareQuery(e.query)),success:function(){
                        return a(!0)
                    },fail:function(e){
                        console.warn("[TapTapPlatform] shareAppMessage failed",e),a(!1)
                    },complete:function(){
                        return a(!0)
                    }
                })
            }catch(e){
                console.warn("[TapTapPlatform] shareAppMessage threw",e),a(!1)
            }
        })):Promise.resolve(!1)
    }
    navigateToSidebar() {
        var e=t(r().mark((function e(){
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.abrupt("return",!1);
                    case 1:case"end":return e.stop()
                }
            }),e)
        })));

        return e.apply(this,arguments)
    }
    checkDesktopShortcut() {
        var e=t(r().mark((function e(){
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.abrupt("return",{
                        supported:!1,exists:!1,reason:"taptap"
                    });
                    case 1:case"end":return e.stop()
                }
            }),e)
        })));

        return e.apply(this,arguments)
    }
    addDesktopShortcut() {
        var e=t(r().mark((function e(){
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.abrupt("return",{
                        success:!1,reason:"taptap"
                    });
                    case 1:case"end":return e.stop()
                }
            }),e)
        })));

        return e.apply(this,arguments)
    }
    createGameClubButton(e) {
        return null
    }
    checkFeedSubscribeStatus(_a0) {
        var e=t(r().mark((function e(n){
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.abrupt("return",{
                        supported:!1,subscribed:!1,reason:"unsupported_platform"
                    });
                    case 2:case"end":return e.stop()
                }
            }),e)
        })));

        return e.apply(this,arguments)
    }
    requestFeedSubscribe(_a0) {
        var e=t(r().mark((function e(n){
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.abrupt("return",{
                        success:!1,reason:"unsupported_platform"
                    });
                    case 2:case"end":return e.stop()
                }
            }),e)
        })));

        return e.apply(this,arguments)
    }
    storeFeedData(_a0) {
        var e=t(r().mark((function e(n){
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.abrupt("return",{
                        success:!1,reason:"unsupported_platform"
                    });
                    case 1:case"end":return e.stop()
                }
            }),e)
        })));

        return e.apply(this,arguments)
    }
    getFeedData(_a0) {
        var e=t(r().mark((function e(n){
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.abrupt("return",{
                        success:!1,reason:"unsupported_platform"
                    });
                    case 1:case"end":return e.stop()
                }
            }),e)
        })));

        return e.apply(this,arguments)
    }
    trackEvent(e,n) {
        var t,r,a;
        void 0===n&&(n={

        });
        var o=null!=(t=null==(r=tap)?void 0:r.reportAnalytics)?t:null==(a=tap)?void 0:a.reportEvent;
        if(o)try{
            o.call(tap,e,n)
        }catch(e){
            console.warn("[TapTapPlatform] report analytics failed",e)
        }
    }
    reportPartnerRoleLevel(e) {
        this.bridge.reportRoleLevel(e)
    }
    checkSensitiveText(_a0,_a1) {
        var e=t(r().mark((function e(n,t){
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return void 0===t&&(t=4),e.abrupt("return",this.bridge.checkSensitiveText(n,t));
                    case 2:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    getRewardedAd(e) {
        var n,t=this.rewardedAds.get(e);
        if(t)return t;
        if(null==(n=tap)||!n.createRewardedVideoAd)return null;
        try{
            var r=tap.createRewardedVideoAd({
                adUnitId:e
            });
            return r?(this.rewardedAds.set(e,r),r):null
        }catch(e){
            return console.warn("[TapTapPlatform] createRewardedVideoAd failed",e),null
        }
    }
    preloadRewardedAds() {
        for(var e=this,n=this.platformConfig.ads.rewardedVideoAdUnitIds,t=new Set,r=function(){
            var r,i=o[a],u=n[i]; if(!u||t.has(u))return 1;
            t.add(u);
            var c=null==(r=e.getRewardedAd(u))||null==r.load?void 0:r.load();
            f(c)&&c.then((function(){
                return e.reportPartnerAdEvent(u,i,"load")
            })).catch((function(e){
                console.warn("[TapTapPlatform] rewarded preload failed",{
                    placement:i,error:e
                })
            }))
        },a=0,o=Object.keys(n);
        a<o.length;
        a++)r()
    }
    reportPartnerAdEvent(e,n,t,r) {
        e&&this.bridge.reportAdEvent({
            ad_unit_id:e,ad_type:"reward",ad_activity:t,ad_opportunity:n,ad_watch_status:"number"==typeof r?r:this.getAdWatchStatus(t)
        })
    }
    getAdWatchStatus(e) {
        return"load"===e?0:"show"===e?2:1
    }
    schedulePostLobbyStartup() {
        var e=this;
        this.postLobbyStartupScheduled||(this.postLobbyStartupScheduled=!0,o.once(i.EVENT_AFTER_SCENE_LAUNCH,(function(){
            o.once(i.EVENT_AFTER_UPDATE,(function(){
                e.bridge.initAndLogin(),e.preloadRewardedAds()
            }))
        })))
    }
    installRuntimeFlags(e) {
        var n=globalThis;
        n.__TAPTAP_MINIGAME__=!0,n.__TAPTAP_APPID__=e,n.__CDYYG_LOBBY_LOGO_KEY__="cd",n.__MGSDK_PACKAGE_APPID__=e,n.GameGlobal&&(n.GameGlobal.__TAPTAP_MINIGAME__=!0,n.GameGlobal.__TAPTAP_APPID__=e,n.GameGlobal.__CDYYG_LOBBY_LOGO_KEY__="cd",n.GameGlobal.__MGSDK_PACKAGE_APPID__=e)
    }
    installPartnerSdkConfig() {
        var e=globalThis;
        e.__MGSDK_CONFIG__?this.partnerSdkConfig=e.__MGSDK_CONFIG__:(e.__MGSDK_CONFIG__=this.partnerSdkConfig,e.GameGlobal&&(e.GameGlobal.__MGSDK_CONFIG__=this.partnerSdkConfig))
    }
    normalizeLaunchInfo(e) {
        var n=null!=e?e:{

        };
        return{
            scene:void 0===n.scene?void 0:""+n.scene,query:n.query,raw:e
        }
    }
    serializeShareQuery(e) {
        if(e)return"string"==typeof e?e:Object.keys(e).map((function(n){
            var t;
            return encodeURIComponent(n)+"="+encodeURIComponent(null!=(t=e[n])?t:"")
        })).join("&")
    }
    getRuntimeAppId() {
        try{
            var e,n,t,r,a,o,i,u=null==(e=tap)||null==e.getAccountInfoSync||null==(e=e.getAccountInfoSync())||null==(e=e.miniProgram)?void 0:e.appId;
            if(u)return u;
            var c=globalThis;
            return null!=(n=null!=(t=null!=(r=null!=(a=c.__TAPTAP_APPID__)?a:null==(o=c.GameGlobal)?void 0:o.__TAPTAP_APPID__)?r:null==(i=c.__MGSDK_CONFIG__)?void 0:i.appId)?t:c.__MGSDK_PACKAGE_APPID__)?n:null
        }catch(e){
            return null
        }
    }
    safeCall(e,n) {
        try{
            return n()
        }catch(e){
            return console.warn("[TapTapPlatform] platform API call failed",e),null
        }
    }
    static isTapTapRuntimeFlag() {
        try{
            var e,n=globalThis;
            return!0===n.__TAPTAP_MINIGAME__||!0===(null==(e=n.GameGlobal)?void 0:e.__TAPTAP_MINIGAME__)
        }catch(e){
            return!1
        }
    }
    get capabilities() {
        return{
            rewardedVideo:"undefined"!=typeof tap&&!!tap.createRewardedVideoAd,interstitial:!1,sidebar:!1,shortcut:!1,gameClub:!1,realtimeLog:!1,preferredFps:"undefined"!=typeof tap&&!!tap.setPreferredFramesPerSecond,keepScreenOn:"undefined"!=typeof tap&&!!tap.setKeepScreenOn,gc:"undefined"!=typeof tap&&!!tap.triggerGC,analytics:!("undefined"==typeof tap||!tap.reportAnalytics&&!tap.reportEvent),share:"undefined"!=typeof tap&&!!tap.shareAppMessage,feedDirect:!1,feedSubscribe:!1,feedData:!1
        }
    }
}

const e = TapTapPlatform;

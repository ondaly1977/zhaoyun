// @ts-nocheck
// 逆向生成自 chunks:///_virtual/JingdongPlatform.ts（System.register 反编译，局部变量名已混淆）
import { createClass, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, director, Director } from 'cc';
import { createJingdongPlatformConfig, DEFAULT_APP_ID_BY_PLATFORM, createPartnerSdkPackageConfig, getJingdongShareLinkConfig, getJingdongRewardedAdConfig } from './PlatformConfig';
import { JingdongIaaEventTracker } from './JingdongIaaEventTracker';
import { PartnerSDKBridge } from './PartnerSDKBridge';

const n = createClass;
const r = asyncToGenerator;
const t = regeneratorRuntime;
const o = cclegacy;
const i = director;
const a = Director;
const l = createJingdongPlatformConfig;
const s = DEFAULT_APP_ID_BY_PLATFORM;
const u = createPartnerSdkPackageConfig;
const c = getJingdongShareLinkConfig;
const d = getJingdongRewardedAdConfig;
const f = JingdongIaaEventTracker;
const p = PartnerSDKBridge;

export class JingdongPlatform {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.name="jingdong",this.runtimeAppId=null,this.launchInfo={

        },this.platformConfig=l(s.jingdong),this.partnerSdkConfig=u("jingdong",s.jingdong),this.shareLinkConfig=c(),this.bridge=new p,this.lifecycleInstalled=!1,this.postLobbyStartupScheduled=!1
    }
    static isAvailable() {
        return"undefined"!=typeof jd||e.isJingdongRuntimeFlag()
    }
    init() {
        var e=r(t().mark((function e(){
            var n,r,o;
            return t().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:this.runtimeAppId=this.getRuntimeAppId(),o=null!=(n=this.runtimeAppId)?n:s.jingdong,this.platformConfig=l(o),this.partnerSdkConfig=u("jingdong",o),this.shareLinkConfig=c(),this.installRuntimeFlags(o),this.installPartnerSdkConfig(),this.launchInfo=this.normalizeLaunchInfo(null==(r=this.api)||null==r.getLaunchOptionsSync?void 0:r.getLaunchOptionsSync()),this.installLifecycleListeners(),this.setKeepScreenOn(!0,"jingdong_init"),this.bridge.initAndLogin(),this.schedulePostLobbyStartup(),console.info("[JingdongPlatform] init",{
                        scene:this.launchInfo.scene,appId:this.platformConfig.appId,partnerChannelId:this.partnerSdkConfig.channelId,outerShareLink:this.shareLinkConfig.outerLink
                    });
                    case 13:case"end":return e.stop()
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
            isFeedDirect:!1,channel:"unknown",status:"unknown"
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
        var r;
        void 0===n&&(n="unspecified");
        var t=null==(r=this.api)?void 0:r.setPreferredFramesPerSecond;
        if(t){
            var o=Math.max(1,Math.floor(e));
            try{
                t(o)
            }catch(e){
                try{
                    t({
                        fps:o
                    })
                }catch(e){
                    console.warn("[JingdongPlatform] setPreferredFramesPerSecond failed",{
                        reason:n,error:e
                    })
                }
            }
        }
    }
    setKeepScreenOn(e,n) {
        var r;
        if(void 0===n&&(n="unspecified"),null!=(r=this.api)&&r.setKeepScreenOn)try{
            this.api.setKeepScreenOn({
                keepScreenOn:e,fail:function(e){
                    console.warn("[JingdongPlatform] setKeepScreenOn failed",{
                        reason:n,error:e
                    })
                }
            })
        }catch(e){
            console.warn("[JingdongPlatform] setKeepScreenOn threw",{
                reason:n,error:e
            })
        }
    }
    getWindowInfo() {
        var e,n,r,t,o,i,a,l,s,u=null;
        try{
            var c,d,f,p;
            u=null!=(c=null!=(d=null==(f=this.api)||null==f.getWindowInfo?void 0:f.getWindowInfo())?d:null==(p=this.api)||null==p.getSystemInfoSync?void 0:p.getSystemInfoSync())?c:null
        }catch(e){
            console.warn("[JingdongPlatform] getWindowInfo failed",e)
        }var h=null!=(e=null!=(n=null==(r=u)?void 0:r.windowWidth)?n:null==(t=u)?void 0:t.screenWidth)?e:0,g=null!=(o=null!=(i=null==(a=u)?void 0:a.windowHeight)?i:null==(l=u)?void 0:l.screenHeight)?o:0;
        return h<=0||g<=0?null:{
            width:h,height:g,pixelRatio:null==(s=u)?void 0:s.pixelRatio,raw:u
        }
    }
    reportStartupInteractive(e) {
        console.info("[JingdongPlatform] startup interactive",{
            costTimeMs:Math.max(0,Math.round(e)),scene:this.launchInfo.scene
        })
    }
    triggerGC(e) {
        var n;
        if(void 0===e&&(e="unspecified"),null!=(n=this.api)&&n.triggerGC)try{
            this.api.triggerGC()
        }catch(n){
            console.warn("[JingdongPlatform] triggerGC failed",{
                reason:e,error:n
            })
        }
    }
    logRealtime(e,n,r,t) {
        void 0===t&&(t={

        }),"warn"===e?console.warn("[JingdongPlatform]["+n+"] "+r,t):"error"===e&&console.error("[JingdongPlatform]["+n+"] "+r,t)
    }
    showRewardedVideo(_a0) {
        var e=r(t().mark((function e(n){
            var r,o,i;
            return t().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(r=this.api,o=d(this.platformConfig.appId),console.info("[JingdongPlatform] rewarded video request",{
                        placement:n,runtimeAppId:this.getRuntimeAppId(),configuredAppId:this.platformConfig.appId,linkId:null==o?void 0:o.linkId,advTimerId:null==o?void 0:o.advTimerId
                    }),null!=r&&r.createRewardedAd&&o){
                        e.next=5;
                        break
                    }return e.abrupt("return",{
                        completed:!1,reason:"unavailable"
                    });
                    case 5:e.prev=5,i=r.createRewardedAd(o),e.next=13;
                    break;
                    case 9:return e.prev=9,e.t0=e.catch(5),console.warn("[JingdongPlatform] createRewardedAd failed",{
                        placement:n,error:e.t0
                    }),e.abrupt("return",{
                        completed:!1,reason:"api_error"
                    });
                    case 13:return e.abrupt("return",new Promise((function(e){
                        var r=!1,t=!1,o=!1,a=function(){
                            try{
                                null==i.removeAllListeners||i.removeAllListeners()
                            }catch(e){
                                console.warn("[JingdongPlatform] rewarded video listener cleanup failed",e)
                            }
                        },l=function(n){
                            r||(r=!0,a(),e(n))
                        },s=function e(){
                            null==i.offLoad||i.offLoad(e),Promise.resolve(i.show()).then((function(){
                                o||(o=!0,f.reportRewardedVideoStarted())
                            })).catch((function(e){
                                console.warn("[JingdongPlatform] rewarded video show failed",{
                                    placement:n,error:e
                                }),l({
                                    completed:!1,reason:"show_failed"
                                })
                            }))
                        },u=function(e){
                            if(console.info("[JingdongPlatform] rewarded video close",{
                                placement:n,result:e
                            }),!0===(null==e?void 0:e.isCompleted))return f.reportRewardedVideoCompleted(),void l({
                                completed:!0
                            });
                            l({
                                completed:!1,reason:"not_completed"
                            })
                        },c=function(){
                            i.onLoad(s),i.onClose(u),i.onError(d)
                        },d=function(e){
                            if(console.warn("[JingdongPlatform] rewarded video load failed",{
                                placement:n,error:e
                            }),a(),!t)return t=!0,void c();
                            l({
                                completed:!1,reason:"load_failed"
                            })
                        };
                        try{
                            c()
                        }catch(e){
                            console.warn("[JingdongPlatform] rewarded video listener registration failed",{
                                placement:n,error:e
                            }),l({
                                completed:!1,reason:"api_error"
                            })
                        }
                    })));
                    case 14:case"end":return e.stop()
                }
            }),e,this,[[5,9]])
        })));

        return e.apply(this,arguments)
    }
    showInterstitial(_a0) {
        var e=r(t().mark((function e(n){
            return t().wrap((function(e){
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
        var n=this;
        void 0===e&&(e={

        });
        var r=this.api;
        return null!=r&&r.shareAppMessage?new Promise((function(t){
            var o=!1,i=function(e){
                o||(o=!0,t(e))
            };
            try{
                var a,l;
                null==r.shareAppMessage||r.shareAppMessage({
                    title:null!=(a=e.title)?a:"取经路上全是妖",desc:null!=(l=e.desc)?l:"来挑战第一关",imageUrl:e.imageUrl,query:n.bridge.appendShareQuery(n.serializeShareQuery(e.query)),success:function(){
                        return i(!0)
                    },fail:function(e){
                        console.warn("[JingdongPlatform] shareAppMessage failed",e),i(!1)
                    },complete:function(){
                        return i(!0)
                    }
                })
            }catch(e){
                console.warn("[JingdongPlatform] shareAppMessage threw",e),i(!1)
            }
        })):Promise.resolve(!1)
    }
    navigateToSidebar() {
        var e=r(t().mark((function e(){
            return t().wrap((function(e){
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
        var e,n,r=this,t=this.api;
        if(!(null!=t&&t.addShortcut||null!=t&&t.addDesktopShortcut||null!=t&&t.addToDesktop))return Promise.resolve({
            supported:!1,exists:!1,reason:"api_unavailable"
        });
        var o=null!=(e=null!=(n=t.checkShortcut)?n:t.checkDesktopShortcut)?e:t.checkIsAddedToDesktop;
        return o?new Promise((function(e){
            try{
                o.call(t,{
                    success:function(n){
                        e({
                            supported:!0,exists:r.isShortcutExisting(n),needUpdate:!0===(null==n?void 0:n.needUpdate),raw:n
                        })
                    },fail:function(n){
                        var r;
                        console.warn("[JingdongPlatform] checkDesktopShortcut failed",n),e({
                            supported:!0,exists:!1,reason:null!=(r=null==n?void 0:n.errMsg)?r:"check_failed",raw:n
                        })
                    }
                })
            }catch(n){
                console.warn("[JingdongPlatform] checkDesktopShortcut threw",n),e({
                    supported:!0,exists:!1,reason:"api_error",raw:n
                })
            }
        })):Promise.resolve({
            supported:!0,exists:!1,reason:"check_unavailable"
        })
    }
    addDesktopShortcut() {
        var e,n,r=this.api,t=null!=(e=null!=(n=null==r?void 0:r.addShortcut)?n:null==r?void 0:r.addDesktopShortcut)?e:null==r?void 0:r.addToDesktop;
        return r&&t?new Promise((function(e){
            try{
                t.call(r,{
                    success:function(n){
                        f.reportDesktopAddRewardClaimed(),e({
                            success:!0,raw:n
                        })
                    },fail:function(n){
                        var r;
                        console.warn("[JingdongPlatform] addDesktopShortcut failed",n),e({
                            success:!1,reason:null!=(r=null==n?void 0:n.errMsg)?r:"add_failed",raw:n
                        })
                    }
                })
            }catch(n){
                console.warn("[JingdongPlatform] addDesktopShortcut threw",n),e({
                    success:!1,reason:"api_error",raw:n
                })
            }
        })):Promise.resolve({
            success:!1,reason:"api_unavailable"
        })
    }
    createGameClubButton(e) {
        return null
    }
    checkFeedSubscribeStatus(_a0) {
        var e=r(t().mark((function e(n){
            return t().wrap((function(e){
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
        var e=r(t().mark((function e(n){
            return t().wrap((function(e){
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
        var e=r(t().mark((function e(n){
            return t().wrap((function(e){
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
        var e=r(t().mark((function e(n){
            return t().wrap((function(e){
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
        void 0===n&&(n={

        }),this.bridge.trackEvent(e,n)
    }
    reportPartnerRoleLevel(e) {
        this.bridge.reportRoleLevel(e)
    }
    checkSensitiveText(_a0,_a1) {
        var e=r(t().mark((function e(n,r){
            return t().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return void 0===r&&(r=4),e.abrupt("return",this.bridge.checkSensitiveText(n,r));
                    case 2:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    installLifecycleListeners() {
        var e,n=this;
        this.lifecycleInstalled||(this.lifecycleInstalled=!0,null==(e=this.api)||null==e.onShow||e.onShow((function(e){
            n.launchInfo=n.normalizeLaunchInfo(e),n.setKeepScreenOn(!0,"jingdong_on_show")
        })))
    }
    installPartnerSdkConfig() {
        try{
            var e=globalThis;
            e.__MGSDK_CONFIG__?this.partnerSdkConfig=e.__MGSDK_CONFIG__:e.__MGSDK_CONFIG__=this.partnerSdkConfig,e.__MGSDK_PACKAGE_APPID__=this.partnerSdkConfig.appId,e.GameGlobal&&(e.GameGlobal.__MGSDK_CONFIG__=e.__MGSDK_CONFIG__,e.GameGlobal.__MGSDK_PACKAGE_APPID__=e.__MGSDK_PACKAGE_APPID__)
        }catch(e){

        }
    }
    schedulePostLobbyStartup() {
        var e=this;
        this.postLobbyStartupScheduled||(this.postLobbyStartupScheduled=!0,i.once(a.EVENT_AFTER_SCENE_LAUNCH,(function(){
            i.once(a.EVENT_AFTER_UPDATE,(function(){
                e.bridge.initAndLogin()
            }))
        })))
    }
    isShortcutExisting(e) {
        return!0===(null==e?void 0:e.exist)||!0===(null==e?void 0:e.exists)||!0===(null==e?void 0:e.isExist)||!0===(null==e?void 0:e.isAdded)||!0===(null==e?void 0:e.added)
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
            var r;
            return encodeURIComponent(n)+"="+encodeURIComponent(null!=(r=e[n])?r:"")
        })).join("&")
    }
    getRuntimeAppId() {
        try{
            var e,n=null==(e=this.api)||null==e.getAccountInfoSync||null==(e=e.getAccountInfoSync())||null==(e=e.miniProgram)?void 0:e.appId;
            if(null!=n&&n.trim())return n.trim()
        }catch(e){

        }try{
            var r,t,o,i,a,l=globalThis,s=null!=(r=null!=(t=null!=(o=l.__JINGDONG_APPID__)?o:null==(i=l.GameGlobal)?void 0:i.__JINGDONG_APPID__)?t:null==(a=l.__MGSDK_CONFIG__)?void 0:a.appId)?r:l.__MGSDK_PACKAGE_APPID__;
            return(null==s?void 0:s.trim())||null
        }catch(e){
            return null
        }
    }
    installRuntimeFlags(e) {
        try{
            var n=globalThis;
            n.__JINGDONG_MINIGAME__=!0,n.__JINGDONG_APPID__=e,n.GameGlobal&&(n.GameGlobal.__JINGDONG_MINIGAME__=!0,n.GameGlobal.__JINGDONG_APPID__=e)
        }catch(e){

        }
    }
    static isJingdongRuntimeFlag() {
        try{
            var e,n=globalThis;
            return!0===n.__JINGDONG_MINIGAME__||!0===(null==(e=n.GameGlobal)?void 0:e.__JINGDONG_MINIGAME__)
        }catch(e){
            return!1
        }
    }
    get capabilities() {
        var e=this.api;
        return{
            rewardedVideo:!(null==e||!e.createRewardedAd||!d(this.platformConfig.appId)),interstitial:!1,sidebar:!1,shortcut:!!(null!=e&&e.addShortcut||null!=e&&e.addDesktopShortcut||null!=e&&e.addToDesktop),gameClub:!1,realtimeLog:!1,preferredFps:!(null==e||!e.setPreferredFramesPerSecond),keepScreenOn:!(null==e||!e.setKeepScreenOn),gc:!(null==e||!e.triggerGC),analytics:!(null==e||!e.reportEvent),share:!(null==e||!e.shareAppMessage),feedDirect:!1,feedSubscribe:!1,feedData:!1
        }
    }
    get api() {
        var n,r;
        return"undefined"!=typeof jd?null!=(n=jd)?n:null:e.isJingdongRuntimeFlag()&&"undefined"!=typeof wx&&null!=(r=wx)?r:null
    }
}

const e = JingdongPlatform;

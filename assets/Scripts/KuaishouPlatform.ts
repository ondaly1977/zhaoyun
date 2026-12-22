// @ts-nocheck
// 逆向生成自 chunks:///_virtual/KuaishouPlatform.ts（System.register 反编译，局部变量名已混淆）
import { createClass, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, director, Director } from 'cc';
import { createPartnerSdkPackageConfig, DEFAULT_APP_ID_BY_PLATFORM, createKuaishouPlatformConfig, hasKuaishouAdConfig } from './PlatformConfig';
import { PartnerSDKBridge } from './PartnerSDKBridge';

const t = createClass;
const r = asyncToGenerator;
const n = regeneratorRuntime;
const a = cclegacy;
const i = director;
const o = Director;
const s = createPartnerSdkPackageConfig;
const u = DEFAULT_APP_ID_BY_PLATFORM;
const c = createKuaishouPlatformConfig;
const d = hasKuaishouAdConfig;
const l = PartnerSDKBridge;

export class KuaishouPlatform {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.name="kuaishou",this.launchInfo={

        },this.runtimeAppId=null,this.lastInterstitialAt=0,this.rewardedAds=new Map,this.interstitialAd=null,this.realtimeLogger=null,this.postLobbyStartupScheduled=!1,this.bridge=new l,this.partnerSdkConfig=s("kuaishou",u.kuaishou),this.platformConfig=c(u.kuaishou)
    }
    static isAvailable() {
        return"undefined"!=typeof ks
    }
    init() {
        var e=r(n().mark((function e(){
            var t,r,a,i,o,l,f,p,h=this;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:this.realtimeLogger=null!=(t=null==(r=ks)||null==r.getRealtimeLogManager?void 0:r.getRealtimeLogManager())?t:null,null==(a=this.realtimeLogger)||null==a.setFilterMsg||a.setFilterMsg("cdyyg"),this.runtimeAppId=this.getRuntimeAppId(),p=null!=(i=this.runtimeAppId)?i:u.kuaishou,this.platformConfig=c(p),this.partnerSdkConfig=s("kuaishou",p),this.installPartnerSdkConfig(),this.launchInfo=this.normalizeLaunchInfo(null==(o=ks)||null==o.getLaunchOptionsSync?void 0:o.getLaunchOptionsSync()),this.setKeepScreenOn(!0,"kuaishou_init"),null==(l=ks)||null==l.onShow||l.onShow((function(e){
                        h.launchInfo=h.normalizeLaunchInfo(e),h.setKeepScreenOn(!0,"kuaishou_on_show"),h.logRealtime("info","lifecycle","onShow",{
                            scene:h.launchInfo.scene
                        })
                    })),this.logRealtime("info","startup","init",{
                        scene:this.launchInfo.scene,app_id:this.platformConfig.appId,runtime_app_id:null!=(f=this.runtimeAppId)?f:"unknown",channel_id:this.partnerSdkConfig.channelId,game_id:this.partnerSdkConfig.gameId,app_configured:d(p)?1:0
                    }),this.schedulePostLobbyStartup();
                    case 12:case"end":return e.stop()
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
    setPreferredFramesPerSecond(e,t) {
        var r;
        if(void 0===t&&(t="unspecified"),null!=(r=ks)&&r.setPreferredFramesPerSecond){
            var n=Math.max(1,Math.floor(e));
            try{
                ks.setPreferredFramesPerSecond(n),this.logRealtime("info","fps","preferred fps set",{
                    fps:n,reason:t
                })
            }catch(e){
                try{
                    ks.setPreferredFramesPerSecond({
                        fps:n
                    })
                }catch(e){
                    console.warn("[KuaishouPlatform] setPreferredFramesPerSecond failed",e)
                }
            }
        }
    }
    reportStartupInteractive(e) {
        var t;
        this.trackEvent("startup_interactive",{
            scene:null!=(t=this.launchInfo.scene)?t:"unknown",cost_ms:Math.max(0,Math.round(e))
        })
    }
    setKeepScreenOn(e,t) {
        var r,n=this;
        if(void 0===t&&(t="unspecified"),null!=(r=ks)&&r.setKeepScreenOn)try{
            ks.setKeepScreenOn({
                keepScreenOn:e,success:function(){
                    n.logRealtime("info","screen","keep screen on set",{
                        keep_screen_on:e?1:0,reason:t
                    })
                },fail:function(e){
                    console.warn("[KuaishouPlatform] setKeepScreenOn failed",e)
                }
            })
        }catch(e){
            console.warn("[KuaishouPlatform] setKeepScreenOn threw",e)
        }
    }
    getWindowInfo() {
        return null
    }
    triggerGC(e) {
        var t;
        if(void 0===e&&(e="unspecified"),null!=(t=ks)&&t.triggerGC)try{
            ks.triggerGC(),this.logRealtime("info","gc","triggerGC requested",{
                reason:e
            })
        }catch(e){
            console.warn("[KuaishouPlatform] triggerGC failed",e)
        }
    }
    logRealtime(e,t,r,n) {
        var a;
        void 0===n&&(n={

        });
        var i=this.realtimeLogger;
        if(i){
            var o=null!=(a=i[e])?a:i.log;
            if(o)try{
                o.call(i,"["+t+"] "+r+" "+JSON.stringify(n))
            }catch(e){
                console.warn("[KuaishouPlatform] realtime log failed",e)
            }
        }
    }
    showRewardedVideo(_a0) {
        var e=r(n().mark((function e(t){
            var r,a,i,o=this;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if((a=this.platformConfig.ads.rewardedVideoAdUnitIds[t])&&null!=(r=ks)&&r.createRewardedVideoAd){
                        e.next=4;
                        break
                    }return console.warn("[KuaishouPlatform] missing rewarded video config",{
                        placement:t,appId:this.platformConfig.appId
                    }),e.abrupt("return",{
                        completed:!1,reason:"unavailable"
                    });
                    case 4:if(i=this.getRewardedAd(a)){
                        e.next=7;
                        break
                    }return e.abrupt("return",{
                        completed:!1,reason:"api_error"
                    });
                    case 7:return this.bridge.reportAdEvent({
                        ad_unit_id:a,ad_type:"reward",ad_activity:"show",ad_opportunity:t
                    }),e.abrupt("return",new Promise((function(e){
                        var r=!1,n=function(t){
                            r||(r=!0,null==i.offClose||i.offClose(s),null==i.offError||i.offError(u),e(t))
                        },s=function(e){
                            !1!==(null==e?void 0:e.isEnded)&&o.bridge.reportAdEvent({
                                ad_unit_id:a,ad_type:"reward",ad_activity:"close",ad_opportunity:t
                            }),n(!1!==(null==e?void 0:e.isEnded)?{
                                completed:!0
                            }:{
                                completed:!1,reason:"not_completed"
                            })
                        },u=function(e){
                            console.warn("[KuaishouPlatform] rewarded video error",{
                                placement:t,error:e
                            }),n({
                                completed:!1,reason:"show_failed"
                            })
                        };
                        try{
                            i.onClose(s),i.onError(u),i.show().catch((function(e){
                                if(!r)return i.load?i.load().then((function(){
                                    if(!r)return o.bridge.reportAdEvent({
                                        ad_unit_id:a,ad_type:"reward",ad_activity:"load",ad_opportunity:t
                                    }),i.show()
                                })).catch((function(e){
                                    console.warn("[KuaishouPlatform] rewarded video load/show failed",{
                                        placement:t,loadError:e
                                    }),n({
                                        completed:!1,reason:"load_failed"
                                    })
                                })):(console.warn("[KuaishouPlatform] rewarded video show failed",{
                                    placement:t,showError:e
                                }),void n({
                                    completed:!1,reason:"show_failed"
                                }))
                            }))
                        }catch(e){
                            console.warn("[KuaishouPlatform] rewarded video threw",e),n({
                                completed:!1,reason:"api_error"
                            })
                        }
                    })));
                    case 9:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    showInterstitial(_a0) {
        var e=r(n().mark((function e(t){
            var r,a,i,o,s;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!((i=Date.now())-this.lastInterstitialAt<9e4)){
                        e.next=3;
                        break
                    }return e.abrupt("return",!1);
                    case 3:if(o=this.platformConfig.ads.interstitialAdUnitId,this.platformConfig.ads.interstitialEnabled&&o&&null!=(r=ks)&&r.createInterstitialAd){
                        e.next=6;
                        break
                    }return e.abrupt("return",!1);
                    case 6:if(s=null!=(a=this.interstitialAd)?a:ks.createInterstitialAd({
                        adUnitId:o
                    })){
                        e.next=9;
                        break
                    }return e.abrupt("return",!1);
                    case 9:return this.interstitialAd=s,this.lastInterstitialAt=i,e.prev=11,this.bridge.reportAdEvent({
                        ad_unit_id:o,ad_type:"interstitial",ad_activity:"load",ad_opportunity:t
                    }),e.next=15,null==s.load?void 0:s.load();
                    case 15:return this.bridge.reportAdEvent({
                        ad_unit_id:o,ad_type:"interstitial",ad_activity:"show",ad_opportunity:t
                    }),e.next=18,s.show();
                    case 18:return e.abrupt("return",!0);
                    case 21:return e.prev=21,e.t0=e.catch(11),console.warn("[KuaishouPlatform] interstitial failed",{
                        placement:t,error:e.t0
                    }),e.abrupt("return",!1);
                    case 25:case"end":return e.stop()
                }
            }),e,this,[[11,21]])
        })));

        return e.apply(this,arguments)
    }
    shareAppMessage(e) {
        var t,r=this;
        return void 0===e&&(e={

        }),null!=(t=ks)&&t.shareAppMessage?new Promise((function(t){
            var n=!1,a=function(e){
                n||(n=!0,t(e))
            };
            try{
                null==ks.shareAppMessage||ks.shareAppMessage({
                    title:e.title,desc:e.desc,imageUrl:e.imageUrl,query:r.bridge.appendShareQuery(r.serializeShareQuery(e.query)),success:function(){
                        return a(!0)
                    },fail:function(e){
                        console.warn("[KuaishouPlatform] shareAppMessage failed",e),a(!1)
                    },complete:function(){
                        return a(!0)
                    }
                })
            }catch(e){
                console.warn("[KuaishouPlatform] shareAppMessage threw",e),a(!1)
            }
        })):Promise.resolve(!1)
    }
    navigateToSidebar() {
        var e=r(n().mark((function e(){
            return n().wrap((function(e){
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
        var e=r(n().mark((function e(){
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.abrupt("return",{
                        supported:!1,exists:!1,reason:"kuaishou"
                    });
                    case 1:case"end":return e.stop()
                }
            }),e)
        })));

        return e.apply(this,arguments)
    }
    addDesktopShortcut() {
        var e=r(n().mark((function e(){
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.abrupt("return",{
                        success:!1,reason:"kuaishou"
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
        var e=r(n().mark((function e(t){
            return n().wrap((function(e){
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
        var e=r(n().mark((function e(t){
            return n().wrap((function(e){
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
        var e=r(n().mark((function e(t){
            return n().wrap((function(e){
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
        var e=r(n().mark((function e(t){
            return n().wrap((function(e){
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
    trackEvent(e,t) {
        var r;
        if(void 0===t&&(t={

        }),null!=(r=ks)&&r.reportAnalytics)try{
            ks.reportAnalytics(e,t)
        }catch(e){
            console.warn("[KuaishouPlatform] report analytics failed",e)
        }
    }
    reportPartnerRoleLevel(e) {
        this.bridge.reportRoleLevel(e)
    }
    checkSensitiveText(_a0,_a1) {
        var e=r(n().mark((function e(t,r){
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return void 0===r&&(r=4),e.abrupt("return",this.bridge.checkSensitiveText(t,r));
                    case 2:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    getRewardedAd(e) {
        var t,r=this.rewardedAds.get(e);
        if(r)return r;
        if(null==(t=ks)||!t.createRewardedVideoAd)return null;
        try{
            var n=ks.createRewardedVideoAd({
                adUnitId:e
            });
            return n?(this.rewardedAds.set(e,n),n):null
        }catch(e){
            return console.warn("[KuaishouPlatform] createRewardedVideoAd failed",e),null
        }
    }
    preloadRewardedAds() {
        for(var e=this,t=this.platformConfig.ads.rewardedVideoAdUnitIds,r=new Set,n=function(){
            var n,o=i[a],s=t[o]; if(!s||r.has(s))return 1;
            r.add(s);
            var u=null==(n=e.getRewardedAd(s))||null==n.load?void 0:n.load();
            u&&u.then((function(){
                e.bridge.reportAdEvent({
                    ad_unit_id:s,ad_type:"reward",ad_activity:"load",ad_opportunity:o
                })
            })).catch((function(e){
                console.warn("[KuaishouPlatform] rewarded preload failed",{
                    placement:o,error:e
                })
            }))
        },a=0,i=Object.keys(t);
        a<i.length;
        a++)n()
    }
    schedulePostLobbyStartup() {
        var e=this;
        this.postLobbyStartupScheduled||(this.postLobbyStartupScheduled=!0,i.once(o.EVENT_AFTER_SCENE_LAUNCH,(function(){
            i.once(o.EVENT_AFTER_UPDATE,(function(){
                e.bridge.initAndLogin(),e.preloadRewardedAds()
            }))
        })))
    }
    installPartnerSdkConfig() {
        var e=globalThis;
        e.__MGSDK_CONFIG__?this.partnerSdkConfig=e.__MGSDK_CONFIG__:e.__MGSDK_CONFIG__=this.partnerSdkConfig
    }
    normalizeLaunchInfo(e) {
        var t,r=null!=e?e:{

        },n=null!=(t=r.scene)?t:r.from;
        return{
            scene:void 0===n?void 0:""+n,query:r.query,raw:e
        }
    }
    serializeShareQuery(e) {
        if(e)return"string"==typeof e?e:Object.keys(e).map((function(t){
            var r;
            return encodeURIComponent(t)+"="+encodeURIComponent(null!=(r=e[t])?r:"")
        })).join("&")
    }
    getRuntimeAppId() {
        try{
            var e,t,r,n,a=null==(e=ks)||null==e.getAccountInfoSync||null==(e=e.getAccountInfoSync())||null==(e=e.miniProgram)?void 0:e.appId;
            if(a)return a;
            var i=globalThis;
            return null!=(t=null!=(r=null==(n=i.__MGSDK_CONFIG__)?void 0:n.appId)?r:i.__MGSDK_PACKAGE_APPID__)?t:null
        }catch(e){
            return null
        }
    }
    get capabilities() {
        return{
            rewardedVideo:"undefined"!=typeof ks&&!!ks.createRewardedVideoAd,interstitial:"undefined"!=typeof ks&&!!ks.createInterstitialAd,sidebar:!1,shortcut:!1,gameClub:!1,realtimeLog:"undefined"!=typeof ks&&!!ks.getRealtimeLogManager,preferredFps:"undefined"!=typeof ks&&!!ks.setPreferredFramesPerSecond,keepScreenOn:"undefined"!=typeof ks&&!!ks.setKeepScreenOn,gc:"undefined"!=typeof ks&&!!ks.triggerGC,analytics:"undefined"!=typeof ks&&!!ks.reportAnalytics,share:"undefined"!=typeof ks&&!!ks.shareAppMessage,feedDirect:!1,feedSubscribe:!1,feedData:!1
        }
    }
}

const e = KuaishouPlatform;

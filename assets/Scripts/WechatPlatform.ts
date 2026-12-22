// @ts-nocheck
// 逆向生成自 chunks:///_virtual/WechatPlatform.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose, createClass, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy } from 'cc';
import { createPartnerSdkPackageConfig, DEFAULT_APP_ID_BY_PLATFORM, createPlatformAdConfig, getWechatShareMaterialConfig, hasWechatAdConfig } from './PlatformConfig';
import { scheduleRuntimeDelay } from './RuntimeTimer';
import { WechatIaaSdkService } from './WechatIaaSdkService';
import { isWechatDirectPlayDebugLaunchQuery } from './WechatDirectPlayAcquisitionParameters';

const t = extendsHelper;
const n = createForOfIteratorHelperLoose;
const r = createClass;
const a = asyncToGenerator;
const i = regeneratorRuntime;
const o = cclegacy;
const s = createPartnerSdkPackageConfig;
const c = DEFAULT_APP_ID_BY_PLATFORM;
const l = createPlatformAdConfig;
const u = getWechatShareMaterialConfig;
const d = hasWechatAdConfig;
const h = scheduleRuntimeDelay;
const f = WechatIaaSdkService;
const p = isWechatDirectPlayDebugLaunchQuery;

export class WechatPlatform {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        var e=this;
        this.name="wechat",this.iaaSdk=new f,this.launchInfo={

        },this.runtimeAppId=null,this.lastInterstitialAt=0,this.rewardedAds=new Map,this.interstitialAd=null,this.realtimeLogger=null,this.partnerSdkConfig=s("wechat",c.wechat),this.platformConfig=l("wechat",c.wechat),this.shareMaterialConfig=u(),this.lifecycleInstalled=!1,this.lastHideAt=0,this.pendingShare=null,this.partnerServicesStarted=!1,this.directPlayActivated=!1,this.directPlayAbandoned=!1,this.directStatusListenerInstalled=!1,this.hasObservedDirectAd=!1,this.hasObservedDirectAdMask=!1,this.feedLaunchInfo={
            isFeedDirect:!1,channel:"unknown",status:"unknown"
        },this.feedDirectStatusHandlers=new Set,this.directStatusChangeHandler=function(t){
            e.refreshDirectAdStatus(t)
        }
    }
    static isAvailable() {
        return"undefined"!=typeof wx
    }
    init() {
        var e=a(i().mark((function e(){
            var t,n,r,a,o,h,f;
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:this.realtimeLogger=null!=(t=null==(n=wx)||null==n.getRealtimeLogManager?void 0:n.getRealtimeLogManager())?t:null,null==(r=this.realtimeLogger)||null==r.setFilterMsg||r.setFilterMsg("cdyyg"),this.runtimeAppId=this.getRuntimeAppId(),f=null!=(a=this.runtimeAppId)?a:c.wechat,this.platformConfig=l("wechat",f),this.partnerSdkConfig=s("wechat",f),this.shareMaterialConfig=u(),this.installPartnerSdkConfig(),this.launchInfo=this.normalizeLaunchInfo(null==(o=wx)||null==o.getLaunchOptionsSync?void 0:o.getLaunchOptionsSync()),this.refreshDirectAdStatus(),this.installDirectStatusListener(),this.setKeepScreenOn(!0,"wechat_init"),this.installLifecycleListeners(),this.logRealtime("info","startup","init",{
                        scene:this.launchInfo.scene,app_id:this.platformConfig.appId,runtime_app_id:null!=(h=this.runtimeAppId)?h:"unknown",channel_id:this.partnerSdkConfig.channelId,game_id:this.partnerSdkConfig.gameId,app_configured:d(this.runtimeAppId)?1:0
                    }),this.startPartnerServicesOnce();
                    case 15:case"end":return e.stop()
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
    isFromSidebar() {
        return!1
    }
    setPreferredFramesPerSecond(e,t) {
        var n;
        if(void 0===t&&(t="unspecified"),null!=(n=wx)&&n.setPreferredFramesPerSecond){
            var r=Math.max(1,Math.floor(e));
            try{
                wx.setPreferredFramesPerSecond(r),this.logRealtime("info","fps","preferred fps set",{
                    fps:r,reason:t
                })
            }catch(e){
                try{
                    wx.setPreferredFramesPerSecond({
                        fps:r
                    })
                }catch(e){
                    console.warn("[WechatPlatform] setPreferredFramesPerSecond failed",e)
                }
            }
        }
    }
    reportStartupInteractive(e) {
        var t,n,r;
        if(!this.isDirectPlayPending()){
            var a=null!=(t=null==(n=wx)?void 0:n.reportAnalytics)?t:null==(r=wx)?void 0:r.reportEvent;
            if(a)try{
                var i;
                a.call(wx,"startup_interactive",{
                    scene:null!=(i=this.launchInfo.scene)?i:"unknown",cost_ms:Math.max(0,Math.round(e))
                })
            }catch(e){
                console.warn("[WechatPlatform] reportEvent failed",e)
            }
        }
    }
    setKeepScreenOn(e,t) {
        var n,r=this;
        if(void 0===t&&(t="unspecified"),null!=(n=wx)&&n.setKeepScreenOn)try{
            wx.setKeepScreenOn({
                keepScreenOn:e,success:function(){
                    r.logRealtime("info","screen","keep screen on set",{
                        keep_screen_on:e?1:0,reason:t
                    })
                },fail:function(e){
                    console.warn("[WechatPlatform] setKeepScreenOn failed",e)
                }
            })
        }catch(e){
            console.warn("[WechatPlatform] setKeepScreenOn threw",e)
        }
    }
    getWindowInfo() {
        var e,t,n,r,a=this.readWindowInfo(),i=null!=(e=null!=(t=null==a?void 0:a.windowWidth)?t:null==a?void 0:a.screenWidth)?e:0,o=null!=(n=null!=(r=null==a?void 0:a.windowHeight)?r:null==a?void 0:a.screenHeight)?n:0;
        return i<=0||o<=0?null:{
            width:i,height:o,pixelRatio:null==a?void 0:a.pixelRatio,raw:a
        }
    }
    triggerGC(e) {
        var t;
        if(void 0===e&&(e="unspecified"),null!=(t=wx)&&t.triggerGC)try{
            wx.triggerGC(),this.logRealtime("info","gc","triggerGC requested",{
                reason:e
            })
        }catch(e){
            console.warn("[WechatPlatform] triggerGC failed",e)
        }
    }
    logRealtime(e,t,n,r) {
        var a;
        if(void 0===r&&(r={

        }),!this.isDirectPlayPending()){
            var i=this.realtimeLogger;
            if(i){
                var o=null!=(a=i[e])?a:i.log;
                if(o)try{
                    o.call(i,"["+t+"] "+n+" "+JSON.stringify(r))
                }catch(e){
                    console.warn("[WechatPlatform] realtime log failed",e)
                }
            }
        }
    }
    showRewardedVideo(_a0) {
        var e=a(i().mark((function e(t){
            var n,r,a,o=this;
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!this.isDirectPlayPending()){
                        e.next=2;
                        break
                    }return e.abrupt("return",{
                        completed:!1,reason:"unavailable"
                    });
                    case 2:if((r=this.platformConfig.ads.rewardedVideoAdUnitIds[t])&&null!=(n=wx)&&n.createRewardedVideoAd){
                        e.next=5;
                        break
                    }return e.abrupt("return",{
                        completed:!1,reason:"unavailable"
                    });
                    case 5:if(a=this.getRewardedAd(r)){
                        e.next=8;
                        break
                    }return e.abrupt("return",{
                        completed:!1,reason:"api_error"
                    });
                    case 8:return this.iaaSdk.reportAdEvent({
                        ad_unit_id:r,ad_type:"reward",ad_activity:"show",ad_opportunity:t
                    }),e.abrupt("return",new Promise((function(e){
                        var n=!1,i=!1,s=null,c=function(){
                            s&&(s.cancel(),s=null)
                        },l=function(t){
                            n||(n=!0,c(),null==a.offClose||a.offClose(f),null==a.offError||a.offError(p),e(t))
                        },u=function(e){
                            c(),s=h((function(){
                                n||i||(console.warn("[WechatPlatform] rewarded video open timed out",{
                                    placement:t,stage:e
                                }),l({
                                    completed:!1,reason:"open_timeout"
                                }))
                            }),6)
                        },d=function(){
                            n||(i=!0,c())
                        },f=function(e){
                            o.iaaSdk.reportAdEvent({
                                ad_unit_id:r,ad_type:"reward",ad_activity:"close",ad_opportunity:t
                            }),l(!1!==(null==e?void 0:e.isEnded)?{
                                completed:!0
                            }:{
                                completed:!1,reason:"not_completed"
                            })
                        },p=function(e){
                            console.warn("[WechatPlatform] rewarded video error",{
                                placement:t,error:e
                            }),l({
                                completed:!1,reason:"show_failed"
                            })
                        };
                        try{
                            a.onClose(f),a.onError(p),u("show"),a.show().then(d).catch((function(){
                                return a.load().then((function(){
                                    if(!n)return o.iaaSdk.reportAdEvent({
                                        ad_unit_id:r,ad_type:"reward",ad_activity:"load",ad_opportunity:t
                                    }),u("retry_show"),a.show().then(d)
                                })).catch((function(){
                                    return l({
                                        completed:!1,reason:"load_failed"
                                    })
                                }))
                            }))
                        }catch(e){
                            console.warn("[WechatPlatform] rewarded video threw",e),l({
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
        var e=a(i().mark((function e(t){
            var n,r,a,o,s;
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!this.isDirectPlayPending()){
                        e.next=2;
                        break
                    }return e.abrupt("return",!1);
                    case 2:if(!((a=Date.now())-this.lastInterstitialAt<9e4)){
                        e.next=5;
                        break
                    }return e.abrupt("return",!1);
                    case 5:if(o=this.platformConfig.ads.interstitialAdUnitId,this.platformConfig.ads.interstitialEnabled&&o&&null!=(n=wx)&&n.createInterstitialAd){
                        e.next=8;
                        break
                    }return e.abrupt("return",!1);
                    case 8:return s=null!=(r=this.interstitialAd)?r:wx.createInterstitialAd({
                        adUnitId:o
                    }),this.interstitialAd=s,this.lastInterstitialAt=a,e.prev=11,this.iaaSdk.reportAdEvent({
                        ad_unit_id:o,ad_type:"interstitial",ad_activity:"load",ad_opportunity:t
                    }),e.next=15,null==s.load?void 0:s.load();
                    case 15:return this.iaaSdk.reportAdEvent({
                        ad_unit_id:o,ad_type:"interstitial",ad_activity:"show",ad_opportunity:t
                    }),e.next=18,s.show();
                    case 18:return e.abrupt("return",!0);
                    case 21:return e.prev=21,e.t0=e.catch(11),console.warn("[WechatPlatform] interstitial failed",{
                        placement:t,error:e.t0
                    }),e.abrupt("return",!1);
                    case 25:case"end":return e.stop()
                }
            }),e,this,[[11,21]])
        })));

        return e.apply(this,arguments)
    }
    shareAppMessage(e) {
        var t,n=this;
        if(void 0===e&&(e={

        }),null==(t=wx)||!t.shareAppMessage)return Promise.resolve(!1);
        if(this.installLifecycleListeners(),!wx.onShow||!wx.onHide)return console.warn("[WechatPlatform] share lifecycle APIs unavailable."),Promise.resolve(!1);
        var r=this.iaaSdk.appendShareQuery(this.serializeShareQuery(e.query));
        this.settlePendingShare(!1);
        try{
            var a=new Promise((function(e){
                n.pendingShare={
                    startedAt:Date.now(),resolve:e
                }
            })),i={
                title:e.title,desc:e.desc,imageUrl:this.shareMaterialConfig.imageUrl,query:r
            };
            return wx.shareAppMessage(i),a
        }catch(e){
            return console.warn("[WechatPlatform] shareAppMessage threw",e),this.settlePendingShare(!1),Promise.resolve(!1)
        }
    }
    navigateToSidebar() {
        var e=a(i().mark((function e(){
            return i().wrap((function(e){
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
        var e=a(i().mark((function e(){
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.abrupt("return",{
                        supported:!1,exists:!1,reason:"wechat"
                    });
                    case 1:case"end":return e.stop()
                }
            }),e)
        })));

        return e.apply(this,arguments)
    }
    addDesktopShortcut() {
        var e=a(i().mark((function e(){
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.abrupt("return",{
                        success:!1,reason:"wechat"
                    });
                    case 1:case"end":return e.stop()
                }
            }),e)
        })));

        return e.apply(this,arguments)
    }
    createGameClubButton(e) {
        if(this.isDirectPlayPending())return null;
        var t=this.resolveGameClubButtonFactory(),n=t.factory,r=t.owner;
        if(!n)return console.warn("[WechatPlatform] createGameClubButton unavailable."),null;
        var a=e.onTap,i=this.createGameClubButtonRequest(e);
        try{
            var o=n.call(r,i);
            return o?(a&&o.onTap&&o.onTap(a),null==o.show||o.show(),{
                show:function(){
                    return null==o.show?void 0:o.show()
                },hide:function(){
                    return null==o.hide?void 0:o.hide()
                },destroy:function(){
                    a&&o.offTap&&o.offTap(a),null==o.destroy||o.destroy()
                }
            }):(console.warn("[WechatPlatform] createGameClubButton returned empty handle."),null)
        }catch(e){
            return console.warn("[WechatPlatform] createGameClubButton threw",e),null
        }
    }
    checkFeedSubscribeStatus(_a0) {
        var e=a(i().mark((function e(t){
            return i().wrap((function(e){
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
        var e=a(i().mark((function e(t){
            return i().wrap((function(e){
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
        var e=a(i().mark((function e(t){
            return i().wrap((function(e){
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
        var e=a(i().mark((function e(t){
            return i().wrap((function(e){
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
        var n,r,a;
        if(void 0===t&&(t={

        }),!this.isDirectPlayPending()){
            var i=null!=(n=null==(r=wx)?void 0:r.reportAnalytics)?n:null==(a=wx)?void 0:a.reportEvent;
            if(i)try{
                i.call(wx,e,t)
            }catch(e){
                console.warn("[WechatPlatform] report analytics failed",e)
            }
        }
    }
    reportPartnerRoleLevel(e) {
        try{
            this.iaaSdk.reportRoleLevel(e)
        }catch(e){
            console.warn("[WechatPlatform] partner role level report failed",e)
        }
    }
    recordRewardedVideoPredictionClick(e) {
        this.iaaSdk.recordRewardedVideoPredictionClick(e)
    }
    reportRewardedVideoPrediction(e) {
        this.iaaSdk.reportRewardedVideoPrediction(e)
    }
    checkSensitiveText(_a0,_a1) {
        var e=a(i().mark((function e(t,n){
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.abrupt("return",!0);
                    case 2:case"end":return e.stop()
                }
            }),e)
        })));

        return e.apply(this,arguments)
    }
    readWindowInfo() {
        try{
            var e,t,n,r;
            return null!=(e=null!=(t=null==(n=wx)||null==n.getWindowInfo?void 0:n.getWindowInfo())?t:null==(r=wx)||null==r.getSystemInfoSync?void 0:r.getSystemInfoSync())?e:null
        }catch(e){
            return console.warn("[WechatPlatform] getWindowInfo failed",e),null
        }
    }
    resolveGameClubButtonFactory() {
        var e;
        if(null!=(e=wx)&&e.createGameClubButton)return{
            factory:wx.createGameClubButton,owner:wx
        };
        var t=this.getMiniGameCommon();
        return null!=t&&t.createGameClubButton?{
            factory:t.createGameClubButton,owner:t
        }:{
            factory:null,owner:null
        }
    }
    getMiniGameCommon() {
        var e,t,n,r=globalThis;
        return null!=(e=null!=(t=r.miniGameCommon)?t:null==(n=r.GameGlobal)?void 0:n.miniGameCommon)?e:null
    }
    createGameClubButtonRequest(e) {
        var n=this.normalizeGameClubButtonStyle(e.style),r={
            type:"text",text:"",icon:"light",style:t({

            },n,{
                color:"rgba(0,0,0,0)",fontSize:1,textAlign:"center",lineHeight:n.height,backgroundColor:"rgba(0,0,0,0)",borderColor:"rgba(0,0,0,0)",borderWidth:0,borderRadius:0
            })
        };
        return e.openlink&&(r.openlink=e.openlink,r.hasRedDot=e.hasRedDot),r
    }
    normalizeGameClubButtonStyle(e) {
        return{
            left:Math.max(0,Math.round(e.left)),top:Math.max(0,Math.round(e.top)),width:Math.max(1,Math.round(e.width)),height:Math.max(1,Math.round(e.height))
        }
    }
    getRewardedAd(e) {
        var t,n=this.rewardedAds.get(e);
        if(n)return n;
        if(null==(t=wx)||!t.createRewardedVideoAd)return null;
        try{
            var r=wx.createRewardedVideoAd({
                adUnitId:e
            });
            return this.rewardedAds.set(e,r),r
        }catch(e){
            return console.warn("[WechatPlatform] createRewardedVideoAd failed",e),null
        }
    }
    installPartnerSdkConfig() {
        var e=globalThis;
        e.__MGSDK_CONFIG__?this.partnerSdkConfig=e.__MGSDK_CONFIG__:e.__MGSDK_CONFIG__=this.partnerSdkConfig
    }
    installLifecycleListeners() {
        var e,t,n=this;
        this.lifecycleInstalled||(this.lifecycleInstalled=!0,null==(e=wx)||null==e.onHide||e.onHide((function(){
            n.lastHideAt=Date.now(),n.logRealtime("info","lifecycle","onHide")
        })),null==(t=wx)||null==t.onShow||t.onShow((function(e){
            var t=Date.now();
            n.launchInfo=n.normalizeLaunchInfo(e),n.refreshDirectAdStatus(),n.setKeepScreenOn(!0,"wechat_on_show"),n.logRealtime("info","lifecycle","onShow",{
                scene:n.launchInfo.scene
            }),n.resolvePendingShareFromShow(t)
        })))
    }
    startPartnerServicesOnce() {
        this.partnerServicesStarted||this.directPlayAbandoned||this.isDirectPlayPending()||(this.partnerServicesStarted=!0,this.iaaSdk.activateAndInit(),this.preloadRewardedAds())
    }
    installDirectStatusListener() {
        var e;
        if(!this.directStatusListenerInstalled&&null!=(e=wx)&&e.onDirectAdStatusChange)try{
            wx.onDirectAdStatusChange(this.directStatusChangeHandler),this.directStatusListenerInstalled=!0
        }catch(e){
            console.warn("[WechatPlatform] onDirectAdStatusChange failed",e)
        }
    }
    refreshDirectAdStatus(e) {
        void 0===e&&(e=this.readDirectAdStatus());
        var t=this.feedLaunchInfo,n=this.createFeedLaunchInfoFromDirectAdStatus(e);
        n.isFeedDirect&&"exit"===n.status&&!this.directPlayActivated&&(this.directPlayAbandoned=!0),this.directPlayAbandoned&&n.isFeedDirect&&(n.status="exit");
        var r=t.isFeedDirect!==n.isFeedDirect||t.status!==n.status||t.scene!==n.scene;
        this.feedLaunchInfo=n,n.isFeedDirect&&"active"===n.status&&!this.directPlayAbandoned&&(this.directPlayActivated=!0,this.startPartnerServicesOnce()),r&&this.notifyFeedDirectStatusChange(),this.startPartnerServicesOnce()
    }
    createFeedLaunchInfoFromDirectAdStatus(e) {
        var t="1387"===this.launchInfo.scene,n=p(this.launchInfo.query),r=!0===(null==e?void 0:e.isInMask),a=!0===(null==e?void 0:e.isInDirectGameAd),i=!0===(null==e?void 0:e.isEndByAbnormal);
        if(!(r||a||i||t||n||this.hasObservedDirectAd))return{
            isFeedDirect:!1,scene:this.launchInfo.scene,channel:"unknown",status:"unknown"
        };
        this.hasObservedDirectAd=!0,r&&(this.hasObservedDirectAdMask=!0);
        var o=this.hasObservedDirectAdMask&&!r,s=i?"exit":r?"prelaunch":a||this.directPlayActivated||o?"active":"prelaunch";
        return{
            isFeedDirect:!0,scene:this.launchInfo.scene,channel:"acquisition",status:s
        }
    }
    readDirectAdStatus() {
        try{
            var e;
            return null==(e=wx)||null==e.getDirectAdStatusSync?void 0:e.getDirectAdStatusSync()
        }catch(e){
            return void console.warn("[WechatPlatform] getDirectAdStatusSync failed",e)
        }
    }
    isDirectPlayPending() {
        return this.feedLaunchInfo.isFeedDirect&&!this.directPlayActivated
    }
    notifyFeedDirectStatusChange() {
        if(!(this.feedDirectStatusHandlers.size<=0))for(var e,t=this.getFeedLaunchInfo(),r=n(this.feedDirectStatusHandlers); !(e=r()).done;
        ){
            (0,e.value)(t)
        }
    }
    resolvePendingShareFromShow(e) {
        var t=this.pendingShare;
        if(t){
            var n=this.lastHideAt>=t.startedAt?Math.max(0,e-this.lastHideAt):0,r=n>2e3;
            this.pendingShare=null,this.logRealtime("info","share","lifecycle result",{
                success:r?1:0,hide_elapsed_ms:n
            }),t.resolve(r)
        }
    }
    settlePendingShare(e) {
        var t=this.pendingShare;
        t&&(this.pendingShare=null,t.resolve(e))
    }
    preloadRewardedAds() {
        var e=this;
        if(!this.isDirectPlayPending())for(var t=this.platformConfig.ads.rewardedVideoAdUnitIds,n=new Set,r=function(){
            var r,o=i[a],s=t[o]; if(!s||n.has(s))return 1;
            n.add(s),null==(r=e.getRewardedAd(s))||r.load().then((function(){
                e.iaaSdk.reportAdEvent({
                    ad_unit_id:s,ad_type:"reward",ad_activity:"load",ad_opportunity:o
                })
            })).catch((function(e){
                console.warn("[WechatPlatform] rewarded preload failed",{
                    placement:o,error:e
                })
            }))
        },a=0,i=Object.keys(t);
        a<i.length;
        a++)r()
    }
    normalizeLaunchInfo(e) {
        var t=null!=e?e:{

        };
        return{
            scene:void 0===t.scene?void 0:""+t.scene,query:t.query,raw:e
        }
    }
    serializeShareQuery(e) {
        if(e)return"string"==typeof e?e:Object.keys(e).map((function(t){
            var n;
            return encodeURIComponent(t)+"="+encodeURIComponent(null!=(n=e[t])?n:"")
        })).join("&")
    }
    getRuntimeAppId() {
        try{
            var e,t;
            return null!=(e=null==(t=wx)||null==t.getAccountInfoSync||null==(t=t.getAccountInfoSync())||null==(t=t.miniProgram)?void 0:t.appId)?e:null
        }catch(e){
            return null
        }
    }
    get capabilities() {
        return{
            rewardedVideo:"undefined"!=typeof wx&&!!wx.createRewardedVideoAd,interstitial:"undefined"!=typeof wx&&!!wx.createInterstitialAd,sidebar:!1,shortcut:!1,gameClub:"undefined"!=typeof wx,realtimeLog:"undefined"!=typeof wx&&!!wx.getRealtimeLogManager,preferredFps:"undefined"!=typeof wx&&!!wx.setPreferredFramesPerSecond,keepScreenOn:"undefined"!=typeof wx&&!!wx.setKeepScreenOn,gc:"undefined"!=typeof wx&&!!wx.triggerGC,analytics:!("undefined"==typeof wx||!wx.reportAnalytics&&!wx.reportEvent),share:"undefined"!=typeof wx&&!!wx.shareAppMessage,feedDirect:!("undefined"==typeof wx||!wx.getDirectAdStatusSync&&!wx.onDirectAdStatusChange),feedSubscribe:!1,feedData:!1
        }
    }
}

const e = WechatPlatform;

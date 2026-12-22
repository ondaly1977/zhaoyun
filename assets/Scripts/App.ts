// @ts-nocheck
// 逆向生成自 chunks:///_virtual/App.ts（System.register 反编译，局部变量名已混淆）
import { asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, director, Director } from 'cc';
import { GlobalFontManager } from './GlobalFontManager';
import { SceneKeys } from './SceneKeys';
import { ANALYTICS_EVENTS } from './AnalyticsKeys';
import { PlatformSDK } from './PlatformSDK';
import { AnalyticsSDK } from './AnalyticsSDK';
import { DouyinThAnalytics } from './DouyinThAnalytics';
import { DouyinFeedRevisitService } from './DouyinFeedRevisitService';
import { AppStartupPreloader } from './AppStartupPreloader';
import { StaminaService } from './StaminaService';
import { CloudSaveService } from './CloudSaveService';
import { MoneyTreeService } from './MoneyTreeService';
import { isForceLobbyOnStartupEnabled, isMoneyTreeEnabled } from './ReleaseFeatureFlags';
import { installCocosEventOffPatch } from './CocosEventOffPatch';
import { installCocosGetComponentNullTypeGuard } from './CocosGetComponentNullTypeGuard';
import { installRuntimeLogFilter } from './RuntimeLog';
import { RuntimeSentinel } from './RuntimeSentinel';
import { GameFlowState } from './GameFlowState';
import { DirectPlayActivationService } from './DirectPlayActivationService';
import { getDirectPlayCustomerAcquisitionStart } from './DirectPlayCustomerAcquisitionFlow';
import { hasLocalPlayerProgressData } from './DouyinCustomerAcquisitionFlow';
import { WechatAmsService } from './WechatAmsService';
import { WechatIaaEventTracker } from './WechatIaaEventTracker';
import { BattleRemoteControlService } from './BattleRemoteControlService';
import { scheduleRuntimeDelay } from './RuntimeTimer';
import { DOUYIN_NEW_USER_STATUS_TIMEOUT_MS, shouldAutoStartDouyinNewUserFirstBattle } from './DouyinNewUserStartupFlow';

const e = asyncToGenerator;
const n = regeneratorRuntime;
const r = cclegacy;
const i = director;
const a = Director;
const o = GlobalFontManager;
const s = SceneKeys;
const c = ANALYTICS_EVENTS;
const u = PlatformSDK;
const l = AnalyticsSDK;
const f = DouyinThAnalytics;
const p = DouyinFeedRevisitService;
const d = AppStartupPreloader;
const h = StaminaService;
const S = CloudSaveService;
const y = MoneyTreeService;
const g = isMoneyTreeEnabled;
const b = installCocosEventOffPatch;
const P = installCocosGetComponentNullTypeGuard;
const m = installRuntimeLogFilter;
const v = RuntimeSentinel;
const A = GameFlowState;
const w = DirectPlayActivationService;
const D = getDirectPlayCustomerAcquisitionStart;
const L = hasLocalPlayerProgressData;
const k = WechatAmsService;
const F = WechatIaaEventTracker;
const C = BattleRemoteControlService;
const E = scheduleRuntimeDelay;
const x = DOUYIN_NEW_USER_STATUS_TIMEOUT_MS;
const T = shouldAutoStartDouyinNewUserFirstBattle;

export class App {
    [key: string]: any;
    static [key: string]: any;
    static start(_a0) {
        var t=e(n().mark((function t(e){
            var r,i,a,o,c,l,f,S;
            return n().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(void 0===e&&(e={

                    }),P(),m(),b(),v.install(),this.markStartupStart(),!this.started){
                        t.next=9;
                        break
                    }return null==e.onProgress||e.onProgress(1,"加载完成"),t.abrupt("return");
                    case 9:if(!this.isStarting){
                        t.next=12;
                        break
                    }return null==e.onProgress||e.onProgress(.5,"启动中"),t.abrupt("return");
                    case 12:return this.isStarting=!0,t.prev=13,null==e.onProgress||e.onProgress(.04,"初始化"),t.next=17,this.initManagers();
                    case 17:if(!w.isAbandoned()){
                        t.next=21;
                        break
                    }return this.started=!0,null==e.onProgress||e.onProgress(1,"已退出直玩"),t.abrupt("return");
                    case 21:if(isForceLobbyOnStartupEnabled())return t.abrupt("return",this.finishLobbyStartup(e));
                    if(r=u.getFeedLaunchInfo(),i=D(r,this.initialLocalNewUser),a=!!i&&A.allowDirectPlaySandboxBattleEntry(i.trialOrder,i.isLocalNewUser,i.customization),!(o=!a&&!r.isFeedDirect&&"douyin"===u.current.name&&this.initialLocalNewUser)){
                        t.next=31;
                        break
                    }return t.next=28,this.getStartupPlayerStatusWithinTimeout();
                    case 28:t.t0=t.sent,t.next=32;
                    break;
                    case 31:t.t0="unknown";
                    case 32:return c=t.t0,o&&console.info("[App] Douyin startup player status resolved.",{
                        initialLocalNewUser:this.initialLocalNewUser,serverPlayerStatus:c
                    }),l=T({
                        platform:u.current.name,initialLocalNewUser:this.initialLocalNewUser,serverPlayerStatus:c,directPlayPrepared:a,isFeedDirectLaunch:r.isFeedDirect,hasStartStamina:h.canStartGame()
                    }),f="battle",!a&&!l&&(h.consumeStartCost(),A.allowBattleEntry()),null==e.onProgress||e.onProgress(.12,"battle"===f?"准备第一关":"准备大厅"),t.prev=37,t.next=40,d.preloadCritical(f,(function(t,n){
                        null==e.onProgress||e.onProgress(.12+.76*t,n)
                    }));
                    case 40:t.next=55;
                    break;
                    case 42:if(t.prev=42,t.t1=t.catch(37),"battle"!==f){
                        t.next=54;
                        break
                    }if(a&&A.rollbackDirectPlayBattleEntryBeforeSceneLoad(),console.warn("[App] First-battle critical preload failed; falling back to lobby.",t.t1),!w.isAbandoned()){
                        t.next=51;
                        break
                    }return this.started=!0,null==e.onProgress||e.onProgress(1,"已退出直玩"),t.abrupt("return");
                    case 51:return t.next=53,this.finishLobbyStartup(e);
                    case 53:return t.abrupt("return");
                    case 54:throw t.t1;
                    case 55:if(!w.isAbandoned()){
                        t.next=60;
                        break
                    }return a&&A.rollbackDirectPlayBattleEntryBeforeSceneLoad(),this.started=!0,null==e.onProgress||e.onProgress(1,"已退出直玩"),t.abrupt("return");
                    case 60:if("battle"!==f){
                        t.next=84;
                        break
                    }if(null==e.onProgress||e.onProgress(.92,"进入第一关"),w.isActive()&&A.commitDirectPlaySandboxBattleEntry(),S=!1,!l){
                        t.next=73;
                        break
                    }S=h.consumeStartCost(),A.allowDouyinNewUserStartupBattleEntry(),p.prefetchSubscribeStatusOnBattleEnter();
                    case 73:return t.prev=73,t.next=76,this.enterScene(s.Battle);
                    case 76:t.next=82;
                    break;
                    case 78:throw t.prev=78,t.t2=t.catch(73),a?A.rollbackDirectPlayBattleEntryBeforeSceneLoad():l&&(A.rollbackDouyinNewUserStartupBattleEntry(),S&&h.add(h.startCost)),t.t2;
                    case 82:t.next=87;
                    break;
                    case 84:return null==e.onProgress||e.onProgress(.92,"进入大厅"),t.next=87,this.enterScene(s.Lobby);
                    case 87:this.started=!0,this.reportLoadCompleteWhenAllowed(),this.preloadDeferredAfterFirstDraw(f),null==e.onProgress||e.onProgress(1,"加载完成");
                    case 91:return t.prev=91,this.isStarting=!1,t.finish(91);
                    case 94:case"end":return t.stop()
                }
            }),t,this,[[13,,91,94],[37,42],[73,78]])
        })));

        return t.apply(this,arguments)
    }
    static markStartupStart() {
        this.started||this.isStarting||u.markStartupStart()
    }
    static getStartupPlayerStatusWithinTimeout() {
        return new Promise((function(t){
            var e=!1,n=function(n){
                e||(e=!0,r.cancel(),t(n))
            },r=E((function(){
                return n("unknown")
            }),x/1e3);
            S.getStartupPlayerStatus().then(n,(function(){
                return n("unknown")
            }))
        }))
    }
    static finishLobbyStartup(_a0) {
        var t=e(n().mark((function t(e){
            return n().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:return null==e.onProgress||e.onProgress(.12,"准备大厅"),t.next=3,d.preloadCritical("lobby",(function(t,n){
                        null==e.onProgress||e.onProgress(.12+.76*t,n)
                    }));
                    case 3:return null==e.onProgress||e.onProgress(.92,"进入大厅"),t.next=6,this.enterScene(s.Lobby);
                    case 6:this.started=!0,this.reportLoadCompleteWhenAllowed(),this.preloadDeferredAfterFirstDraw("lobby"),null==e.onProgress||e.onProgress(1,"加载完成");
                    case 10:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    static enterScene(_a0) {
        var t=e(n().mark((function t(e){
            return n().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:return t.abrupt("return",new Promise((function(t,n){
                        i.once(a.EVENT_END_FRAME,(function(){
                            i.loadScene(e,(function(e){
                                e?n(e):(o.applyToCurrentScene().catch((function(t){
                                    console.error("[App] Failed to apply global custom font.",t)
                                })),t())
                            }))||n(new Error("[App] Failed to start loading scene "+e))
                        }))
                    })));
                    case 1:case"end":return t.stop()
                }
            }),t)
        })));

        return t.apply(this,arguments)
    }
    static initManagers() {
        var t=e(n().mark((function t(){
            var e=this;
            return n().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:return t.next=2,u.init();
                    case 2:this.initialLocalNewUser=!L(),w.initialize({
                        getCurrentInfo:function(){
                            return u.getFeedLaunchInfo()
                        },subscribe:function(t){
                            return u.onFeedDirectStatusChange(t)
                        }
                    }),this.directPlayActivationDisposer||(this.directPlayActivationDisposer=w.onActivated((function(){
                        A.commitDirectPlaySandboxBattleEntry(),e.startBusinessManagers(),e.directPlayLoadCompletePending&&(e.directPlayLoadCompletePending=!1,f.trackLoadComplete())
                    }))),u.setKeepScreenOn(!0,this.EVENT.APP_START),this.startBusinessManagers();
                    case 7:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    static startBusinessManagers() {
        this.businessManagersStarted||w.isBusinessActionBlocked()||(this.businessManagersStarted=!0,l.init(),f.trackInit(),C.init(),F.configureTutorialLifecycle(this.initialLocalNewUser),k.activateOnce(this.initialLocalNewUser),S.init().catch((function(t){
            console.warn("[App] Cloud save init failed.",t)
        })),this.initStorage())
    }
    static initStorage() {
        h.init(),g()&&y.init()
    }
    static preloadDeferredAfterFirstDraw(t) {
        "lobby"!==t&&i.once(a.EVENT_AFTER_DRAW,(function(){
            d.releaseUnusedTargetAssets(t),d.preloadDeferred(t).catch((function(t){
                console.warn("[App] Deferred startup preload failed.",t)
            }))
        }))
    }
    static reportLoadCompleteWhenAllowed() {
        var t=this;
        i.once(a.EVENT_AFTER_DRAW,(function(){
            return t.reportLoadCompleteAfterFirstDraw()
        }))
    }
    static reportLoadCompleteAfterFirstDraw() {
        if(w.isBusinessActionBlocked())return this.directPlayLoadCompletePending=u.getFeedLaunchInfo().isFeedDirect,void(this.directPlayLoadCompletePending&&F.reportLoadFinish());
        this.directPlayLoadCompletePending=!1,f.trackLoadComplete(),F.reportLoadFinish()
    }
}

const t = App;

App.EVENT=c,App.started=!1,App.isStarting=!1,App.businessManagersStarted=!1,App.initialLocalNewUser=!1,App.directPlayActivationDisposer=null,App.directPlayLoadCompletePending=!1

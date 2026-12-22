// @ts-nocheck
// 逆向生成自 chunks:///_virtual/RunFlowController.ts（System.register 反编译，局部变量名已混淆）
import { asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy } from 'cc';
import { App } from './App';
import { GameFlowState } from './GameFlowState';
import { getRunFlowRoute, getBattleRunRouteId, getRouteTargetScene } from './RunFlowRoutes';
import { DouyinFeedRevisitService } from './DouyinFeedRevisitService';
import { isDouyinOpenHarmonyRuntime } from './DouyinRuntimeEnvironment';
import { PlatformSDK } from './PlatformSDK';
import { WechatLevelEventReporter } from './WechatLevelEventReporter';
import { ResourceLoadCache } from './ResourceLoadCache';

const t = asyncToGenerator;
const n = regeneratorRuntime;
const r = cclegacy;
const o = App;
const a = GameFlowState;
const s = getRunFlowRoute;
const u = getBattleRunRouteId;
const i = getRouteTargetScene;
const l = DouyinFeedRevisitService;
const c = isDouyinOpenHarmonyRuntime;
const f = PlatformSDK;
const p = WechatLevelEventReporter;
const d = ResourceLoadCache;

var h = ["prefabs/battle/","prefabs/ui/pages/BattlePage","prefabs/ui/pages/ResultPage","textures/battle/","textures/ui/skill/","textures/backgrounds/bg_battle","textures/backgrounds/bg_lose","textures/backgrounds/ending","textures/backgrounds/leitai"];

export class RunFlowController {
    [key: string]: any;
    static [key: string]: any;
    static getRoute(e) {
        return s(e)
    }
    static enterLobby() {
        var e=t(n().mark((function e(){
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return this.abandonDirectPlayBattleSession(),e.next=3,this.enterRouteTargetScene("lobbyHome");
                    case 3:this.releaseOpenHarmonyBattleResources(),f.triggerGC("return_lobby_after_battle");
                    case 5:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static startBattle(_a0,_a1) {
        var e=t(n().mark((function e(t,r){
            var o;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(void 0===t&&(t="normal"),void 0===r&&(r={

                    }),p.notifyBattleStartRequested({
                        mode:t,trialOrder:r.trialOrder
                    }),"heroWeaponActionTest"!==t){
                        e.next=7;
                        break
                    }a.allowHeroWeaponActionTestBattleEntry(),e.next=13;
                    break;
                    case 7:if("huaguoshanDefense"!==t){
                        e.next=12;
                        break
                    }if(a.allowHuaguoshanDefenseBattleEntry()){
                        e.next=10;
                        break
                    }throw new Error("Huaguoshan defense is disabled or locked");
                    case 10:e.next=13;
                    break;
                    case 12:"trialTest"===t?a.allowTrialTestBattleEntry(null!=(o=r.trialOrder)?o:1,r.currentCycle):(a.allowBattleEntry(r.trialOrder,!0===r.directPlayCustomerAcquisitionNewUser||!0===r.douyinCustomerAcquisitionNewUser,!0===r.directPlayCustomerAcquisition,!0===r.preserveMainlineProgress,r.directPlayCustomization),!0!==r.preserveMainlineProgress&&l.prefetchSubscribeStatusOnBattleEnter());
                    case 13:return e.prev=13,e.next=16,this.enterRouteTargetScene(u(t));
                    case 16:e.next=22;
                    break;
                    case 18:throw e.prev=18,e.t0=e.catch(13),a.rollbackDirectPlayBattleEntryBeforeSceneLoad(),e.t0;
                    case 22:case"end":return e.stop()
                }
            }),e,this,[[13,18]])
        })));

        return e.apply(this,arguments)
    }
    static consumeBattleEntryAllowed() {
        return a.consumeBattleEntryAllowed()
    }
    static requestOpenShopAfterBattleResult() {
        a.requestOpenShopAfterBattleResult()
    }
    static consumeOpenShopAfterBattleResult() {
        return a.consumeOpenShopAfterBattleResult()
    }
    static clearBattleRunConfig() {
        a.clearBattleRunConfig()
    }
    static abandonDirectPlayBattleSession() {
        return a.abandonDirectPlayBattleSession()
    }
    static returnToLobbyAfterBattleResult(_a0) {
        var e=t(n().mark((function e(t){
            var r;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return void 0===t&&(t={

                    }),(null==(r=t.openShop)||r)&&this.requestOpenShopAfterBattleResult(),e.next=4,this.enterLobby();
                    case 4:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static releaseOpenHarmonyBattleResources() {
        if(c()){
            var e=d.releaseByPrefixes(h);
            f.logDiagnosticRealtime("info","memory","battle resources released",{
                released:e.released,invalidated_pending:e.invalidatedPending,runtime_platform:"openHarmony"
            })
        }
    }
    static enterRouteTargetScene(_a0) {
        var e=t(n().mark((function e(t){
            var r;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(r=i(t)){
                        e.next=3;
                        break
                    }throw new Error("[RunFlowController] Route has no target scene: "+t);
                    case 3:return e.next=5,o.enterScene(r);
                    case 5:case"end":return e.stop()
                }
            }),e)
        })));

        return e.apply(this,arguments)
    }
}

const e = RunFlowController;

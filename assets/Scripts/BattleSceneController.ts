// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleSceneController.ts（System.register 反编译，局部变量名已混淆）
import { applyDecoratedDescriptor, inheritsLoose, initializerDefineProperty, assertThisInitialized, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, _decorator, Node, UIOpacity, view, UITransform, BlockInputEvents, Graphics, Color, Component } from 'cc';
import { AudioManager } from './AudioManager';
import { ANALYTICS_EVENTS, ANALYTICS_PARAMS } from './AnalyticsKeys';
import { AnalyticsSDK } from './AnalyticsSDK';
import { PlatformSDK } from './PlatformSDK';
import { DirectPlayActivationService } from './DirectPlayActivationService';
import { UIManager } from './UIManager';
import { UIPrefabPaths } from './UIPrefabPaths';
import { GlobalFontManager } from './GlobalFontManager';
import { GameViewAdapter } from './GameViewAdapter';
import { GameFlowState } from './GameFlowState';
import { RunFlowController } from './RunFlowController';
import { BATTLE_SCENE_ENTRY_COVER_NODE, fadeOutBattleSceneEntryCover } from './BattleSceneEntryCover';
import { installCocosEventOffPatch } from './CocosEventOffPatch';
import { HUAGUOSHAN_DEFENSE_CHAPTER_ID } from './BattleModeConstants';
const { ccclass, property } = _decorator;

const r = inheritsLoose;
const n = initializerDefineProperty;
const a = assertThisInitialized;
const o = asyncToGenerator;
const i = regeneratorRuntime;
const l = cclegacy;
const s = _decorator;
const c = Node;
const u = UIOpacity;
const p = view;
const f = UITransform;
const y = BlockInputEvents;
const h = Graphics;
const d = Color;
const g = Component;
const b = AudioManager;
const S = ANALYTICS_EVENTS;
const v = ANALYTICS_PARAMS;
const P = AnalyticsSDK;
const m = PlatformSDK;
const C = DirectPlayActivationService;
const E = UIManager;
const B = UIPrefabPaths;
const D = GlobalFontManager;
const L = GameViewAdapter;
const w = GameFlowState;
const F = RunFlowController;
const A = BATTLE_SCENE_ENTRY_COVER_NODE;
const I = fadeOutBattleSceneEntryCover;
const x = installCocosEventOffPatch;
const M = HUAGUOSHAN_DEFENSE_CHAPTER_ID;

var N;
var _;
var T;
var V;
var k;
var R;
var O;
var G;
var U;
var z = s.ccclass;
var K = s.property;
var H = S;
var Q = v;

@ccclass('BattleSceneController')
export class BattleSceneController extends Component {
    [key: string]: any;
    static [key: string]: any;
    @property(Node)
    pageLayer: Node = null;
    @property(Node)
    popupLayer: Node = null;
    @property(Node)
    toastLayer: Node = null;
    constructor() {
        super();
        this.uiManager=new E,this.shouldEnterBattle=!1,this.directPlaySceneEnterDisposer=null,this.directPlayVisibleProgressDisposer=null
    }
    onLoad() {
        x(),L.applyDefault(),this.shouldEnterBattle=F.consumeBattleEntryAllowed()
    }
    start() {
        var e=o(i().mark((function e(){
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.prev=0,e.next=3,this.startBattleScene();
                    case 3:e.next=8;
                    break;
                    case 5:e.prev=5,e.t0=e.catch(0),console.error("[BattleSceneController] Battle scene startup failed.",e.t0);
                    case 8:case"end":return e.stop()
                }
            }),e,this,[[0,5]])
        })));

        return e.apply(this,arguments)
    }
    startBattleScene() {
        var e=o(i().mark((function e(){
            var t,r,n;
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(this.shouldEnterBattle){
                        e.next=4;
                        break
                    }return e.next=3,F.enterLobby();
                    case 3:return e.abrupt("return");
                    case 4:if(D.applyToCurrentScene().catch((function(e){
                        console.error("[BattleSceneController] Failed to apply global font.",e)
                    })),m.getFeedLaunchInfo().isFeedDirect?this.directPlaySceneEnterDisposer=C.onActivated((function(){
                        var e;
                        P.track(H.SCENE_ENTER,((e={

                        })[Q.SCENE]="battle",e))
                    })):P.track(H.SCENE_ENTER,((t={

                    })[Q.SCENE]="battle",t)),m.setPreferredFramesPerSecond(30,"battle"),b.playBgmForScene(this.getBattleBgmScene()),this.pageLayer&&this.popupLayer&&this.toastLayer){
                        e.next=13;
                        break
                    }return console.error("[BattleSceneController] UI layers are not bound."),e.next=12,this.recoverFromBattlePageOpenFailure();
                    case 12:return e.abrupt("return");
                    case 13:return this.uiManager.registerLayer("page",this.pageLayer),this.uiManager.registerLayer("popup",this.popupLayer),this.uiManager.registerLayer("toast",this.toastLayer),r=this.createBattleEntryCover(),e.prev=17,e.next=20,this.uiManager.openPage(B.pages.battle);
                    case 20:n=e.sent,this.showPageImmediately(n),this.bindDirectPlayVisibleProgress(),"douyin"===m.current.name&&m.getFeedLaunchInfo().isFeedDirect&&m.reportStartupInteractive(),e.next=32;
                    break;
                    case 26:return e.prev=26,e.t0=e.catch(17),null==r||r.destroy(),console.error("[BattleSceneController] Failed to open BattlePage prefab.",e.t0),e.next=32,this.recoverFromBattlePageOpenFailure();
                    case 32:case"end":return e.stop()
                }
            }),e,this,[[17,26]])
        })));

        return e.apply(this,arguments)
    }
    showPageImmediately(e) {
        var t;
        (null!=(t=e.getComponent(u))?t:e.addComponent(u)).opacity=255
    }
    onDestroy() {
        var e,t;
        null==(e=this.directPlaySceneEnterDisposer)||e.call(this),this.directPlaySceneEnterDisposer=null,null==(t=this.directPlayVisibleProgressDisposer)||t.call(this),this.directPlayVisibleProgressDisposer=null
    }
    bindDirectPlayVisibleProgress() {
        var e;
        w.isDirectPlayBattle()&&(null==(e=this.directPlayVisibleProgressDisposer)||e.call(this),this.directPlayVisibleProgressDisposer=C.onActivated((function(){
            w.commitDirectPlaySandboxBattleEntry(),w.markDirectPlayBattleVisible()
        })))
    }
    recoverFromBattlePageOpenFailure() {
        var e=o(i().mark((function e(){
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.prev=0,e.next=3,F.enterLobby();
                    case 3:e.next=8;
                    break;
                    case 5:e.prev=5,e.t0=e.catch(0),console.error("[BattleSceneController] Failed to recover to lobby after BattlePage startup failure.",e.t0);
                    case 8:case"end":return e.stop()
                }
            }),e,null,[[0,5]])
        })));

        return e.apply(this,arguments)
    }
    getBattleBgmScene() {
        return w.getBattleRunConfig().chapterId===M?"huaguoshanDefense":"battle"
    }
    createBattleEntryCover() {
        var e,t,r,n=null!=(e=null==(t=this.pageLayer)?void 0:t.parent)?e:this.node;
        null==(r=n.getChildByName(A))||r.destroy();
        var a=p.getVisibleSize(),o=Math.max(720,a.width),i=Math.max(1600,a.height),l=new c(A);
        l.layer=n.layer,l.addComponent(f).setContentSize(o,i),l.addComponent(y);
        var s=l.addComponent(h);
        return s.fillColor=new d(0,0,0,255),s.rect(-o/2,-i/2,o,i),s.fill(),l.addComponent(u).opacity=255,n.addChild(l),l.setSiblingIndex(n.children.length-1),this.scheduleOnce((function(){
            l.isValid&&(console.warn("[BattleSceneController] Entry cover timed out; forcing it to close."),I(l,0,.12))
        }),5),l
    }
}

const t = BattleSceneController;

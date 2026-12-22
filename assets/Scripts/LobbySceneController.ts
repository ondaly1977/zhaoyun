// @ts-nocheck
// 逆向生成自 chunks:///_virtual/LobbySceneController.ts（System.register 反编译，局部变量名已混淆）
import { applyDecoratedDescriptor, inheritsLoose, initializerDefineProperty, assertThisInitialized, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, _decorator, Node, Component } from 'cc';
import { AudioManager } from './AudioManager';
import { ANALYTICS_EVENTS, ANALYTICS_PARAMS } from './AnalyticsKeys';
import { AnalyticsSDK } from './AnalyticsSDK';
import { PlatformSDK } from './PlatformSDK';
import { UIManager } from './UIManager';
import { UIPrefabPaths } from './UIPrefabPaths';
import { installCocosEventOffPatch } from './CocosEventOffPatch';
import { GameViewAdapter } from './GameViewAdapter';
const { ccclass, property } = _decorator;

const t = inheritsLoose;
const n = initializerDefineProperty;
const a = assertThisInitialized;
const o = asyncToGenerator;
const i = regeneratorRuntime;
const s = cclegacy;
const c = _decorator;
const u = Node;
const p = Component;
const l = AudioManager;
const y = ANALYTICS_EVENTS;
const b = ANALYTICS_PARAMS;
const f = AnalyticsSDK;
const L = PlatformSDK;
const h = UIManager;
const g = UIPrefabPaths;
const S = installCocosEventOffPatch;
const d = GameViewAdapter;

var v;
var m;
var C;
var P;
var A;
var w;
var M;
var E;
var x;
var D = c.ccclass;
var I = c.property;
var k = y;
var N = b;

@ccclass('LobbySceneController')
export class LobbySceneController extends Component {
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
        this.uiManager=new h
    }
    onLoad() {
        S(),d.applyDefault()
    }
    start() {
        var e=o(i().mark((function e(){
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.prev=0,e.next=3,this.startLobbyScene();
                    case 3:e.next=8;
                    break;
                    case 5:e.prev=5,e.t0=e.catch(0),console.error("[LobbySceneController] Lobby scene startup failed.",e.t0);
                    case 8:case"end":return e.stop()
                }
            }),e,this,[[0,5]])
        })));

        return e.apply(this,arguments)
    }
    startLobbyScene() {
        var e=o(i().mark((function e(){
            var r;
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(f.track(k.SCENE_ENTER,((r={

                    })[N.SCENE]="lobby",r)),L.setPreferredFramesPerSecond(60,"lobby"),this.pageLayer&&this.popupLayer&&this.toastLayer){
                        e.next=5;
                        break
                    }return console.error("[LobbySceneController] UI layers are not bound."),e.abrupt("return");
                    case 5:return this.uiManager.registerLayer("page",this.pageLayer),this.uiManager.registerLayer("popup",this.popupLayer),this.uiManager.registerLayer("toast",this.toastLayer),e.prev=8,e.next=11,this.uiManager.openPage(g.pages.lobby);
                    case 11:L.reportStartupInteractive(),l.playBgmForScene("lobby"),l.warmupCoinsSfx(),e.next=19;
                    break;
                    case 16:e.prev=16,e.t0=e.catch(8),console.error("[LobbySceneController] Failed to open LobbyPage prefab.",e.t0);
                    case 19:case"end":return e.stop()
                }
            }),e,this,[[8,16]])
        })));

        return e.apply(this,arguments)
    }
}

const r = LobbySceneController;

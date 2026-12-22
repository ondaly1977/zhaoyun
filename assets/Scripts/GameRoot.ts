// @ts-nocheck
// 逆向生成自 chunks:///_virtual/GameRoot.ts（System.register 反编译，局部变量名已混淆）
import { applyDecoratedDescriptor, inheritsLoose, initializerDefineProperty, assertThisInitialized, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, _decorator, Prefab, assetManager, view, macro, ResolutionPolicy, screen, Component } from 'cc';
import { LoadingScreenPresenter } from './LoadingScreenPresenter';
const { ccclass, property } = _decorator;

const n = inheritsLoose;
const r = initializerDefineProperty;
const i = assertThisInitialized;
const o = asyncToGenerator;
const a = regeneratorRuntime;
const s = cclegacy;
const u = _decorator;
const l = Prefab;
const c = assetManager;
const f = view;
const p = macro;
const d = ResolutionPolicy;
const m = screen;
const h = Component;
const g = LoadingScreenPresenter;

var w;
var v;
var y;
var P;
var R;
var b = u.ccclass;
var x = u.property;
var T = "runtime";
var I = 1280;
var E = .5625;

@ccclass('GameRoot')
export class GameRoot extends Component {
    [key: string]: any;
    static [key: string]: any;
    @property(Prefab)
    loadingPagePrefab: Prefab = null;
    onLoad() {
        this.applyDefaultView()
    }
    start() {
        var e=o(a().mark((function e(){
            var t,n;
            return a().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.next=2,g.show(this.node,this.loadingPagePrefab);
                    case 2:return t=e.sent,e.prev=3,null==t||t.setProgress(.03,"准备加载"),e.next=7,this.waitNextFrame();
                    case 7:return e.next=9,this.loadRuntimeBundle((function(e){
                        null==t||t.setProgress(.04+.64*e,"加载游戏")
                    }));
                    case 9:if(n=globalThis.__CDYYG_RUNTIME__){
                        e.next=12;
                        break
                    }throw new Error("[GameRoot] Runtime bundle loaded without registering its entry.");
                    case 12:return null==t||t.setProgress(.7,"初始化游戏"),e.next=15,n.start({
                        onProgress:function(e,n){
                            var r;
                            null!=t&&null!=(r=t.node)&&r.isValid&&t.setProgress(.7+.3*e,n)
                        }
                    });
                    case 15:e.next=21;
                    break;
                    case 17:e.prev=17,e.t0=e.catch(3),console.error("[GameRoot] App startup failed.",e.t0),null==t||t.setProgress(0,"加载失败，请重新进入");
                    case 21:case"end":return e.stop()
                }
            }),e,this,[[3,17]])
        })));

        return e.apply(this,arguments)
    }
    loadRuntimeBundle(_a0) {
        var e=o(a().mark((function e(t){
            var n,r,i;
            return a().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!c.getBundle(T)){
                        e.next=3;
                        break
                    }return t(1),e.abrupt("return");
                    case 3:r=null,i=1;
                    case 5:if(!(i<=3)){
                        e.next=23;
                        break
                    }return e.prev=6,e.next=9,this.loadRuntimeBundleOnce(t);
                    case 9:return e.abrupt("return");
                    case 12:if(e.prev=12,e.t0=e.catch(6),r=e.t0 instanceof Error?e.t0:new Error(String(e.t0)),console.warn("[GameRoot] Runtime bundle load attempt "+i+" failed.",e.t0),!(i<3)){
                        e.next=20;
                        break
                    }return t(0),e.next=20,this.delay(350*i);
                    case 20:i+=1,e.next=5;
                    break;
                    case 23:throw null!=(n=r)?n:new Error("[GameRoot] Runtime bundle load failed.");
                    case 24:case"end":return e.stop()
                }
            }),e,this,[[6,12]])
        })));

        return e.apply(this,arguments)
    }
    loadRuntimeBundleOnce(e) {
        var t=this;
        return new Promise((function(n,r){
            c.loadBundle(T,{
                onFileProgress:function(n,r){
                    e(t.normalizeBundleProgress(n,r))
                }
            },(function(t,i){
                !t&&i?(e(1),n()):r(null!=t?t:new Error("[GameRoot] Runtime bundle is unavailable."))
            }))
        }))
    }
    normalizeBundleProgress(e,t) {
        var n,r;
        if("number"==typeof e)return t&&t>0?this.clamp01(e/t):this.clamp01(e);
        if("number"==typeof e.progress)return this.clamp01(e.progress/100);
        var i=null!=(n=e.totalBytesWritten)?n:0,o=null!=(r=e.totalBytesExpectedToWrite)?r:0;
        return o>0?this.clamp01(i/o):0
    }
    applyDefaultView() {
        if(this.isPcRuntime())return f.setOrientation(p.ORIENTATION_LANDSCAPE),void f.setDesignResolutionSize(720,I,d.FIXED_HEIGHT);
        f.setOrientation(p.ORIENTATION_PORTRAIT);
        var e=m.windowSize,t=f.getVisibleSize(),n=e.width>0?e.width:t.width,r=e.height>0?e.height:t.height,i=n>0&&r>0?n/r:E;
        f.setDesignResolutionSize(720,I,i>E?d.FIXED_HEIGHT:d.FIXED_WIDTH)
    }
    isPcRuntime() {
        var e=globalThis;
        return this.isPcHost(e.wx)||this.isPcHost(e.tt)
    }
    isPcHost(e) {
        if(null==e||!e.getSystemInfoSync)return!1;
        try{
            var t,n=e.getSystemInfoSync(),r=String(null!=(t=n.deviceType)?t:"").toLowerCase();
            if(r.includes("pc")||r.includes("desktop"))return!0;
            var i=[n.platform,n.system,n.model].map((function(e){
                return String(null!=e?e:"").toLowerCase()
            }));
            return!i.some((function(e){
                return/android|ios|iphone|ipad|harmony|mobile|phone|tablet|pad/.test(e)
            }))&&i.some((function(e){
                return/windows|win32|mac|macos|os x|linux/.test(e)
            }))
        }catch(e){
            return!1
        }
    }
    clamp01(e) {
        return Math.max(0,Math.min(1,Number.isFinite(e)?e:0))
    }
    delay(e) {
        return new Promise((function(t){
            return setTimeout(t,e)
        }))
    }
    waitNextFrame() {
        var e=this;
        return new Promise((function(t){
            return e.scheduleOnce(t,0)
        }))
    }
}

const t = GameRoot;

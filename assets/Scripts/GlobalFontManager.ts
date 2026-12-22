// @ts-nocheck
// 逆向生成自 chunks:///_virtual/GlobalFontManager.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, Node, Label, sys, director } from 'cc';
import { ResourceLoadCache } from './ResourceLoadCache';
import { safeOff, getNodeChildren } from './NodeChildren';

const t = createForOfIteratorHelperLoose;
const n = asyncToGenerator;
const o = regeneratorRuntime;
const a = cclegacy;
const r = Node;
const s = Label;
const i = sys;
const l = director;
const d = ResourceLoadCache;
const c = safeOff;
const u = getNodeChildren;

export class GlobalFontManager {
    [key: string]: any;
    static [key: string]: any;
    static applyToCurrentScene() {
        var e=n(o().mark((function e(){
            var t,n,a,r;
            return o().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if((t=l.getScene())&&t.isValid){
                        e.next=3;
                        break
                    }return e.abrupt("return");
                    case 3:if(!this.shouldUseSystemFontFallback()){
                        e.next=7;
                        break
                    }return this.bindSceneWatcher(t),this.applySystemFontToSubtree(t),e.abrupt("return");
                    case 7:return e.prev=7,e.next=10,this.loadFont();
                    case 10:n=e.sent,e.next=19;
                    break;
                    case 13:throw e.prev=13,e.t0=e.catch(7),this.systemFontFallbackForced=!0,null!=(a=l.getScene())&&a.isValid&&(this.bindSceneWatcher(a),this.applySystemFontToSubtree(a)),e.t0;
                    case 19:if(null!=(r=l.getScene())&&r.isValid){
                        e.next=22;
                        break
                    }return e.abrupt("return");
                    case 22:this.bindSceneWatcher(r),this.applyFontToSubtree(r,n);
                    case 24:case"end":return e.stop()
                }
            }),e,this,[[7,13]])
        })));

        return e.apply(this,arguments)
    }
    static applyToLabel(e) {
        var t,n=this;
        e&&e.isValid&&null!=(t=e.node)&&t.isValid&&(this.shouldUseSystemFontFallback()?this.applySystemFontToNode(e.node):this.loadedFont?e.font=this.loadedFont:this.loadFont().then((function(t){
            var n;
            e.isValid&&null!=(n=e.node)&&n.isValid&&(e.font=t)
        })).catch((function(t){
            var o;
            n.systemFontFallbackForced=!0,e.isValid&&null!=(o=e.node)&&o.isValid&&n.applySystemFontToNode(e.node),console.error("[GlobalFontManager] Failed to apply font to label.",t)
        })))
    }
    static loadFont() {
        var e=n(o().mark((function e(){
            var t=this;
            return o().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!this.loadedFont){
                        e.next=2;
                        break
                    }return e.abrupt("return",this.loadedFont);
                    case 2:return this.fontPromise||(this.fontPromise=new Promise((function(e,n){
                        d.loadFont(t.fontPath,(function(o,a){
                            if(o||!a)return n(null!=o?o:new Error("[GlobalFontManager] Failed to load font: "+t.fontPath)),void(t.fontPromise=null);
                            t.loadedFont=a,e(a)
                        }))
                    }))),e.abrupt("return",this.fontPromise);
                    case 4:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static bindSceneWatcher(e) {
        var t=this;
        if(this.boundScene!==e||!this.sceneChildAddedHandler){
            this.unbindSceneWatcher();
            this.boundScene=e,this.sceneChildAddedHandler=function(e){
                e&&e.isValid&&(t.shouldUseSystemFontFallback()?t.applySystemFontToSubtree(e):t.loadedFont&&t.applyFontToSubtree(e,t.loadedFont))
            },this.observeNode(e)
        }
    }
    static unbindSceneWatcher() {
        if(this.boundScene&&this.sceneChildAddedHandler){
            for(var e,n=t(this.observedNodes); !(e=n()).done;
            ){
                var o=e.value;
                o&&o.isValid&&c(o,r.EventType.CHILD_ADDED,this.sceneChildAddedHandler,this)
            }this.boundScene=null,this.sceneChildAddedHandler=null,this.observedNodes.clear()
        }else this.observedNodes.clear()
    }
    static applyFontToSubtree(e,n) {
        if(e&&e.isValid){
            this.observeNode(e),this.applyFontToNode(e,n);
            for(var o,a=t(u(e)); !(o=a()).done;
            ){
                var r=o.value;
                this.applyFontToSubtree(r,n)
            }
        }
    }
    static applySystemFontToSubtree(e) {
        if(e&&e.isValid){
            this.observeNode(e),this.applySystemFontToNode(e);
            for(var n,o=t(u(e)); !(n=o()).done;
            ){
                var a=n.value;
                this.applySystemFontToSubtree(a)
            }
        }
    }
    static observeNode(e) {
        var t=this;
        e&&e.isValid&&this.sceneChildAddedHandler&&(this.observedNodes.has(e)||(e.on(r.EventType.CHILD_ADDED,this.sceneChildAddedHandler,this),e.once(r.EventType.NODE_DESTROYED,(function(){
            t.observedNodes.delete(e)
        }),this),this.observedNodes.add(e)))
    }
    static applyFontToNode(e,t) {
        if(e&&e.isValid){
            var n=e.getComponent(s);
            n&&(n.font=t)
        }
    }
    static applySystemFontToNode(e) {
        if(e&&e.isValid){
            var t=e.getComponent(s);
            t&&(t.useSystemFont=!0,t.fontFamily="Arial")
        }
    }
    static shouldUseSystemFontFallback() {
        return this.systemFontFallbackForced||i.platform===i.Platform.WECHAT_GAME||i.platform===i.Platform.WECHAT_MINI_PROGRAM||i.platform===i.Platform.BYTEDANCE_MINI_GAME
    }
}

const e = GlobalFontManager;

GlobalFontManager.fontPath="fonts/custom",GlobalFontManager.loadedFont=null,GlobalFontManager.fontPromise=null,GlobalFontManager.systemFontFallbackForced=!1,GlobalFontManager.observedNodes=new Set,GlobalFontManager.sceneChildAddedHandler=null,GlobalFontManager.boundScene=null

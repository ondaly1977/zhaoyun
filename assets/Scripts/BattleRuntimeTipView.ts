// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleRuntimeTipView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Color, Node, Vec3, Sprite, UIOpacity, Graphics, tween, input, Input, Tween, Label } from 'cc';
import { BattleAssetPaths } from './BattleAssetPaths';
import { ResourceLoadCache } from './ResourceLoadCache';

const t = createForOfIteratorHelperLoose;
const o = cclegacy;
const i = Color;
const n = Node;
const a = Vec3;
const s = Sprite;
const r = UIOpacity;
const l = Graphics;
const d = tween;
const c = input;
const u = Input;
const h = Tween;
const g = Label;
const p = BattleAssetPaths;
const f = ResourceLoadCache;

var v = new i(255,246,214,255);
var b = new i(0,0,0,255);

export class BattleRuntimeTipView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.backgroundSpriteFrames=new Map,this.backgroundDisplaySpriteFrames=new Map,this.backgroundLoading=new Set,this.backgroundCallbacks=new Map,this.activeRoots=new Set,this.globalDismissBound=!1,this.disposed=!1,this.deps=e
    }
    dispose() {
        this.disposed=!0,this.backgroundCallbacks.clear();
        for(var e=0,t=Array.from(this.activeRoots); e<t.length;
        e++){
            var o=t[e];
            this.destroyRoot(o)
        }this.unbindGlobalDismiss()
    }
    showCentered(e) {
        var t,o=this;
        if(!this.disposed){
            var i=null!=(t=e.backgroundPath)?t:p.ui.startItemTipBackground;
            if(e.panelBackground){
                var n=this.createRoot(e.nodeName,!!e.replaceExisting,null,e.y,e.width,void 0,e.panelBackground);
                if(!n)return;
                return this.createCenteredLabel(n,e.labelNodeName,e.text,e.labelWidth,e.textColor),void this.play(n,e.holdSeconds)
            }this.withBackground(i,(function(){
                var t=o.createRoot(e.nodeName,!!e.replaceExisting,i,e.y,e.width,e.backgroundInsets);
                t&&(o.createCenteredLabel(t,e.labelNodeName,e.text,e.labelWidth,e.textColor),o.play(t,e.holdSeconds))
            }))
        }
    }
    showSegments(e) {
        var o,i=this;
        if(!this.disposed){
            var n=null!=(o=e.backgroundPath)?o:p.ui.startItemTipBackground;
            if(e.panelBackground){
                var a=this.createRoot(e.nodeName,!!e.replaceExisting,null,e.y,e.width,void 0,e.panelBackground);
                if(!a)return;
                for(var s,r=t(e.segments); !(s=r()).done;
                ){
                    var l=s.value;
                    this.createSegmentLabel(a,l)
                }this.play(a,e.holdSeconds)
            }else this.withBackground(n,(function(){
                var o=i.createRoot(e.nodeName,!!e.replaceExisting,n,e.y,e.width,e.backgroundInsets);
                if(o){
                    for(var a,s=t(e.segments); !(a=s()).done;
                    ){
                        var r=a.value;
                        i.createSegmentLabel(o,r)
                    }i.play(o,e.holdSeconds)
                }
            }))
        }
    }
    withBackground(e,t) {
        var o,i=this;
        if(!this.disposed&&this.deps.context.isAlive())if(this.backgroundSpriteFrames.has(e))t();
        else{
            var n=null!=(o=this.backgroundCallbacks.get(e))?o:[];
            n.push(t),this.backgroundCallbacks.set(e,n),this.backgroundLoading.has(e)||(this.backgroundLoading.add(e),f.loadSpriteFrame(e,(function(t,o){
                var n;
                if(i.backgroundLoading.delete(e),!i.disposed&&i.deps.context.isAlive()){
                    if(t||!o)return i.backgroundCallbacks.delete(e),void console.warn("[BattleRuntimeTipView] Failed to load runtime tip background: "+e,t);
                    i.backgroundSpriteFrames.set(e,o);
                    var a=null!=(n=i.backgroundCallbacks.get(e))?n:[];
                    i.backgroundCallbacks.delete(e),a.forEach((function(e){
                        return e()
                    }))
                }else i.backgroundCallbacks.delete(e)
            })))
        }
    }
    createRoot(e,t,o,i,l,d,c) {
        if(void 0===i&&(i=392),void 0===l&&(l=531),this.disposed)return null;
        var u=this.deps.context.getEffectRoot(),h=o?this.backgroundSpriteFrames.get(o):null;
        if(null==u||!u.isValid||!h&&!c)return null;
        t&&this.destroyExisting(u,e);
        var g=new n(e);
        if(this.deps.context.ensureTransform(g,l,66),g.setPosition(new a(0,i,0)),g.setScale(new a(.92,.92,1)),c)this.drawPanelBackground(g,l,66,c);
        else if(o&&h){
            var p,f=null!=(p=g.getComponent(s))?p:g.addComponent(s);
            f.sizeMode=s.SizeMode.CUSTOM,f.type=s.Type.SLICED,f.spriteFrame=this.getDisplayBackgroundFrame(o,h,d),this.deps.context.ensureTransform(g,l,66)
        }return g.addComponent(r).opacity=0,u.addChild(g),this.deps.context.setNodeLayerRecursive(g,u.layer),g.setSiblingIndex(this.deps.context.getNodeChildCount(u)-1),this.activeRoots.add(g),this.bindGlobalDismiss(),g
    }
    drawPanelBackground(e,t,o,i) {
        var n,a,s,r=null!=(n=e.getComponent(l))?n:e.addComponent(l);
        r.clear();
        var d=null!=(a=i.radius)?a:16;
        if(r.fillColor=i.fillColor,r.roundRect(-t/2,-o/2,t,o,d),r.fill(),i.strokeColor&&(null!=(s=i.lineWidth)?s:0)>0){
            var c,u=null!=(c=i.lineWidth)?c:2;
            r.strokeColor=i.strokeColor,r.lineWidth=u,r.roundRect(-t/2+u/2,-o/2+u/2,t-u,o-u,Math.max(0,d-u/2)),r.stroke()
        }
    }
    getDisplayBackgroundFrame(e,t,o) {
        if(!o)return t;
        var i=e+":"+o.left+","+o.right+","+o.top+","+o.bottom,n=this.backgroundDisplaySpriteFrames.get(i);
        if(n)return n;
        var a=t.clone();
        return a.insetLeft=o.left,a.insetRight=o.right,a.insetTop=o.top,a.insetBottom=o.bottom,this.backgroundDisplaySpriteFrames.set(i,a),a
    }
    destroyExisting(e,t) {
        var o=e.getChildByName(t);
        null!=o&&o.isValid&&this.destroyRoot(o)
    }
    play(e,t) {
        var o=this;
        void 0===t&&(t=1.1);
        var i=e.getComponent(r);
        if(i){
            var n=e.position.y;
            d(i).to(.14,{
                opacity:255
            },{
                easing:"quadOut"
            }).delay(t).to(.28,{
                opacity:0
            },{
                easing:"quadIn"
            }).start(),d(e).to(.14,{
                scale:a.ONE
            },{
                easing:"backOut"
            }).delay(t).to(.28,{
                position:new a(0,n+30,0)
            },{
                easing:"quadIn"
            }).call((function(){
                return o.destroyRoot(e)
            })).start()
        }else this.destroyRoot(e)
    }
    bindGlobalDismiss() {
        this.globalDismissBound||(c.on(u.EventType.TOUCH_START,this.onGlobalTouchStart,this),this.globalDismissBound=!0)
    }
    unbindGlobalDismiss() {
        this.globalDismissBound&&(c.off(u.EventType.TOUCH_START,this.onGlobalTouchStart,this),this.globalDismissBound=!1)
    }
    onGlobalTouchStart() {
        for(var e=0,t=Array.from(this.activeRoots); e<t.length;
        e++){
            var o=t[e];
            this.destroyRoot(o)
        }
    }
    destroyRoot(e) {
        if(this.activeRoots.delete(e),e.isValid){
            h.stopAllByTarget(e);
            var t=e.getComponent(r);
            t&&h.stopAllByTarget(t),e.destroy()
        }0===this.activeRoots.size&&this.unbindGlobalDismiss()
    }
    createCenteredLabel(e,t,o,i,s) {
        var r;
        void 0===i&&(i=470),void 0===s&&(s=v);
        var l=new n(t);
        this.deps.context.ensureTransform(l,i,66),l.setPosition(a.ZERO),this.deps.context.removeConflictingRenderable(l,[g]);
        var d=null!=(r=l.getComponent(g))?r:l.addComponent(g);
        d.string=o,d.fontSize=27,d.lineHeight=34,d.color=s,d.horizontalAlign=g.HorizontalAlign.CENTER,d.verticalAlign=g.VerticalAlign.CENTER,d.enableWrapText=!1,d.overflow=g.Overflow.SHRINK,this.deps.context.setLabelOutline(d,3,b),e.addChild(l)
    }
    createSegmentLabel(e,t) {
        var o,i=new n(t.nodeName);
        this.deps.context.ensureTransform(i,t.width,66),i.setPosition(new a(t.x,0,0)),this.deps.context.removeConflictingRenderable(i,[g]);
        var s=null!=(o=i.getComponent(g))?o:i.addComponent(g);
        s.string=t.text,s.fontSize=27,s.lineHeight=34,s.color=t.color,s.horizontalAlign=g.HorizontalAlign.LEFT,s.verticalAlign=g.VerticalAlign.CENTER,s.enableWrapText=!1,s.overflow=g.Overflow.SHRINK,this.deps.context.setLabelOutline(s,3,b),e.addChild(i)
    }
}

const e = BattleRuntimeTipView;

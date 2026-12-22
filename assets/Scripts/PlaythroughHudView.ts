// @ts-nocheck
// 逆向生成自 chunks:///_virtual/PlaythroughHudView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Node, Vec3, Sprite, Color, UITransform } from 'cc';
import { ResourceLoadCache } from './ResourceLoadCache';
import { getNodeChildCount, getNodeChildren } from './NodeChildren';
import { applySpriteFrameFullCanvas } from './SpriteFrameFit';
import { getPlaythroughTitleIndex } from './PlaythroughTitleConfig';

const t = createForOfIteratorHelperLoose;
const r = cclegacy;
const i = Node;
const n = Vec3;
const o = Sprite;
const a = Color;
const l = UITransform;
const s = ResourceLoadCache;
const u = getNodeChildCount;
const h = getNodeChildren;
const d = applySpriteFrameFullCanvas;
const c = getPlaythroughTitleIndex;

var f = "PlaythroughHudRoot";
var m = "PlaythroughDigitsRoot";
var p = "PlaythroughTitle";
var g = 1.3;
var y = -12*g;
var v = 104*g;

export class PlaythroughHudView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.root=null,this.loadedFrames=new Map,this.pendingFrameCallbacks=new Map,this.deps=e
    }
    refresh() {
        var e=this.normalizeCycle(this.deps.getCurrentCycle()),t=e>=2,r=this.deps.getParent();
        if(null==r||!r.isValid)return this.root=null,!1;
        var i=this.ensureRoot(r);
        return i.active=t,!!t&&(this.layoutRoot(i,r),this.ensureStaticSprites(i),this.refreshCycle(e),!0)
    }
    dispose() {
        var e;
        null!=(e=this.root)&&e.isValid&&this.root.destroy(),this.root=null,this.pendingFrameCallbacks.clear()
    }
    ensureRoot(e) {
        var t,r;
        if(null!=(t=this.root)&&t.isValid&&this.root.parent===e)return this.root;
        var n=e.getChildByName(f);
        return null!=(r=n)&&r.isValid||(n=new i(f),e.addChild(n)),this.root=n,this.ensureTransform(n,364,166.4),this.setNodeLayerRecursive(n,e.layer),n
    }
    layoutRoot(e,t) {
        var r,i,o;
        e.setPosition(null!=(r=null==(i=(o=this.deps).getRootPosition)?void 0:i.call(o))?r:new n(0,25,0)),e.setSiblingIndex(Math.max(0,u(t)-1)),this.setNodeLayerRecursive(e,t.layer)
    }
    ensureStaticSprites(e) {
        var t,r=this,o=this.ensureSpriteNode(e,"PlaythroughMark",306.8,96.2,0,44,0);
        this.loadFrame("textures/Playthrough/zm/spriteFrame",(function(e){
            return r.applyFrame(o,e)
        }));
        var a=e.getChildByName(m);
        null!=(t=a)&&t.isValid||(a=new i(m),e.addChild(a)),this.ensureTransform(a,v,111.8),a.setPosition(new n(0,41,0)),a.setSiblingIndex(1),this.setNodeLayerRecursive(a,e.layer),this.ensureSpriteNode(e,p,179.4,50.7,0,-32,2)
    }
    ensureSpriteNode(e,t,r,l,s,u,h) {
        var d,c,f=e.getChildByName(t);
        null!=(d=f)&&d.isValid||(f=new i(t),e.addChild(f)),this.ensureTransform(f,r,l),f.setPosition(new n(s,u,0)),f.setSiblingIndex(h),f.layer=e.layer;
        var m=null!=(c=f.getComponent(o))?c:f.addComponent(o);
        return m.sizeMode=o.SizeMode.CUSTOM,m.color=new a(255,255,255,255),f
    }
    refreshCycle(e) {
        this.refreshDigits(e),this.refreshTitle(e)
    }
    refreshDigits(e) {
        var t,r=this,a=null==(t=this.root)?void 0:t.getChildByName(m);
        if(null!=a&&a.isValid){
            for(var l=(""+e).split("").filter((function(e){
                return/^\d$/.test(e)
            })),s=Math.max(1,l.length),u=88.4*s+(s-1)*y,h=Math.min(1,v/Math.max(1,u)),d=88.4*h,c=111.8*h,f=y*h,p=s*d+(s-1)*f,g=a.children.length-1; g>=l.length;
            g-=1){
                var C;
                null==(C=a.children[g])||C.destroy()
            }l.forEach((function(e,t){
                var l,s,u="PlaythroughDigit_"+t,h=a.getChildByName(u);
                null!=(l=h)&&l.isValid||(h=new i(u),a.addChild(h)),r.ensureTransform(h,d,c);
                var m=.5*-p+.5*d+t*(d+f);
                h.setPosition(new n(m,0,0)),h.layer=a.layer,(null!=(s=h.getComponent(o))?s:h.addComponent(o)).sizeMode=o.SizeMode.CUSTOM,r.loadFrame("textures/Playthrough/zmchs_"+e+"/spriteFrame",(function(e){
                    return r.applyFrame(h,e)
                }))
            }))
        }
    }
    refreshTitle(e) {
        var t,r=this,i=null==(t=this.root)?void 0:t.getChildByName(p);
        if(null!=i&&i.isValid){
            var n=c(e);
            this.loadFrame("textures/Playthrough/zmch_"+n+"/spriteFrame",(function(e){
                return r.applyFrame(i,e)
            }))
        }
    }
    loadFrame(e,t) {
        var r=this,i=this.loadedFrames.get(e);
        if(i)t(i);
        else{
            var n=this.pendingFrameCallbacks.get(e);
            n?n.push(t):(this.pendingFrameCallbacks.set(e,[t]),s.loadSpriteFrame(e,(function(t,i){
                var n,o=null!=(n=r.pendingFrameCallbacks.get(e))?n:[];
                r.pendingFrameCallbacks.delete(e),r.deps.isAlive()&&(!t&&i?(r.loadedFrames.set(e,i),o.forEach((function(e){
                    return e(i)
                }))):console.warn("[PlaythroughHudView] Failed to load sprite frame: "+e,t))
            })))
        }
    }
    applyFrame(e,t) {
        var r;
        if(null!=e&&e.isValid&&this.deps.isAlive()){
            var i=null!=(r=e.getComponent(o))?r:e.addComponent(o);
            d(i,t)
        }
    }
    ensureTransform(e,t,r) {
        var i,n=null!=(i=e.getComponent(l))?i:e.addComponent(l);
        return n.setContentSize(t,r),n
    }
    setNodeLayerRecursive(e,r) {
        e.layer=r;
        for(var i,n=t(h(e)); !(i=n()).done;
        ){
            var o=i.value;
            this.setNodeLayerRecursive(o,r)
        }
    }
    normalizeCycle(e) {
        return Math.max(1,Math.floor(Number(e)||1))
    }
}

const e = PlaythroughHudView;

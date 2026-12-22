// @ts-nocheck
// 逆向生成自 chunks:///_virtual/PopupMask.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, _decorator, Color, Component, Node, Button, view, UITransform, Sprite, Graphics } from 'cc';
import { getNodeChildren, safeOff } from './NodeChildren';

const e = inheritsLoose;
const n = createForOfIteratorHelperLoose;
const o = cclegacy;
const i = _decorator;
const a = Color;
const r = Component;
const l = Node;
const s = Button;
const h = view;
const d = UITransform;
const p = Sprite;
const u = Graphics;
const c = getNodeChildren;
const g = safeOff;

var C;
var v = i.ccclass;
var f = "ScreenDim";
var m = "ScreenDimFill";
var S = "ScreenDimGraphics";
var w = new a(22,22,23,240);
var y = v("PopupMaskResizeWatcher")(C=function(t){function n(){for(var e,n=arguments.length,o=new Array(n),i=0;i<n;i++)o[i]=arguments[i];return(e=t.call.apply(t,[this].concat(o))||this).lastWidth=0,e.lastHeight=0,e}return e(n,t),n.prototype.update=function(){var t=PopupMask.getSize(this.node);Math.abs(t.width-this.lastWidth)<.5&&Math.abs(t.height-this.lastHeight)<.5||(this.lastWidth=t.width,this.lastHeight=t.height,PopupMask.drawWithSize(this.node,t.width,t.height))},n}(r))||C;

export class PopupMask {
    [key: string]: any;
    static [key: string]: any;
    static ensure(t) {
        var e,n=t.getChildByName(f);
        n?n.setSiblingIndex(0):(n=new l(f),t.insertChild(n,0)),this.setLayerRecursive(n,t.layer),this.draw(n),null!=n.getComponent(y)||n.addComponent(y);
        var o=null!=(e=n.getComponent(s))?e:n.addComponent(s);
        return o.transition=s.Transition.NONE,o.zoomScale=1,o.duration=0,n.setScale(1,1,1),this.stopContentTouchPropagation(t),n
    }
    static getSize(t) {
        var e,n,o,i,a,r,l=h.getVisibleSize(),s=null==(e=t.parent)||null==(e=e.getComponent(d))?void 0:e.contentSize,p=null==(n=t.parent)||null==(n=n.parent)||null==(n=n.getComponent(d))?void 0:n.contentSize;
        return{
            width:Math.max(l.width||0,null!=(o=null==s?void 0:s.width)?o:0,null!=(i=null==p?void 0:p.width)?i:0,720),height:Math.max(l.height||0,null!=(a=null==s?void 0:s.height)?a:0,null!=(r=null==p?void 0:p.height)?r:0,1280)
        }
    }
    static draw(t) {
        var e=this.getSize(t),n=e.width,o=e.height;
        this.drawWithSize(t,n,o)
    }
    static drawWithSize(t,e,n) {
        var o,i;
        (null!=(o=t.getComponent(d))?o:t.addComponent(d)).setContentSize(e,n);
        var a=t.getChildByName(m);
        a||(a=new l(m),t.addChild(a)),(null!=(i=a.getComponent(d))?i:a.addComponent(d)).setContentSize(e,n),a.setPosition(0,0,0),a.setSiblingIndex(0),a.layer=t.layer;
        var r=a.getComponent(p);
        null!=r&&r.spriteFrame?(r.enabled=!0,r.color=w,r.sizeMode=p.SizeMode.CUSTOM):r&&(r.enabled=!1),this.drawGraphicsFallback(t,e,n)
    }
    static drawGraphicsFallback(t,e,n) {
        var o,i,a=t.getChildByName(S);
        a||(a=new l(S),t.addChild(a)),(null!=(o=a.getComponent(d))?o:a.addComponent(d)).setContentSize(e,n),a.setPosition(0,0,0),a.setSiblingIndex(1),a.layer=t.layer;
        var r=null!=(i=a.getComponent(u))?i:a.addComponent(u);
        this.drawGraphics(r,e,n)
    }
    static drawGraphics(t,e,n) {
        t.clear(),t.fillColor=w,t.rect(-e/2,-n/2,e,n),t.fill()
    }
    static stopContentTouchPropagation(t) {
        var e=t.getChildByName("ContentRoot");
        if(e)this.bindStopPropagation(e);
        else for(var o,i=n(c(t)); !(o=i()).done;
        ){
            var a=o.value;
            a.name!==f&&this.bindStopPropagation(a)
        }
    }
    static bindStopPropagation(t) {
        g(t,l.EventType.TOUCH_START,this.stopTouchPropagation,this),g(t,l.EventType.TOUCH_END,this.stopTouchPropagation,this),t.on(l.EventType.TOUCH_START,this.stopTouchPropagation,this),t.on(l.EventType.TOUCH_END,this.stopTouchPropagation,this)
    }
    static stopTouchPropagation(t) {
        t.propagationStopped=!0
    }
    static setLayerRecursive(t,e) {
        t.layer=e;
        for(var o,i=n(c(t)); !(o=i()).done;
        ){
            var a=o.value;
            this.setLayerRecursive(a,e)
        }
    }
}

const t = PopupMask;

PopupMask.nodeName=f

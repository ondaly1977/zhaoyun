// @ts-nocheck
// 逆向生成自 chunks:///_virtual/RuntimeSentinel.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, _decorator, Node, game, input, Input, view, UITransform, BlockInputEvents, Vec3, Graphics, Color, Label, Button, director, Component } from 'cc';
import { getNodeChildCount, getNodeChildren } from './NodeChildren';
import { GlobalFontManager } from './GlobalFontManager';
const { ccclass, property } = _decorator;

const e = inheritsLoose;
const t = createForOfIteratorHelperLoose;
const o = _decorator;
const l = Node;
const a = game;
const r = input;
const u = Input;
const s = view;
const d = UITransform;
const c = BlockInputEvents;
const h = Vec3;
const f = Graphics;
const v = Color;
const C = Label;
const p = Button;
const g = director;
const m = Component;
const y = getNodeChildCount;
const T = getNodeChildren;
const S = GlobalFontManager;

var E;
var b;
var w = o.ccclass;
var L = "RuntimeOverlay";
var R = 220;
var A = 0;
var N = 1;
var z = 2;
var I = 3;
var H = 4;
var x = 5;
var P = 6;
var O = 7;
var D = 8;
var M = 9;
var V = 10;
var _ = 11;
var B = 12;
var F = 0;
var U = 1;
var W = 2;
var k = 3;
var G = 4;
var J = 5;
var K = 6;
var q = 7;
var j = 8;
var Z = [19,241,150,58,224,223,162,199,199,191,106,234,53,143,97,59,97,235,27,171,16,217,215,49,8,58,140,24,99,104,120,189,60,138,213,230,231,61,163,185,113,136,234,220,248,157,86,30,241,54,192,241,30,58,82,136,180,238,30,109,124,49,103,155,150,3,103,239,52,232,21,129,217,149,63,82,49,45,32,180,251,2,105,241,228,152,236,167,83,74,129,158,38,219,244,113,245,158,110,152,151,139,34,121,240,219,11,169,82,10,62,139,206,127,82,145,70,101,42,47,90,214,2,36,101,250,250,156,211,16,114,151,135,222,170,25,167,30,235,43,76,243,162,49,227,135,150,213,117,231,110,44,173,185,138,5,30,52,116,108,192,216,129,68,149,28,45,70,207,54,124,110,180,243,144,56,169,31,12,112,94,102,184,44,105,133,217,157,183,67,36,66,200,155,9,212,144,184,51,233,190,76,176,214,40,6,234,227,52,110,27,50,199,120,133,166,219,189,214,198,133,167,200,133,56,45,97,3,199,244,250,172,179,215,29,66,217,11,111,93,105,166,51,78,161,105,248,232,155,134,147,72,92,100,170,139,172,0,148,187,177,171,252,28,19,36,185,9,226,230,53,217,89,208,141,66,118,16,95,5,84,122,53,43,25,47,121,169,168,96,23,209,204,68,183,152,243,24,31,222,254,251,74,95,224,13,245,15,180,131,80,172,181,166,98,202,5,129,60,15,201,27,66,156,68,197,178,1,55,201,60,39,39,37,35,151,19,205,195,171,135,218,149,235,50,242,104,81,8,231,153,30,202,54,215,189,20,61,4,161,47,123,244,50,121,106,84,89,106,163,253,39,112,24,189,30,38,83,150,188,219,77,50,142,245,28,153,112,2,112,122,94,229,197,175,148,20,134,26,210,163,160,68,61,170,212,144,223,98,75,179,13,33,131,246,59,184,212,194,18,254,245,175,227,238,129,162,212,235,83,105,28,79,138,27,54,116,102,212,139,34,152,191,31,72,212,183,245,129,156,221,144,90,212,35,29,110,216,216,27,142,203,130,245,123,96,118,155,17,53,242,200,85,12,2,55,46,38,146,231,30,246,194,178,222,136,92,133,72,217,13,243,68,188,146,145,111,64,186,40,101,193,55,44,103,151,232,188,71,231,141,196,78,254,75,35,142,0,68,82,96,59,226,104,0,61,69,3,245,184,218,97,236,149,179,113,125,11,171,193,234,235,223,182,171,247];
var Q = [90,33,199,136,19,239,64,156,114,11,213,54,164,25,110,241];
var X = [141,50,113,4,186,95,32,200,23,230,73,147,44,176,13,100,251,85,168];
var Y = null;

function $(){if(Y)return Y;try{var n=Z.map((function(n,e){return n^Q[(5*e+3)%Q.length]^X[(7*e+11)%X.length]^29*e+83&255}));Y=JSON.parse(function(n){var e=globalThis.TextDecoder;if(e)return(new e).decode(new Uint8Array(n));for(var t="",i=0;i<n.length;){var o,l,a,r=n[i++];if(r<128)t+=String.fromCharCode(r);else if(192!=(224&r))if(224!=(240&r)){var u=(7&r)<<18|(63&(null!=(o=n[i++])?o:0))<<12|(63&(null!=(l=n[i++])?l:0))<<6|63&(null!=(a=n[i++])?a:0);u-=65536,t+=String.fromCharCode(55296+(u>>10),56320+(1023&u))}else{var s,d,c=null!=(s=n[i++])?s:0,h=null!=(d=n[i++])?d:0;t+=String.fromCharCode((15&r)<<12|(63&c)<<6|63&h)}else{var f,v=null!=(f=n[i++])?f:0;t+=String.fromCharCode((31&r)<<6|63&v)}}return t}(n))}catch(n){console.error("[RuntimeSentinel] Decode failed.",n),Y=[["Runtime","Close","A:","B:","C:","D","E:","F:","G:","H:","I:","J:","K:"],["unavailable","unavailable","unavailable","unavailable","unavailable","unavailable","unavailable","unavailable","unavailable"]]}return Y}

@ccclass('RuntimeSentinel')
export class RuntimeSentinel extends Component {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        super();
        this.n1=0,this.n2=0,this.n3=null
    }
    static install() {
        var n;
        if(null==(n=this.n0)||!n.isValid){
            var e=new l("RuntimeSentinel");
            e.addComponent(i),a.addPersistRootNode(e),this.n0=e
        }
    }
    onEnable() {
        r.on(u.EventType.TOUCH_END,this.onInputEnd,this)
    }
    onDisable() {
        r.off(u.EventType.TOUCH_END,this.onInputEnd,this)
    }
    onDestroy() {
        i.n0===this.node&&(i.n0=null)
    }
    onInputEnd(n) {
        var e;
        if(null==(e=this.n3)||!e.isValid){
            var t=n.getUILocation();
            if(this.isTargetArea(t)){
                var i=Date.now();
                i-this.n2>1200&&(this.n1=0),this.n2=i,this.n1+=1,this.n1<12||(this.clearSeq(),this.openLayer())
            }else this.clearSeq()
        }
    }
    isTargetArea(n) {
        return n.x>=0&&n.y>=0&&n.x<=96&&n.y<=96
    }
    clearSeq() {
        this.n1=0,this.n2=0
    }
    openLayer() {
        var n,e=this,t=this.findParent();
        if(null!=t&&t.isValid){
            null==(n=t.getChildByName(L))||n.destroy();
            var i=this.createRoot(t),o=this.createPanel(i);
            this.createTitle(o),this.createLines(o),this.createCloseButton(o,(function(){
                return e.closeLayer(i)
            })),t.addChild(i),i.setSiblingIndex(Math.max(0,y(t)-1)),this.n3=i
        }
    }
    closeLayer(n) {
        n.isValid&&n.destroy(),this.n3===n&&(this.n3=null)
    }
    createRoot(n) {
        var e,t,i,o=this,a=s.getVisibleSize(),r=null==(e=n.getComponent(d))?void 0:e.contentSize,u=Math.max(null!=(t=null==r?void 0:r.width)?t:0,a.width||720),C=Math.max(null!=(i=null==r?void 0:r.height)?i:0,a.height||1280),p=new l(L);
        p.layer=n.layer,p.addComponent(d).setContentSize(u,C),p.addComponent(c),p.setPosition(h.ZERO);
        var g=p.addComponent(f);
        return g.fillColor=new v(0,0,0,150),g.rect(-u/2,-C/2,u,C),g.fill(),p.on(l.EventType.TOUCH_END,(function(){
            return o.closeLayer(p)
        }),this),p
    }
    createPanel(n) {
        var e,t,i=null==(e=n.getComponent(d))?void 0:e.contentSize,o=Math.max(300,Math.min(640,(null!=(t=null==i?void 0:i.width)?t:720)-48)),a=new l("RuntimePanel");
        a.layer=n.layer,a.addComponent(d).setContentSize(o,560),a.addComponent(c),a.on(l.EventType.TOUCH_START,this.stopInput,this),a.on(l.EventType.TOUCH_END,this.stopInput,this);
        var r=a.addComponent(f);
        return r.fillColor=new v(23,25,34,245),r.strokeColor=new v(210,184,120,255),r.lineWidth=2,r.rect(-o/2,-280,o,560),r.fill(),r.stroke(),n.addChild(a),a.setPosition(0,0,1),a
    }
    createTitle(n) {
        var e=$()[0],t=this.createLabel(n,e[A],0,214,this.getContentWidth(n),56,34);
        t.horizontalAlign=C.HorizontalAlign.CENTER,t.verticalAlign=C.VerticalAlign.CENTER,t.color=new v(255,232,171,255)
    }
    createLines(n) {
        var e=$(),t=e[0],i=e[1],o=[""+t[z]+i[F],""+t[I]+i[G],""+t[H]+i[J],t[x],""+t[P]+i[U],""+t[O]+i[W],""+t[D]+i[k],""+t[M]+i[K],""+t[V]+i[q],""+t[_]+i[j],""+t[B]+this.getLocationText()],l=this.createLabel(n,o.join("\n"),0,18,this.getContentWidth(n),360,20);
        l.horizontalAlign=C.HorizontalAlign.LEFT,l.verticalAlign=C.VerticalAlign.CENTER,l.lineHeight=30,l.enableWrapText=!0,l.overflow=C.Overflow.SHRINK
    }
    createCloseButton(n,e) {
        var t=new l("CloseButton");
        t.layer=n.layer,t.addComponent(d).setContentSize(R,64);
        var i=t.addComponent(f);
        i.fillColor=new v(188,55,48,255),i.strokeColor=new v(255,232,171,255),i.lineWidth=2,i.rect(-110,-32,R,64),i.fill(),i.stroke();
        var o=t.addComponent(p);
        o.transition=p.Transition.SCALE,o.zoomScale=.94,t.on(p.EventType.CLICK,e),n.addChild(t),t.setPosition(0,-224,2);
        var a=this.createLabel(t,$()[0][N],0,0,196,56,28);
        a.horizontalAlign=C.HorizontalAlign.CENTER,a.verticalAlign=C.VerticalAlign.CENTER
    }
    createLabel(n,e,t,i,o,a,r) {
        var u=new l("Label");
        u.layer=n.layer,u.addComponent(d).setContentSize(o,a);
        var s=u.addComponent(C);
        return s.string=e,s.fontSize=r,s.lineHeight=Math.round(1.25*r),s.color=v.WHITE,s.enableWrapText=!0,s.overflow=C.Overflow.SHRINK,S.applyToLabel(s),n.addChild(u),u.setPosition(t,i,3),s
    }
    getContentWidth(n) {
        var e,t,i=null!=(e=null==(t=n.getComponent(d))?void 0:t.contentSize.width)?e:640;
        return Math.max(240,i-84)
    }
    findParent() {
        var n,e,t=g.getScene();
        return null!=(n=null!=(e=this.findChild(t,"PopupLayer"))?e:this.findChild(t,"Canvas"))?n:t
    }
    findChild(n,e) {
        if(null==n||!n.isValid)return null;
        if(n.name===e)return n;
        for(var i,o=t(T(n)); !(i=o()).done;
        ){
            var l=i.value,a=this.findChild(l,e);
            if(a)return a
        }return null
    }
    getLocationText() {
        var n=globalThis.location;
        return(null==n?void 0:n.origin)||(null==n?void 0:n.href)||"unknown"
    }
    stopInput(n) {
        n.propagationStopped=!0
    }
}

const i = RuntimeSentinel;

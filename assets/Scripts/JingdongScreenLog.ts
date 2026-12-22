// @ts-nocheck
// 逆向生成自 chunks:///_virtual/JingdongScreenLog.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, _decorator, Label, Node, game, director, Director, view, UITransform, Graphics, Color, Button, BlockInputEvents, Component } from 'cc';
import { getNodeChildren } from './NodeChildren';
const { ccclass, property } = _decorator;

const e = inheritsLoose;
const t = createForOfIteratorHelperLoose;
const o = _decorator;
const l = Label;
const r = Node;
const a = game;
const s = director;
const c = Director;
const u = view;
const d = UITransform;
const h = Graphics;
const g = Color;
const f = Button;
const v = BlockInputEvents;
const C = Component;
const p = getNodeChildren;

var L;
var m;
var b = o.ccclass;
var E = l.VerticalAlign;
var y = l.HorizontalAlign;

@ccclass('JingdongScreenLog')
export class JingdongScreenLog extends Component {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        super();
        this.entries=[],this.originalConsole={

        },this.panel=null,this.toggle=null,this.contentLabel=null
    }
    static installIfJingdong() {
        var n;
        if(this.isJingdongRuntime()&&(null==(n=this.root)||!n.isValid)){
            globalThis.CDYYG_LOG_LEVEL="debug";
            var e=new r("JingdongScreenLog");
            e.addComponent(i),a.addPersistRootNode(e),this.root=e
        }
    }
    onLoad() {
        this.installConsoleCapture(),this.append("info",["[JD Screen Log] 已开启临时屏幕日志"]),s.on(c.EVENT_AFTER_SCENE_LAUNCH,this.mount,this),this.mount()
    }
    onDestroy() {
        s.off(c.EVENT_AFTER_SCENE_LAUNCH,this.mount,this),this.restoreConsole(),i.root===this.node&&(i.root=null)
    }
    mount() {
        var n,e,t;
        this.destroyView();
        var i=this.findOverlayParent();
        if(null!=i&&i.isValid){
            var o=u.getVisibleSize(),l=null==(n=i.getComponent(d))?void 0:n.contentSize,r=Math.max(null!=(e=null==l?void 0:l.width)?e:0,o.width||720),a=Math.max(null!=(t=null==l?void 0:l.height)?t:0,o.height||1280);
            this.toggle=this.createToggle(i,r,a),this.panel=this.createPanel(i,r,a),this.panel.active=!0,this.toggle.active=!1,this.refreshLabel()
        }
    }
    destroyView() {
        var n,e;
        null!=(n=this.panel)&&n.isValid&&this.panel.destroy(),null!=(e=this.toggle)&&e.isValid&&this.toggle.destroy(),this.panel=null,this.toggle=null,this.contentLabel=null
    }
    createToggle(n,e,t) {
        var i,o,a=this,s=new r("JingdongScreenLogToggle");
        s.layer=n.layer,s.addComponent(d).setContentSize(96,54),s.setPosition(e/2-58,t/2-142,100);
        var c=s.addComponent(h);
        c.fillColor=new g(24,31,43,235),c.roundRect(-48,-27,96,54,10),c.fill();
        var u=s.addComponent(f);
        return u.transition=f.Transition.SCALE,u.zoomScale=.94,s.on(null!=(i=null==(o=f.EventType)?void 0:o.CLICK)?i:"click",(function(){
            var n,e;
            null!=(n=a.panel)&&n.isValid&&null!=(e=a.toggle)&&e.isValid&&(a.panel.active=!0,a.toggle.active=!1,a.refreshLabel())
        }),this),this.createLabel(s,"ToggleLabel","日志",0,0,96,54,26,g.WHITE,l.VerticalAlign.CENTER),n.addChild(s),s.setSiblingIndex(n.children.length-1),s
    }
    createPanel(n,e,t) {
        var i=this,o=Math.max(320,Math.min(680,e-32)),a=Math.min(600,Math.max(280,t-72)),s=new r("JingdongScreenLogPanel");
        s.layer=n.layer,s.addComponent(d).setContentSize(o,a),s.addComponent(v),s.setPosition(12,t/2-a/2-22,100);
        var c=s.addComponent(h);
        c.fillColor=new g(13,18,25,235),c.strokeColor=new g(83,215,154,255),c.lineWidth=2,c.roundRect(-o/2,-a/2,o,a,12),c.fill(),c.stroke();
        var u=o-180;
        this.createLabel(s,"Title","京东临时日志",-o/2+18+u/2,a/2-28,u,42,25,new g(119,241,173,255),l.VerticalAlign.CENTER,l.HorizontalAlign.LEFT),this.createActionButton(s,"ClearButton","清空",o/2-132,a/2-28,72,(function(){
            i.entries.length=0,i.refreshLabel()
        })),this.createActionButton(s,"HideButton","收起",o/2-52,a/2-28,72,(function(){
            var n,e;
            null!=(n=i.panel)&&n.isValid&&null!=(e=i.toggle)&&e.isValid&&(i.panel.active=!1,i.toggle.active=!0)
        }));
        var f=o-40,C=a-82,p=a/2-60;
        return this.contentLabel=this.createLabel(s,"Content","",0,p-C/2,f,C,15,new g(232,239,245,255),l.VerticalAlign.TOP,l.HorizontalAlign.LEFT),this.contentLabel.enableWrapText=!0,this.contentLabel.overflow=l.Overflow.CLAMP,n.addChild(s),s.setSiblingIndex(n.children.length-1),s
    }
    createActionButton(n,e,t,i,o,l,a) {
        var s,c,u=new r(e);
        u.layer=n.layer,u.addComponent(d).setContentSize(l,34),u.setPosition(i,o,2);
        var v=u.addComponent(h);
        v.fillColor=new g(49,85,76,255),v.roundRect(-l/2,-17,l,34,7),v.fill();
        var C=u.addComponent(f);
        C.transition=f.Transition.SCALE,C.zoomScale=.92,u.on(null!=(s=null==(c=f.EventType)?void 0:c.CLICK)?s:"click",a,this),this.createLabel(u,"Label",t,0,0,l,34,18,g.WHITE,E.CENTER),n.addChild(u)
    }
    createLabel(n,e,t,i,o,a,s,c,u,h,g) {
        void 0===g&&(g=y.CENTER);
        var f=new r(e);
        f.layer=n.layer,f.addComponent(d).setContentSize(a,s),f.setPosition(i,o,3);
        var v=f.addComponent(l);
        return v.string=t,v.fontSize=c,v.lineHeight=c+6,v.color=u,v.horizontalAlign=g,v.verticalAlign=h,v.overflow=l.Overflow.SHRINK,n.addChild(f),v
    }
    installConsoleCapture() {
        var n=this;
        if("undefined"!=typeof console)for(var e=console,t=function(){
            var t=o[i],l=e[t]; if("function"!=typeof l)return 1;
            n.originalConsole[t]=l.bind(console),e[t]=function(){
                for(var e,i,o=arguments.length,l=new Array(o),r=0; r<o;
                r++)l[r]=arguments[r];
                n.append(t,l),null==(e=(i=n.originalConsole)[t])||e.call.apply(e,[i].concat(l))
            }
        },i=0,o=["debug","info","log","warn","error"];
        i<o.length;
        i++)t()
    }
    restoreConsole() {
        if("undefined"!=typeof console)for(var n=console,e=0,t=["debug","info","log","warn","error"]; e<t.length;
        e++){
            var i=t[e],o=this.originalConsole[i];
            o&&(n[i]=o)
        }
    }
    append(n,e) {
        var t=this,i="error"===n?"E":"warn"===n?"W":"debug"===n?"D":"I",o=(new Date).toTimeString().slice(0,8),l=e.map((function(n){
            return t.formatValue(n)
        })).join(" ");
        this.entries.push((o+" ["+i+"] "+l).slice(0,720)),this.entries.length>80&&this.entries.splice(0,this.entries.length-80),this.refreshLabel()
    }
    refreshLabel() {
        var n;
        null!=(n=this.contentLabel)&&n.isValid&&(this.contentLabel.string=this.entries.slice(-8).join("\n"))
    }
    formatValue(n) {
        if("string"==typeof n)return n;
        if(n instanceof Error)return n.name+": "+n.message;
        try{
            var e=JSON.stringify(n);
            if(e)return e
        }catch(n){

        }try{
            return String(n)
        }catch(n){
            return"[unprintable]"
        }
    }
    findOverlayParent() {
        var n,e,t=s.getScene();
        return null!=(n=null!=(e=this.findChild(t,"PopupLayer"))?e:this.findChild(t,"Canvas"))?n:t
    }
    findChild(n,e) {
        if(null==n||!n.isValid)return null;
        if(n.name===e)return n;
        for(var i,o=t(p(n)); !(i=o()).done;
        ){
            var l=i.value,r=this.findChild(l,e);
            if(r)return r
        }return null
    }
    isJingdongRuntime() {
        var n,e=globalThis;
        return!0===e.__JINGDONG_MINIGAME__||!0===(null==(n=e.GameGlobal)?void 0:n.__JINGDONG_MINIGAME__)
    }
}

const i = JingdongScreenLog;

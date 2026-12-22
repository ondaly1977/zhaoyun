// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleEntryLoadingIndicator.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Tween, Node, UITransform, Graphics, Color, tween, Label } from 'cc';

const t = cclegacy;
const n = Tween;
const a = Node;
const i = UITransform;
const l = Graphics;
const r = Color;
const o = tween;
const d = Label;

var s = "BattleEntryLoadingIndicator";
var c = "BattleEntryLoadingSpinner";

export class BattleEntryLoadingIndicator {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.root=null,this.delayHandler=null,this.deps=e
    }
    schedule() {
        var e=this;
        this.cancel();
        var t=function t(){
            e.delayHandler===t&&(e.delayHandler=null,e.show())
        };
        this.delayHandler=t,this.deps.scheduleOnce(t,.5)
    }
    cancel() {
        var e=this.delayHandler;
        this.delayHandler=null,e&&this.deps.unschedule(e);
        var t=this.root;
        this.root=null;
        var a=null==t?void 0:t.getChildByName(c);
        null!=a&&a.isValid&&n.stopAllByTarget(a),null!=t&&t.isValid&&t.destroy()
    }
    show() {
        var e;
        if(this.deps.isAlive()){
            var t=this.deps.getCover();
            if(null!=t&&t.isValid){
                null==(e=t.getChildByName(s))||e.destroy();
                var n=new a(s);
                n.layer=t.layer,n.addComponent(i).setContentSize(560,150),n.setPosition(0,0,20);
                var l=this.createSpinner(t.layer);
                n.addChild(l),n.addChild(this.createLabel(t.layer)),t.addChild(n),n.setSiblingIndex(Math.max(0,t.children.length-1)),this.root=n
            }
        }
    }
    createSpinner(e) {
        var t=new a(c);
        t.layer=e,t.addComponent(i).setContentSize(80,80),t.setPosition(0,38,0);
        for(var n=t.addComponent(l),d=0; d<8;
        d+=1){
            var s=360*d/8*Math.PI/180;
            n.fillColor=new r(255,255,255,80+20*d),n.circle(27*Math.sin(s),27*Math.cos(s),4.5),n.fill()
        }return o(t).repeatForever(o().by(.8,{
            angle:-360
        },{
            easing:"linear"
        })).start(),t
    }
    createLabel(e) {
        var t=new a("BattleEntryLoadingLabel");
        t.layer=e,t.addComponent(i).setContentSize(520,54),t.setPosition(0,-30,0);
        var n=t.addComponent(d);
        return n.string="正在进入第一关…",n.fontSize=30,n.lineHeight=38,n.color=r.WHITE,n.horizontalAlign=d.HorizontalAlign.CENTER,n.verticalAlign=d.VerticalAlign.CENTER,n.enableWrapText=!1,n.overflow=d.Overflow.SHRINK,n.enableOutline=!0,n.outlineColor=r.BLACK,n.outlineWidth=2,t
    }
}

const e = BattleEntryLoadingIndicator;

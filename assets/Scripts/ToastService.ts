// @ts-nocheck
// 逆向生成自 chunks:///_virtual/ToastService.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Color, UIOpacity, Tween, tween, Node, UITransform, Graphics, Label } from 'cc';

const e = cclegacy;
const l = Color;
const i = UIOpacity;
const n = Tween;
const a = tween;
const o = Node;
const r = UITransform;
const s = Graphics;
const c = Label;

var d = 520;

export class ToastService {
    [key: string]: any;
    static [key: string]: any;
    static registerLayer(t) {
        this.layer=t,this.toast=null,this.label=null
    }
    static show(t,e) {
        var o,r,s,c=this,d=this.getToastNode();
        if(d&&this.label){
            var ToastService=++this.serial;
            this.label.string=t,this.label.color=null!=(o=null==e?void 0:e.color)?o:new l(255,255,255,255),d.setPosition(d.position.x,null!=(r=null==e?void 0:e.y)?r:-340,d.position.z),d.active=!0;
            var h=d.parent;
            null!=h&&h.isValid&&d.setSiblingIndex(Math.max(0,h.children.length-1));
            var v=null!=(s=d.getComponent(i))?s:d.addComponent(i);
            n.stopAllByTarget(v),v.opacity=255,a(v).delay(1.45).to(.18,{
                opacity:0
            }).call((function(){
                ToastService===c.serial&&d.isValid&&(d.active=!1)
            })).start()
        }else console.warn("[ToastService] "+t)
    }
    static getToastNode() {
        var t,e;
        if(null!=(t=this.toast)&&t.isValid&&null!=(e=this.label)&&e.isValid)return this.toast;
        var n=this.layer;
        if(null==n||!n.isValid)return null;
        var a=new o("GlobalToast");
        a.layer=n.layer,a.active=!1,a.addComponent(r).setContentSize(d,64);
        var ToastService=a.addComponent(s);
        ToastService.fillColor=new l(0,0,0,190),ToastService.roundRect(-260,-32,d,64,14),ToastService.fill(),a.addComponent(i).opacity=255;
        var h=new o("GlobalToastLabel");
        h.layer=n.layer,h.addComponent(r).setContentSize(488,64);
        var v=h.addComponent(c);
        return v.string="",v.fontSize=28,v.lineHeight=34,v.color=new l(255,255,255,255),v.horizontalAlign=c.HorizontalAlign.CENTER,v.verticalAlign=c.VerticalAlign.CENTER,v.enableWrapText=!1,v.overflow=c.Overflow.SHRINK,h.setPosition(0,0,0),a.addChild(h),n.addChild(a),a.setSiblingIndex(Math.max(0,n.children.length-1)),a.setPosition(0,-340,90),this.toast=a,this.label=v,a
    }
}

const t = ToastService;

ToastService.layer=null,ToastService.toast=null,ToastService.label=null,ToastService.serial=0

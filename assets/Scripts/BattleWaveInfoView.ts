// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleWaveInfoView.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Color, Vec3, UITransform, Node, Label } from 'cc';

const t = cclegacy;
const n = Color;
const a = Vec3;
const o = UITransform;
const r = Node;
const i = Label;

var l = new n(255,255,255,255);
var s = new n(0,0,0,255);

export class BattleWaveInfoView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.deps=e
    }
    refresh(e,t,n,o,r) {
        void 0===r&&(r=!1);
        var i=this.deps.getWaveLabel();
        if(i){
            var l=this.ensureLabels(i),s=Math.max(1,Math.floor(n));
            l.difficulty.node.active=!r,l.chapter.node.active=!r,l.difficulty.string="第"+this.formatChineseNumber(e)+"难",l.chapter.string=t,l.progress.string=r?"第"+s+"波":s+"/"+Math.max(0,Math.floor(o)),l.progress.node.setPosition(r?a.ZERO:new a(0,.95*-l.lineGap,0)),l.progress.node.setScale(r?new a(1.4,1.4,1):a.ONE)
        }
    }
    ensureLabels(e) {
        var t,n=e.node,r=n.getComponent(o),i=Math.max(120,null!=(t=null==r?void 0:r.width)?t:160),l=Math.max(12,Math.round(1.5*(e.fontSize||28))),s=Math.max(10,Math.round(.6*l)),h=Math.max(22,Math.round(.88*l));
        r&&r.setContentSize(i,Math.max(r.height,l+2*h));
        var u=this.ensureLabelNode(n,"WaveInfoDifficultyLabel",e,i,s),f=this.ensureLabelNode(n,"WaveInfoChapterLabel",e,i,l),d=this.ensureLabelNode(n,"WaveInfoProgressLabel",e,i,s);
        return u.node.setPosition(new a(0,1.15*h,0)),f.node.setPosition(new a(0,0,0)),d.node.setPosition(new a(0,.95*-h,0)),e.enabled=!1,{
            difficulty:u,chapter:f,progress:d,lineGap:h
        }
    }
    ensureLabelNode(e,t,n,a,o) {
        var h=e.getChildByName(t);
        h||(h=new r(t),e.addChild(h)),h.layer=e.layer,this.deps.ensureTransform(h,a,Math.ceil(1.35*o));
        var u=h.getComponent(i);
        return u||(u=h.addComponent(i)),u.font=n.font,u.color=l,u.fontSize=o,u.lineHeight=Math.ceil(1.2*o),u.horizontalAlign=n.horizontalAlign,u.verticalAlign=n.verticalAlign,u.enableWrapText=!1,u.enableOutline=!0,u.outlineColor=s,u.outlineWidth=3,u.enabled=!0,u
    }
    formatChineseNumber(e) {
        var t=["零","一","二","三","四","五","六","七","八","九"],n=Math.max(0,Math.floor(e));
        if(n<=10)return 10===n?"十":t[n];
        if(n<20)return"十"+t[n%10];
        if(n<100){
            var a=n%10;
            return t[Math.floor(n/10)]+"十"+(a>0?t[a]:"")
        }return""+n
    }
}

const e = BattleWaveInfoView;

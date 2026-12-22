// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleWeaponSkillCastNameView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Color, Tween, UIOpacity, tween, Vec3, Node, Label, UITransform } from 'cc';
import { GlobalFontManager } from './GlobalFontManager';

const t = createForOfIteratorHelperLoose;
const n = cclegacy;
const a = Color;
const o = Tween;
const i = UIOpacity;
const l = tween;
const r = Vec3;
const s = Node;
const u = Label;
const c = UITransform;
const p = GlobalFontManager;

var d = "SkillNameLabel";
var g = new a(255,220,84,255);
var v = new a(18,6,1,255);

export class BattleWeaponSkillCastNameView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.activeTextNodes=new Map,this.deps=e
    }
    play(e) {
        var t=e.skillDisplayName;
        if(t){
            var n=this.deps.getLayer(),a=this.deps.getNameAnchorNode(e.ownerUid);
            null!=n&&n.isValid&&null!=a&&a.isValid&&(this.playHeroNamePulse(a),this.playSkillNameText(e.ownerUid,t,a,n))
        }
    }
    clear() {
        for(var e,n=t(this.activeTextNodes.values()); !(e=n()).done;
        ){
            var a=e.value;
            if(a.isValid){
                o.stopAllByTarget(a);
                var l=a.getComponent(i);
                l&&o.stopAllByTarget(l),a.destroy()
            }
        }this.activeTextNodes.clear()
    }
    playHeroNamePulse(e) {
        var t=e.scale.clone();
        l(e).to(.09,{
            scale:new r(1.28*t.x,1.28*t.y,t.z)
        },{
            easing:"quadOut"
        }).to(.14,{
            scale:t
        },{
            easing:"quadIn"
        }).start()
    }
    playSkillNameText(e,t,n,a) {
        var s,u=this.ensureTextNode(e,a),c=this.getTextStartPosition(n,a),p=new r(c.x,c.y+46,c.z);
        u.setPosition(c),u.setScale(new r(.92,.92,1)),u.setSiblingIndex(this.deps.getNodeChildCount(a)-1),this.applyText(u,t);
        var d=null!=(s=u.getComponent(i))?s:u.addComponent(i);
        o.stopAllByTarget(u),o.stopAllByTarget(d),d.opacity=0,l(d).to(.1,{
            opacity:255
        },{
            easing:"quadOut"
        }).delay(Math.max(0,.97)).to(.28,{
            opacity:0
        },{
            easing:"quadIn"
        }).start(),l(u).to(1.35,{
            position:p,scale:new r(1.05,1.05,1)
        },{
            easing:"quadOut"
        }).start()
    }
    ensureTextNode(e,t) {
        var n=this.activeTextNodes.get(e);
        if(null!=n&&n.isValid)return n.parent!==t&&t.addChild(n),n;
        var a=new s("WeaponSkillCastName_"+e);
        return this.deps.ensureTransform(a,180,46),t.addChild(a),this.activeTextNodes.set(e,a),a
    }
    applyText(e,t) {
        var n=this.ensureLabel(e);
        this.configureLabel(n,t)
    }
    ensureLabel(e) {
        var t,n,a=null!=(t=e.getChildByName(d))?t:new s(d);
        return a.parent||e.addChild(a),this.deps.ensureTransform(a,180,46),a.setPosition(new r(0,0,0)),null!=(n=a.getComponent(u))?n:a.addComponent(u)
    }
    configureLabel(e,t) {
        e.string=t,e.fontSize=32,e.lineHeight=46,e.horizontalAlign=u.HorizontalAlign.CENTER,e.verticalAlign=u.VerticalAlign.CENTER,e.color=g,e.enableOutline=!0,e.outlineColor=v,e.outlineWidth=4,e.overflow=u.Overflow.SHRINK,p.applyToLabel(e)
    }
    getTextStartPosition(e,t) {
        var n=t.getComponent(c),a=e.getComponent(c);
        if(n&&a){
            var o=a.convertToWorldSpaceAR(new r(0,58,0));
            return n.convertToNodeSpaceAR(o)
        }var i=e.worldPosition.clone();
        return n?n.convertToNodeSpaceAR(new r(i.x,i.y+58,i.z)):new r(e.position.x,e.position.y+58,e.position.z)
    }
}

const e = BattleWeaponSkillCastNameView;

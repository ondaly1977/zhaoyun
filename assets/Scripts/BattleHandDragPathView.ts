// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHandDragPathView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Vec3, Sprite, Node } from 'cc';

const e = createForOfIteratorHelperLoose;
const i = cclegacy;
const r = Vec3;
const s = Sprite;
const o = Node;

export class BattleHandDragPathView {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        this.root=null,this.arrow=null,this.target=null,this.segments=[],this.startWorldPosition=null,this.endWorldPosition=null,this.deps=t
    }
    show(t,e) {
        this.startWorldPosition=new r(t.x,t.y,t.z),this.deps.ensureSpriteFrames(),this.ensureRoot(),this.update(e)
    }
    update(t) {
        var e;
        if(!(null!=(e=this.root)&&e.active&&this.endWorldPosition&&Math.abs(this.endWorldPosition.x-t.x)<.5&&Math.abs(this.endWorldPosition.y-t.y)<.5)){
            this.endWorldPosition=new r(t.x,t.y,t.z);
            var i=this.ensureRoot();
            if(i&&this.startWorldPosition){
                var s=this.deps.getLineSpriteFrame(),o=this.deps.getArrowSpriteFrame(),n=this.deps.getTargetSpriteFrame();
                if(s&&o&&n){
                    var a=t.x-this.startWorldPosition.x,h=t.y-this.startWorldPosition.y,d=Math.sqrt(a*a+h*h);
                    if(d<6)i.active=!1;
                    else{
                        i.active=!0,i.setSiblingIndex(this.deps.getNodeChildCount(i.parent)-1);
                        for(var l=180*Math.atan2(h,a)/Math.PI-90,u=a/d,g=h/d,p=Math.min(34,.35*d),m=Math.min(26,.35*d),v=Math.max(0,d-p-m),c=Math.max(0,Math.floor(v/18)),f=0; f<c;
                        f++){
                            var P=this.ensureSegment(f,s),w=p+18*f;
                            P.active=!0,P.setWorldPosition(new r(this.startWorldPosition.x+u*w,this.startWorldPosition.y+g*w,0)),P.setRotationFromEuler(0,0,l)
                        }for(var C=c; C<this.segments.length;
                        C++)this.segments[C].active=!1;
                        var M=this.ensureArrow(o),W=Math.max(.5*d,d-m);
                        M.active=!0,M.setWorldPosition(new r(this.startWorldPosition.x+u*W,this.startWorldPosition.y+g*W,0)),M.setRotationFromEuler(0,0,l);
                        var S=this.ensureTarget(n);
                        S.active=!0,S.setWorldPosition(new r(t.x,t.y,0)),S.setRotationFromEuler(0,0,0),S.setSiblingIndex(this.deps.getNodeChildCount(i)-1),M.setSiblingIndex(this.deps.getNodeChildCount(i)-1)
                    }
                }else i.active=!1
            }
        }
    }
    hide() {
        var t;
        null!=(t=this.root)&&t.isValid&&(this.root.active=!1),this.startWorldPosition=null,this.endWorldPosition=null
    }
    refreshSprites() {
        var t,i,r=this.deps.getLineSpriteFrame(),o=this.deps.getArrowSpriteFrame();
        if(r)for(var n,a=e(this.segments); !(n=a()).done;
        ){
            var h=n.value.getComponent(s);
            h&&(h.spriteFrame=r)
        }if(o&&null!=(t=this.arrow)&&t.isValid){
            var d=this.arrow.getComponent(s);
            d&&(d.spriteFrame=o)
        }var l=this.deps.getTargetSpriteFrame();
        if(l&&null!=(i=this.target)&&i.isValid){
            var u=this.target.getComponent(s);
            u&&(u.spriteFrame=l)
        }this.endWorldPosition&&this.update(this.endWorldPosition)
    }
    ensureRoot() {
        var t,e=this.deps.getEffectRoot();
        return null!=e&&e.isValid?(null!=(t=this.root)&&t.isValid?this.root.parent!==e&&this.root.setParent(e,!0):(this.root=new o("HandDragPath"),e.addChild(this.root)),this.deps.setNodeLayerRecursive(this.root,e.layer),this.root):null
    }
    ensureSegment(t,e) {
        var i,r,n=this.segments[t];
        null!=(i=n)&&i.isValid||(n=new o("HandDragPathLine_"+t),null==(r=this.root)||r.addChild(n),this.deps.ensureTransform(n,10,20),n.addComponent(s).sizeMode=s.SizeMode.CUSTOM,this.segments[t]=n);
        return n.getComponent(s).spriteFrame=e,n
    }
    ensureArrow(t) {
        var e,i;
        null!=(e=this.arrow)&&e.isValid||(this.arrow=new o("HandDragPathArrow"),null==(i=this.root)||i.addChild(this.arrow),this.deps.ensureTransform(this.arrow,27,18),this.arrow.addComponent(s).sizeMode=s.SizeMode.CUSTOM);
        return this.arrow.getComponent(s).spriteFrame=t,this.arrow
    }
    ensureTarget(t) {
        var e,i;
        null!=(e=this.target)&&e.isValid||(this.target=new o("HandDragPathTarget"),null==(i=this.root)||i.addChild(this.target),this.deps.ensureTransform(this.target,86,86),this.target.addComponent(s).sizeMode=s.SizeMode.CUSTOM);
        return this.target.getComponent(s).spriteFrame=t,this.target
    }
}

const t = BattleHandDragPathView;

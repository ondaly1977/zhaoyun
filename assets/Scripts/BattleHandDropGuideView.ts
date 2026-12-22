// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHandDropGuideView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Sprite, UITransform, Node, UIOpacity, Vec3, Tween } from 'cc';

const t = createForOfIteratorHelperLoose;
const i = cclegacy;
const o = Sprite;
const s = UITransform;
const n = Node;
const r = UIOpacity;
const a = Vec3;
const u = Tween;

export class BattleHandDropGuideView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.primaryGuide=null,this.lastSlotKey=null,this.guides=new Map,this.deps=e
    }
    showOne(e) {
        this.show([e])
    }
    show(e) {
        var i=this,o=this.deps.getHandRoot();
        if(o){
            var s=[].concat(e).sort((function(e,t){
                return e-t
            })),n=s.join("|");
            if(this.lastSlotKey!==n||!s.every((function(e){
                var t;
                return null==(t=i.guides.get(e))?void 0:t.active
            }))){
                this.lastSlotKey=n;
                for(var r,a=new Set(s),u=t(this.guides.entries()); !(r=u()).done;
                ){
                    var d=r.value,l=d[0],p=d[1];
                    a.has(l)||(this.stopPulse(p),p.active=!1)
                }this.deps.ensureGuideSpriteFrame();
                for(var h,c=t(s); !(h=c()).done;
                ){
                    var v=h.value;
                    this.showForSlot(o,v)
                }this.deps.bringDraggingHandUnitToTop()
            }
        }
    }
    hide() {
        var e;
        this.lastSlotKey=null;
        for(var i,o=t(this.guides.values()); !(i=o()).done;
        ){
            var s=i.value;
            this.stopPulse(s),s.active=!1
        }null!=(e=this.primaryGuide)&&e.isValid&&(this.stopPulse(this.primaryGuide),this.primaryGuide.active=!1)
    }
    refreshSprites() {
        for(var e,i=t(this.guides.values()); !(e=i()).done;
        ){
            var s=e.value.getComponent(o);
            s&&(s.spriteFrame=this.deps.getGuideSpriteFrame())
        }
    }
    showForSlot(e,t) {
        var i,d=this.deps.getSlot(t),l=null==d?void 0:d.getComponent(s);
        if(d&&l){
            var p=this.guides.get(t);
            null!=(i=p)&&i.isValid||(p=new n("HandDropGuide_"+t),e.addChild(p),p.addComponent(s),p.addComponent(o),p.addComponent(r),this.guides.set(t,p),this.primaryGuide||(this.primaryGuide=p)),this.stopPulse(p),p.active=!0,p.setPosition(new a(d.position.x,d.position.y,0)),p.setSiblingIndex(Math.max(0,this.deps.getNodeChildCount(e)-2)),p.getComponent(s).setContentSize(.56*(l.contentSize.width+14),.56*(l.contentSize.height+14));
            var h=p.getComponent(o);
            h.spriteFrame=this.deps.getGuideSpriteFrame(),h.sizeMode=o.SizeMode.CUSTOM;
            var c=p.getComponent(r);
            u.stopAllByTarget(c),c.opacity=255
        }
    }
    stopPulse(e) {
        u.stopAllByTarget(e);
        var t=e.getComponent(r);
        t&&(u.stopAllByTarget(t),t.opacity=255)
    }
}

const e = BattleHandDropGuideView;

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBossStatusBubbleView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Tween, Vec3, Node, UIOpacity, Sprite, Label, Color, tween } from 'cc';

const t = createForOfIteratorHelperLoose;
const i = cclegacy;
const n = Tween;
const a = Vec3;
const s = Node;
const r = UIOpacity;
const o = Sprite;
const l = Label;
const u = Color;
const d = tween;

var b = 82;

export const BOSS_STATUS_BUBBLE_HEIGHT = 82;

export const BOSS_STATUS_BUBBLE_HP_TEXT_GAP = 8;

export class BattleBossStatusBubbleView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.deps=e
    }
    show(e) {
        var t=this,i=this.deps.getUnitNode(e.unitUid);
        if(i&&i.isValid){
            var s=this.deps.getBubbleSpriteFrame(e.variant);
            if(s){
                var r=this.deps.getChild(i,"BossStatusBubble_"+e.variant);
                r&&(n.stopAllByTarget(r),r.destroy());
                var o=this.createBubble(e,s),l=this.deps.getRuntimeUnit(e.unitUid);
                o.setPosition(this.getBubblePosition(e,i,l)),o.setScale(new a(.72,.72,1)),i.addChild(o),this.deps.setNodeLayerRecursive(o,i.layer),this.playBubbleTimeline(o,e.durationSeconds)
            }else this.deps.ensureBubbleSpriteFrame(e.variant,(function(){
                return t.show(e)
            }))
        }
    }
    createBubble(e,t) {
        var i=new s("BossStatusBubble_"+e.variant);
        this.deps.ensureTransform(i,156,b),i.addComponent(r).opacity=255;
        var n=i.addComponent(o);
        n.spriteFrame=t,n.sizeMode=o.SizeMode.CUSTOM;
        var d=new s("Label");
        this.deps.ensureTransform(d,126,42),d.setPosition(new a(0,9,0));
        var c=d.addComponent(l);
        return c.string=e.text,c.fontSize=e.text.length>4?24:30,c.lineHeight=e.text.length>4?29:34,c.horizontalAlign=l.HorizontalAlign.CENTER,c.verticalAlign=l.VerticalAlign.CENTER,c.color=u.WHITE,c.enableWrapText=!1,c.overflow=l.Overflow.SHRINK,c.enableOutline=!0,c.outlineColor=new u(38,24,35,255),c.outlineWidth=2,i.addChild(d),i
    }
    getBubblePosition(e,t,i) {
        var n=this.getTargetCellsBounds(e.targetCells);
        return n?new a(n.centerX-t.position.x,n.maxY-t.position.y+32,0):new a(0,this.deps.getBubbleY(i),0)
    }
    getTargetCellsBounds(e) {
        if(!e||e.length<=1)return null;
        for(var i,n=this.deps.getCellSize(),a=Math.max(1,n.width)/2,s=Math.max(1,n.height)/2,r=Number.POSITIVE_INFINITY,o=Number.NEGATIVE_INFINITY,l=Number.NEGATIVE_INFINITY,u=t(e); !(i=u()).done;
        ){
            var d=i.value,b=this.deps.getCellPosition(d);
            r=Math.min(r,b.x-a),o=Math.max(o,b.x+a),l=Math.max(l,b.y+s)
        }return Number.isFinite(r)&&Number.isFinite(o)&&Number.isFinite(l)?{
            centerX:(r+o)/2,maxY:l
        }:null
    }
    playBubbleTimeline(e,t) {
        var i=e.getComponent(r),n=Math.max(.1,t),s=Math.max(0,n-.24);
        d(e).to(.1,{
            scale:new a(1.14,1.14,1)
        },{
            easing:"backOut"
        }).to(.08,{
            scale:new a(.96,.96,1)
        },{
            easing:"quadInOut"
        }).to(.06,{
            scale:a.ONE
        },{
            easing:"quadOut"
        }).delay(s).to(.18,{
            scale:new a(.72,.72,1)
        },{
            easing:"backIn"
        }).start(),i&&d(i).delay(.24+s).to(.18,{
            opacity:0
        }).call((function(){
            e.isValid&&e.destroy()
        })).start()
    }
}

const e = BattleBossStatusBubbleView;

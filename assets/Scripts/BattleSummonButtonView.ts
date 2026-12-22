// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleSummonButtonView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, UITransform, Sprite, Node, Vec3, tween, UIOpacity, Color, Button, Tween } from 'cc';
import { getNodeChildren } from './NodeChildren';

const t = createForOfIteratorHelperLoose;
const i = cclegacy;
const s = UITransform;
const n = Sprite;
const o = Node;
const l = Vec3;
const a = tween;
const r = UIOpacity;
const d = Color;
const u = Button;
const h = Tween;
const g = getNodeChildren;

var p = "SummonButtonProgressGray";
var m = "SummonButtonProgressFill";

export class BattleSummonButtonView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.grayNode=null,this.fillNode=null,this.wasReady=!1,this.isReadyPulsePlaying=!1,this.fillProgressTween=null,this.deps=e
    }
    setup() {
        var e,t,i=this.deps.getRoot();
        if(i){
            var a=i.getComponent(s);
            if(a)if(this.deps.assets.summonButtonGraySpriteFrame&&this.deps.assets.summonButtonFillSpriteFrame){
                var r=this.getButtonSize(a),d=i.getComponent(n);
                d&&(d.enabled=!1),this.grayNode=i.getChildByName(p),this.grayNode||(this.grayNode=new o(p),i.addChild(this.grayNode)),this.grayNode.setPosition(l.ZERO),this.grayNode.setSiblingIndex(0),this.deps.ensureTransform(this.grayNode,r.width,r.height);
                var u=null!=(e=this.grayNode.getComponent(n))?e:this.grayNode.addComponent(n);
                u.spriteFrame=this.deps.assets.summonButtonGraySpriteFrame,u.sizeMode=n.SizeMode.CUSTOM,this.fillNode=i.getChildByName(m),this.fillNode||(this.fillNode=new o(m),i.addChild(this.fillNode)),this.fillNode.setPosition(l.ZERO),this.fillNode.setSiblingIndex(1),this.deps.ensureTransform(this.fillNode,r.width,r.height);
                var h=null!=(t=this.fillNode.getComponent(n))?t:this.fillNode.addComponent(n);
                h.spriteFrame=this.deps.assets.summonButtonFillSpriteFrame,h.sizeMode=n.SizeMode.CUSTOM,h.type=n.Type.FILLED,h.fillType=n.FillType.HORIZONTAL,h.fillStart=0,h.fillRange=0,this.bringContentToFront(),this.deps.onReady()
            }else this.ensureSpriteFrames()
        }
    }
    refresh(e,t) {
        var i,s,o,l,h=this,g=null==(i=this.fillNode)?void 0:i.getComponent(n),p=Math.max(0,Math.min(1,e));
        if(g){
            this.fillProgressTween&&this.fillProgressTween.stop();
            var m={
                value:g.fillRange
            };
            this.fillProgressTween=a(m).to(.22,{
                value:p
            },{
                easing:"cubicOut",onUpdate:function(){
                    g.fillRange=Math.max(0,Math.min(1,m.value))
                }
            }).call((function(){
                h.fillProgressTween=null
            })).start()
        }if(null!=(s=this.grayNode)&&s.isValid&&(this.grayNode.active=!t),null!=(o=this.fillNode)&&o.isValid){
            this.fillNode.active=!0;
            var f=this.fillNode.getComponent(r);
            f&&(f.opacity=255),g&&(g.color=new d(255,255,255,t?255:128))
        }var c=null==(l=this.deps.getRoot())?void 0:l.getComponent(u);
        c&&(c.interactable=t);
        var y=t&&!this.wasReady;
        this.wasReady=t,y?this.startReadyPulseOnce():t||this.stopReadyPulse()
    }
    setDisabled() {
        var e,t=null==(e=this.deps.getRoot())?void 0:e.getComponent(u);
        t&&(t.interactable=!1),this.wasReady=!1,this.stopReadyPulse()
    }
    stopReadyPulse() {
        var e=this.deps.getRoot();
        this.isReadyPulsePlaying=!1,null!=e&&e.isValid&&(h.stopAllByTarget(e),e.setScale(l.ONE))
    }
    startReadyPulseOnce() {
        var e=this,t=this.deps.getRoot();
        null!=t&&t.isValid&&!this.isReadyPulsePlaying&&(this.isReadyPulsePlaying=!0,h.stopAllByTarget(t),t.setScale(l.ONE),a(t).to(.12,{
            scale:new l(1.08,1.08,1)
        },{
            easing:"backOut"
        }).to(.1,{
            scale:new l(.96,.96,1)
        },{
            easing:"quadInOut"
        }).to(.1,{
            scale:new l(1.03,1.03,1)
        },{
            easing:"quadOut"
        }).to(.08,{
            scale:l.ONE
        },{
            easing:"quadOut"
        }).call((function(){
            e.isReadyPulsePlaying=!1,t.isValid&&t.setScale(l.ONE)
        })).start())
    }
    ensureSpriteFrames() {
        var e=this;
        this.deps.assets.ensureSummonButtonSpriteFrames((function(){
            return e.setup()
        }))
    }
    getButtonSize(e) {
        var t,i,s,n;
        return{
            width:(null==(t=e.contentSize)?void 0:t.width)||(null==(i=this.deps.assets.summonButtonGraySpriteFrame)?void 0:i.originalSize.width)||300,height:(null==(s=e.contentSize)?void 0:s.height)||(null==(n=this.deps.assets.summonButtonGraySpriteFrame)?void 0:n.originalSize.height)||90
        }
    }
    bringContentToFront() {
        var e=this.deps.getRoot();
        if(e)for(var i,s=t(g(e)); !(i=s()).done;
        ){
            var n=i.value;
            n.name!==p&&n.name!==m&&n.setSiblingIndex(this.deps.getNodeChildCount(e)-1)
        }
    }
}

const e = BattleSummonButtonView;

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHandMergeAnimator.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Tween, Vec3, tween, Sprite, UIOpacity, Node } from 'cc';

const t = cclegacy;
const n = Tween;
const i = Vec3;
const a = tween;
const s = Sprite;
const o = UIOpacity;
const r = Node;

var d = "HandMergeArrow";

export class BattleHandMergeAnimator {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.animationTokens=new WeakMap,this.nextAnimationToken=1,this.deps=e
    }
    play(e) {
        e.isValid&&(this.playUnitPop(e),this.playMergeEffect(e))
    }
    playUnitPop(e) {
        n.stopAllByTarget(e),e.setScale(i.ONE),a(e).to(.08,{
            scale:new i(1.42,1.42,1)
        },{
            easing:"quadOut"
        }).to(.1,{
            scale:new i(.82,1.24,1)
        },{
            easing:"quadInOut"
        }).to(.09,{
            scale:new i(1.08,1.08,1)
        },{
            easing:"backOut"
        }).to(.08,{
            scale:i.ONE
        },{
            easing:"quadOut"
        }).start()
    }
    playMergeEffect(e) {
        var t=this,n=this.deps.getHandRoot();
        if(null!=n&&n.isValid)if(0!==this.deps.assets.handMergeArrowFrames.length){
            var a=this.deps.acquireNode(d,(function(){
                return t.createArrowNode()
            }));
            a.name="HandMergeEffect",this.deps.ensureTransform(a,86,86);
            var r=a.getComponent(s),c=a.getComponent(o);
            r&&c?(a.setPosition(e.position),r.sizeMode=s.SizeMode.CUSTOM,a.setScale(i.ONE),c.opacity=255,n.addChild(a),a.setSiblingIndex(this.deps.getNodeChildCount(n)-1),this.playMergeEffectFrame(a,r,c,0,this.activateAnimationToken(a))):this.deps.releaseNode(d,a)
        }else this.deps.assets.ensureHandMergeArrowFrames((function(){
            e.isValid&&t.playMergeEffect(e)
        }))
    }
    playMergeEffectFrame(e,t,n,i,s) {
        var o=this;
        e.isValid&&this.isAnimationTokenActive(e,s)&&(i>=this.deps.assets.handMergeArrowFrames.length?this.releaseEffectNode(e):(t.spriteFrame=this.deps.assets.handMergeArrowFrames[i],0===i&&(n.opacity=0),i!==this.deps.assets.handMergeArrowFrames.length-1?(n.opacity=255,this.deps.scheduleOnce((function(){
            return o.playMergeEffectFrame(e,t,n,i+1,s)
        }),.045)):a(n).to(.06,{
            opacity:0
        },{
            easing:"quadOut"
        }).call((function(){
            e.isValid&&o.releaseEffectNode(e)
        })).start()))
    }
    createArrowNode() {
        var e=new r("HandMergeArrow");
        return e.addComponent(s).sizeMode=s.SizeMode.CUSTOM,e.addComponent(o),e
    }
    activateAnimationToken(e) {
        var t=this.nextAnimationToken;
        return this.nextAnimationToken+=1,this.animationTokens.set(e,t),t
    }
    isAnimationTokenActive(e,t) {
        return this.animationTokens.get(e)===t
    }
    releaseEffectNode(e) {
        this.animationTokens.delete(e),this.deps.releaseNode(d,e)
    }
}

const e = BattleHandMergeAnimator;

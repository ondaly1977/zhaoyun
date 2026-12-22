// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleSummonAnimator.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, UITransform, Vec3, Sprite, tween, Node } from 'cc';
import { AudioManager } from './AudioManager';

const t = cclegacy;
const n = UITransform;
const s = Vec3;
const i = Sprite;
const o = tween;
const a = Node;
const r = AudioManager;

var d = .02;
var m = "SummonLots";
var l = "SummonSmoke";

export class BattleSummonAnimator {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.revealedSfxSerialSlots=new Set,this.smokeAnimationTokens=new WeakMap,this.nextSmokeAnimationToken=1,this.deps=e
    }
    animateLotsThenRevealUnit(e,t,a,r) {
        var l=this;
        this.deps.isAlive()&&(this.clearOldRevealSfxMarks(r),this.deps.preloadHandUnitSpriteFrame(e),this.deps.scheduleOnce((function(){
            l.deps.isAlive()&&l.deps.isCurrentSummonSerial(r)&&l.revealHandUnitInSlot(e,t,r)
        }),a+.31+.04+.35),this.deps.assets.ensureSummonLotsSpriteFrame((function(){
            l.deps.isAlive()&&l.deps.scheduleOnce((function(){
                if(l.deps.isAlive()){
                    var a=l.deps.getEffectRoot(),S=l.deps.getSummonSourceIcon(e),u=l.deps.getHandUnitSlot(t),p=null==a?void 0:a.getComponent(n);
                    if(a&&u&&p&&l.deps.isCurrentSummonSerial(r)){
                        var c=p.convertToNodeSpaceAR(u.worldPosition),h=S?p.convertToNodeSpaceAR(S.worldPosition):new s(c.x,c.y+220,0),v=new s(h.x,h.y+0,0),f=new s(c.x,c.y+4,0),k=l.deps.acquireNode(m,(function(){
                            return l.createLotsNode()
                        }));
                        k.name="SummonLots_"+t;
                        var A=k.getComponent(i);
                        A&&(A.spriteFrame=l.deps.assets.summonLotsSpriteFrame,A.sizeMode=i.SizeMode.CUSTOM);
                        var g=180+.18*Math.abs(f.x-v.x)+70*Math.random(),M=new s((v.x+f.x)/2+44*(Math.random()-.5),Math.max(v.y,f.y)+g,0),x=(Math.random()<.5?-1:1)*(540+360*Math.random()),C={
                            t:0
                        };
                        k.setPosition(v),k.eulerAngles=new s(0,0,76*Math.random()-38),k.setScale(new s(d,d,1)),a.addChild(k),k.setSiblingIndex(l.deps.getNodeChildCount(a)-1),o(C).to(.31,{
                            t:1
                        },{
                            easing:"linear",onUpdate:function(){
                                l.updateLotsFlight(k,v,M,f,C.t,x)
                            }
                        }).call((function(){
                            l.deps.isAlive()&&k.isValid&&(l.deps.isCurrentSummonSerial(r)?(k.setPosition(f),k.eulerAngles=new s(0,0,x),l.playSmokeAt(f),l.deps.scheduleOnce((function(){
                                l.deps.isAlive()&&l.revealHandUnitInSlot(e,t,r)
                            }),.04),l.deps.releaseNode(m,k)):l.deps.releaseNode(m,k))
                        })).start()
                    }
                }
            }),a)
        })))
    }
    createLotsNode() {
        var e=new a("SummonLots");
        this.deps.ensureTransform(e,20,105);
        var t=e.addComponent(i);
        return t.spriteFrame=this.deps.assets.summonLotsSpriteFrame,t.sizeMode=i.SizeMode.CUSTOM,e
    }
    updateLotsFlight(e,t,n,i,o,a) {
        if(e.isValid){
            var r=Math.max(0,Math.min(1,o)),m=1-r,l=m*m*t.x+2*m*r*n.x+r*r*i.x,S=m*m*t.y+2*m*r*n.y+r*r*i.y,u=d+.98*r;
            e.setPosition(new s(l,S,0)),e.setScale(new s(u,u,1)),e.eulerAngles=new s(0,0,a*r)
        }
    }
    playSmokeAt(e) {
        var t=this;
        this.deps.isAlive()&&this.deps.assets.ensureSummonSmokeFrames((function(){
            if(t.deps.isAlive()){
                var n=t.deps.getEffectRoot();
                if(n&&0!==t.deps.assets.summonSmokeFrames.length){
                    var o=t.deps.acquireNode(l,(function(){
                        return t.createSmokeNode()
                    }));
                    o.name="SummonSmoke",o.setPosition(e);
                    var a=o.getChildByName("SmokeSprite"),r=null==a?void 0:a.getComponent(i);
                    a&&r?(a.setPosition(s.ZERO),r.spriteFrame=null,r.sizeMode=i.SizeMode.CUSTOM,o.setScale(new s(1,1,1)),n.addChild(o),o.setSiblingIndex(t.deps.getNodeChildCount(n)-1),t.playSmokeFrame(o,r,0,t.activateSmokeAnimation(o))):t.deps.releaseNode(l,o)
                }
            }
        }))
    }
    playSmokeFrame(e,t,n,s) {
        var i=this;
        this.deps.isAlive()&&e.isValid&&this.isSmokeAnimationActive(e,s)&&(n>=this.deps.assets.summonSmokeFrames.length?this.releaseSmokeNode(e):(t.spriteFrame=this.deps.assets.summonSmokeFrames[n],this.deps.scheduleOnce((function(){
            return i.playSmokeFrame(e,t,n+1,s)
        }),.015)))
    }
    createSmokeNode() {
        var e=new a("SummonSmoke");
        this.deps.ensureTransform(e,96,96);
        var t=new a("SmokeSprite");
        return this.deps.ensureTransform(t,96,96),t.addComponent(i).sizeMode=i.SizeMode.CUSTOM,e.addChild(t),e
    }
    activateSmokeAnimation(e) {
        var t=this.nextSmokeAnimationToken;
        return this.nextSmokeAnimationToken+=1,this.smokeAnimationTokens.set(e,t),t
    }
    isSmokeAnimationActive(e,t) {
        return this.smokeAnimationTokens.get(e)===t
    }
    releaseSmokeNode(e) {
        this.smokeAnimationTokens.delete(e),this.deps.releaseNode(l,e)
    }
    revealHandUnitInSlot(e,t,n) {
        if(this.deps.isAlive()){
            var s=n+":"+t;
            this.revealedSfxSerialSlots.has(s)||(this.revealedSfxSerialSlots.add(s),r.playEvent("battle.hand.gain")),this.deps.revealHandUnitInSlot(e,t,n)
        }
    }
    clearOldRevealSfxMarks(e) {
        for(var t=0,n=Array.from(this.revealedSfxSerialSlots); t<n.length;
        t++){
            var s=n[t];
            s.startsWith(e+":")||this.revealedSfxSerialSlots.delete(s)
        }
    }
}

const e = BattleSummonAnimator;

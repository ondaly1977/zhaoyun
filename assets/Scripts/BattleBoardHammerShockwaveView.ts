// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardHammerShockwaveView.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Tween, Vec3, Sprite, UITransform, UIOpacity, tween, Node } from 'cc';

const t = cclegacy;
const o = Tween;
const a = Vec3;
const i = Sprite;
const n = UITransform;
const s = UIOpacity;
const r = tween;
const d = Node;

var l = "HeroHammerShockwave";

export class BattleBoardHammerShockwaveView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.boardShakeRoot=null,this.boardShakeBasePosition=null,this.deps=e
    }
    play(e) {
        var t,o,a=this,i=this.deps.getUnitsLayer(),n=this.deps.getLayout();
        if(null!=i&&i.isValid&&n){
            for(var s=Math.max(n.cellWidth,n.cellHeight)*Math.max(.2,e.radius),r=null!=(t=e.visualX)?t:e.x,d=null!=(o=e.visualY)?o:e.y,l=function(e){
                a.deps.scheduleOnce((function(){
                    a.playRing(i,r,d,s,e)
                }),.065*e)
            },u=0; u<3;
            u+=1)l(u);
            this.playBoardShake()
        }
    }
    playRing(e,t,d,u,c) {
        var h,p,m,S=this;
        if(e.isValid){
            var v=this.deps.assets.heroHammerShockwaveSpriteFrame;
            if(v){
                var f=this.deps.acquireNode(l,(function(){
                    return S.createRingNode()
                }));
                o.stopAllByTarget(f),f.name="HeroHammerShockwave_"+c,f.setPosition(new a(t,d,0)),f.setRotationFromEuler(0,0,19*c);
                var g=null!=(h=f.getComponent(i))?h:f.addComponent(i);
                g.spriteFrame=v,g.sizeMode=i.SizeMode.CUSTOM;
                var w=null!=(p=f.getComponent(n))?p:f.addComponent(n),k=u*(3.44+.44*c);
                w.setContentSize(k,k),f.setScale(new a(.22+.04*c,.22+.04*c,1));
                var y=null!=(m=f.getComponent(s))?m:f.addComponent(s);
                y.opacity=235-42*c,e.addChild(f),f.setSiblingIndex(this.deps.getNodeChildCount(e)-1),r(f).to(.34,{
                    scale:new a(1+.18*c,1+.18*c,1),eulerAngles:new a(0,0,19*c+20)
                },{
                    easing:"quadOut"
                }).start(),r(y).to(.34,{
                    opacity:0
                },{
                    easing:"quadOut"
                }).call((function(){
                    g.spriteFrame=null,S.deps.releaseNode(l,f)
                })).start()
            }else this.deps.assets.ensureHeroHammerShockwaveSpriteFrame((function(){
                S.playRing(e,t,d,u,c)
            }))
        }
    }
    createRingNode() {
        var e=new d("HeroHammerShockwave");
        return e.addComponent(n).setContentSize(1,1),e.addComponent(i).sizeMode=i.SizeMode.CUSTOM,e.addComponent(s),e
    }
    playBoardShake() {
        var e=this.deps.getBoardRoot();
        if(null!=e&&e.isValid){
            var t=this.getBoardShakeBasePosition(e);
            o.stopAllByTarget(e),e.setPosition(t),r(e).to(.025,{
                position:new a(t.x+3,t.y-1,t.z)
            }).to(.035,{
                position:new a(t.x-3,t.y+2,t.z)
            }).to(.035,{
                position:new a(t.x+1,t.y-3,t.z)
            }).to(.045,{
                position:t.clone()
            },{
                easing:"quadOut"
            }).call((function(){
                e.isValid&&e.setPosition(t)
            })).start()
        }
    }
    getBoardShakeBasePosition(e) {
        return this.boardShakeRoot===e&&this.boardShakeBasePosition||(this.boardShakeRoot=e,this.boardShakeBasePosition=e.position.clone()),this.boardShakeBasePosition.clone()
    }
}

const e = BattleBoardHammerShockwaveView;

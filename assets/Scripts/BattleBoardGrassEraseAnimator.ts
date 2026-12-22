// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardGrassEraseAnimator.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Node, Vec3, SpriteFrame, Rect, Size, Sprite, tween, UIOpacity } from 'cc';

const t = cclegacy;
const a = Node;
const r = Vec3;
const i = SpriteFrame;
const n = Rect;
const s = Size;
const o = Sprite;
const l = tween;
const d = UIOpacity;

export class BattleBoardGrassEraseAnimator {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.deps=e
    }
    play(e,t,a) {
        this.createStripes(e,t),this.playStripe(e,0,a)
    }
    createStripes(e,t) {
        var i=this.deps.getLayout();
        if(i)for(var n=i.cellHeight/5,s=i.cellHeight/2,o=0; o<5;
        o++){
            var l=new a("GrassEraseStripe_"+o);
            this.deps.ensureTransform(l,i.cellWidth,n),l.setPosition(new r(0,s-n*(o+.5),0));
            var d=this.createStripeSpriteFrame(t,o),p=this.deps.createTileSpriteNode("StripeGrassTile",d);
            this.deps.ensureTransform(p,i.cellWidth,n),l.addChild(p),e.addChild(l)
        }
    }
    createStripeSpriteFrame(e,t) {
        var a=e.rect,r=a.height/5,o=new i;
        return o.texture=e.texture,o.rect=new n(a.x,a.y+r*t,a.width,r),o.originalSize=new s(a.width,r),o.packable=!1,o
    }
    playStripe(e,t,a) {
        var r,i=this;
        if(e.isValid){
            if(t>=5)return e.destroy(),void(null==a||a());
            var n=e.getChildByName("GrassEraseStripe_"+t),s=null==n||null==(r=n.getChildByName("StripeGrassTile"))?void 0:r.getComponent(o);
            if(n&&s){
                var d=t%2==0;
                s.type=o.Type.FILLED,s.fillType=o.FillType.HORIZONTAL,s.fillStart=d?0:1,s.fillRange=d?1:-1,this.spawnLeafDebris(e,t,d);
                var p={
                    t:0
                };
                l(p).to(.12,{
                    t:1
                },{
                    easing:"quadInOut",onUpdate:function(){
                        d?(s.fillStart=p.t,s.fillRange=1-p.t):(s.fillStart=1-p.t,s.fillRange=-1+p.t)
                    }
                }).call((function(){
                    n.destroy(),i.playStripe(e,t+1,a)
                })).start()
            }else this.playStripe(e,t+1,a)
        }else null==a||a()
    }
    spawnLeafDebris(e,t,i) {
        var n=this,s=this.deps.getLayout();
        if(this.deps.assets.leafDebrisSpriteFrame&&s&&e.isValid)for(var p=s.cellHeight/5,c=i?1:-1,u=c*(-s.cellWidth/2+8),f=s.cellHeight/2-p*(t+.5),g=function(){
            var i=new a("GrassLeafDebris_"+t+"_"+h),s=n.randomRange(12,24); n.deps.ensureTransform(i,s,s),i.setPosition(new r(u+c*n.randomRange(-4,12),f+n.randomRange(.34*-p,.34*p),0)),i.setRotationFromEuler(0,0,n.randomRange(-140,140)),i.setScale(new r(n.randomRange(.82,1.24)*(Math.random()>.5?1:-1),n.randomRange(.72,1.18),1));
            var g=i.addComponent(o);
            g.spriteFrame=n.deps.assets.leafDebrisSpriteFrame,g.sizeMode=o.SizeMode.CUSTOM;
            var m=i.addComponent(d);
            m.opacity=230,e.addChild(i),i.setSiblingIndex(n.deps.getNodeChildCount(e)-1);
            var S=new r(i.position.x+c*n.randomRange(24,58),i.position.y+n.randomRange(-18,28),0),y=n.randomRange(.34,.56);
            l(i).delay(n.randomRange(0,.04)).to(y,{
                position:S,eulerAngles:new r(0,0,i.eulerAngles.z+c*n.randomRange(70,210))
            },{
                easing:"quadOut"
            }).call((function(){
                i.isValid&&i.destroy()
            })).start(),l(m).delay(.45*y).to(.55*y,{
                opacity:0
            },{
                easing:"quadIn"
            }).start()
        },h=0;
        h<3;
        h++)g();
        else this.deps.assets.ensureLeafDebrisSpriteFrame((function(){

        }))
    }
    randomRange(e,t) {
        return e+Math.random()*(t-e)
    }
}

const e = BattleBoardGrassEraseAnimator;

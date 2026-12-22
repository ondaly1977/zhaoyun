// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleCellChangePulseView.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Node, Vec3, Sprite, UIOpacity, tween } from 'cc';
import { BattleGridRules } from './BattleGridRules';

const t = cclegacy;
const s = Node;
const i = Vec3;
const a = Sprite;
const n = UIOpacity;
const l = tween;
const r = BattleGridRules;

var u = "CellChangePulse";

export class BattleCellChangePulseView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.lastPulseAt=new Map,this.deps=e
    }
    clear() {
        this.lastPulseAt.clear()
    }
    play(e) {
        var t,o,c,d=this,p=this.deps.getLayout();
        if(p){
            var h=this.deps.getSpriteFrame();
            if(h){
                var g=r.key(e),f=Date.now();
                if(!(f-(null!=(t=this.lastPulseAt.get(g))?t:0)<120)){
                    this.lastPulseAt.set(g,f);
                    var C=this.deps.getLayer();
                    if(C){
                        var y=this.deps.acquireNode(u,(function(){
                            return new s(u)
                        }));
                        y.name="CellChangePulse_"+e.x+"_"+e.y,this.deps.ensureTransform(y,p.cellWidth,p.cellHeight),y.setPosition(this.deps.getCellPosition(e)),y.setScale(new i(.18,.18,1));
                        var v=null!=(o=y.getComponent(a))?o:y.addComponent(a);
                        v.spriteFrame=h,v.sizeMode=a.SizeMode.CUSTOM;
                        var P=null!=(c=y.getComponent(n))?c:y.addComponent(n);
                        P.opacity=0,C.addChild(y),this.deps.setNodeLayerRecursive(y,C.layer),l(y).to(.12,{
                            scale:new i(1.02,1.02,1)
                        },{
                            easing:"quadOut"
                        }).to(.18,{
                            scale:new i(1.08,1.08,1)
                        },{
                            easing:"sineOut"
                        }).start(),l(P).to(.12,{
                            opacity:205
                        },{
                            easing:"quadOut"
                        }).to(.18,{
                            opacity:0
                        },{
                            easing:"sineIn"
                        }).call((function(){
                            y.isValid&&d.deps.releaseNode(u,y)
                        })).start()
                    }
                }
            }else this.deps.ensureSpriteFrame((function(){
                return d.play(e)
            }))
        }
    }
}

const e = BattleCellChangePulseView;

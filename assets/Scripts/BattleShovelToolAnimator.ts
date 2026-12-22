// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleShovelToolAnimator.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Tween, tween, Vec3, UITransform } from 'cc';
import { AudioManager } from './AudioManager';
import { BattleHandNodeFactory } from './BattleHandNodeFactory';
import { BASIC_HAND_UNITS } from './BattleHandTypes';
import { HAND_UNIT_SPRITE_NODE } from './BattleHandController';
import { SHOVEL_TOOL_CARD_ID } from './ShovelToolCard';

const t = cclegacy;
const o = Tween;
const n = tween;
const a = Vec3;
const i = UITransform;
const s = AudioManager;
const r = BattleHandNodeFactory;
const l = BASIC_HAND_UNITS;
const u = HAND_UNIT_SPRITE_NODE;
const d = SHOVEL_TOOL_CARD_ID;

export class BattleShovelToolAnimator {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.deps=e
    }
    playDraggingShovelClearGrass(e,t,i,r) {
        void 0===r&&(r=function(){

        });
        var l=e.node,d=l.getChildByName(u);
        if(l.isValid&&d){
            this.prepareShovePivot(d),o.stopAllByTarget(d),d.setRotationFromEuler(0,0,0),this.deps.bringHandNodeToEffectRoot(l);
            for(var c=this.deps.playGrassHorizontalErase(t,i),p=n(d),f=0; f<3;
            f++)p=p.call((function(){
                return s.playEvent("battle.tool.shovel.dig")
            })).to(.09,{
                eulerAngles:new a(0,0,32)
            },{
                easing:"quadOut"
            }).to(.08,{
                eulerAngles:new a(0,0,-24)
            },{
                easing:"quadIn"
            }).to(.04,{
                eulerAngles:new a(0,0,-8)
            },{
                easing:"quadOut"
            });
            p.to(.08,{
                eulerAngles:a.ZERO
            },{
                easing:"quadOut"
            }).call((function(){
                c||i(),l.isValid&&l.destroy(),r()
            })).start()
        }else{
            this.deps.playGrassHorizontalErase(t,(function(){
                i(),r()
            }))||(i(),r())
        }
    }
    playAutoShovelClearGrass(e) {
        var t=this,i=l.find((function(e){
            return e.id===d
        })),c=this.deps.getEffectRoot(),p=this.deps.getBoardCellWorldPosition(e);
        i&&c&&p?this.deps.assets.loadHandUnitSpriteFrame(i,(function(l){
            if(t.deps.isAlive()&&c.isValid){
                var d=r.createIconNode(i,l,-1,null,null,(function(){

                })),f=t.getEffectRootLocalPositionFromWorld(c,p);
                d.setPosition(f),c.addChild(d),t.deps.setNodeLayerRecursive(d,c.layer),d.setSiblingIndex(t.deps.getNodeChildCount(c)-1);
                var g=d.getChildByName(u);
                if(!g)return d.destroy(),void(t.deps.playGrassHorizontalErase(e,(function(){

                }))||t.deps.clearGrassAtCell(e));
                t.prepareShovePivot(g),o.stopAllByTarget(g),g.setRotationFromEuler(0,0,0);
                for(var h=t.deps.playGrassHorizontalErase(e,(function(){

                })),v=n(g),y=0; y<3;
                y+=1)v=v.call((function(){
                    return s.playEvent("battle.tool.shovel.dig")
                })).to(.09,{
                    eulerAngles:new a(0,0,32)
                },{
                    easing:"quadOut"
                }).to(.08,{
                    eulerAngles:new a(0,0,-24)
                },{
                    easing:"quadIn"
                }).to(.04,{
                    eulerAngles:new a(0,0,-8)
                },{
                    easing:"quadOut"
                });
                v.to(.08,{
                    eulerAngles:a.ZERO
                },{
                    easing:"quadOut"
                }).call((function(){
                    h||t.deps.clearGrassAtCell(e),d.isValid&&d.destroy()
                })).start()
            }
        })):this.deps.playGrassHorizontalErase(e,(function(){

        }))||this.deps.clearGrassAtCell(e)
    }
    getEffectRootLocalPositionFromWorld(e,t) {
        var o,n=e.getComponent(i);
        return null!=(o=null==n?void 0:n.convertToNodeSpaceAR(t))?o:t
    }
    prepareShovePivot(e) {
        var t=e.getComponent(i);
        if(t){
            var o=t.contentSize,n=t.anchorPoint,s=(1-n.x)*o.width,r=(1-n.y)*o.height;
            t.setAnchorPoint(1,1),e.setPosition(new a(e.position.x+s,e.position.y+r,e.position.z))
        }
    }
}

const e = BattleShovelToolAnimator;

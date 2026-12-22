// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleEnemyExitView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Node, Vec3, Tween, tween, Sprite } from 'cc';
import { getNodeChildren } from './NodeChildren';

const t = createForOfIteratorHelperLoose;
const n = cclegacy;
const i = Node;
const r = Vec3;
const a = Tween;
const o = tween;
const s = Sprite;
const l = getNodeChildren;

var u = "EnemyExitLayer";
var d = "EnemyExitVisual";

export const ENEMY_EXIT_LAYER_NODE = "EnemyExitLayer";

export class BattleEnemyExitView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.deps=e
    }
    renderLayer(e,n,a,o) {
        var s=this.deps.getEnemyExitSpriteFrame();
        if(!s)return this.deps.ensureEnemyExitSpriteFrame(),!1;
        this.removeExistingExitLayers(e);
        var l=new i(u);
        this.deps.ensureTransform(l,n.computedBoardWidth,o),l.setPosition(new r(0,0,0));
        for(var d,c=t(a.enemySpawnCells); !(d=c()).done;
        ){
            var v=d.value;
            l.addChild(this.createExitNode(n,v,s))
        }return e.addChild(l),!0
    }
    playSpawnPulse(e,t) {
        var n,i,s=null==(n=this.getActiveExitLayer(e))?void 0:n.getChildByName(this.getExitNodeName(t));
        if(null!=s&&s.isValid){
            var l=null!=(i=s.getChildByName(d))?i:s;
            a.stopAllByTarget(l),l.setScale(new r(.92,.92,1)),o(l).to(.1092,{
                scale:new r(1.16,1.16,1)
            },{
                easing:"backOut"
            }).to(.0728,{
                scale:new r(.96,1.04,1)
            },{
                easing:"quadInOut"
            }).to(.078,{
                scale:r.ONE
            },{
                easing:"quadOut"
            }).start()
        }
    }
    playAngerShake(e,t) {
        var n,i,s=null==(n=this.getActiveExitLayer(e))?void 0:n.getChildByName(this.getExitNodeName(t));
        if(null!=s&&s.isValid){
            var l=null!=(i=s.getChildByName(d))?i:s,u=l.position.clone();
            a.stopAllByTarget(l);
            for(var c=o(l),v=0; v<16;
            v+=1){
                var y=v%2==0?-10:10;
                c=c.to(.028,{
                    position:new r(u.x+y,u.y,u.z)
                },{
                    easing:"quadInOut"
                })
            }c.to(.04,{
                position:u
            },{
                easing:"quadOut"
            }).call((function(){
                l.isValid&&l.setPosition(u)
            })).start()
        }
    }
    createExitNode(e,t,n) {
        var a=new i(this.getExitNodeName(t));
        this.deps.ensureTransform(a,86,100).setAnchorPoint(.5,0);
        var o=this.deps.getCellPosition(t),l=o.y-e.cellHeight/2;
        a.setPosition(new r(o.x,l,0));
        var u=new i(d);
        this.deps.ensureTransform(u,86,100).setAnchorPoint(.5,0),u.setPosition(new r(0,0,0));
        var c=u.addComponent(s);
        return c.spriteFrame=n,c.sizeMode=s.SizeMode.CUSTOM,a.addChild(u),a
    }
    getActiveExitLayer(e) {
        if(null==e||!e.isValid)return null;
        var t,n=l(e).filter((function(e){
            return e.name===u
        }));
        if(n.length<=1)return null!=(t=n[0])?t:null;
        for(var i=n[n.length-1],r=0; r<n.length-1;
        r+=1)this.removeLayer(n[r]);
        return i
    }
    removeExistingExitLayers(e) {
        for(var n,i=t(l(e)); !(n=i()).done;
        ){
            var r=n.value;
            "EnemySpawnpointLayer"!==r.name&&r.name!==u||this.removeLayer(r)
        }
    }
    removeLayer(e) {
        a.stopAllByTarget(e);
        for(var n,i=t(l(e)); !(n=i()).done;
        ){
            var r=n.value;
            a.stopAllByTarget(r)
        }e.removeFromParent(),e.destroy()
    }
    getExitNodeName(e) {
        return"EnemyExit_"+e.x+"_"+e.y
    }
}

const e = BattleEnemyExitView;

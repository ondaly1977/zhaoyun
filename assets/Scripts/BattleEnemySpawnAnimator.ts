// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleEnemySpawnAnimator.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Tween, tween, Vec3, UIOpacity } from 'cc';
import { ENEMY_SHADOW_NODE } from './BattleEnemyUnitView';

const e = cclegacy;
const n = Tween;
const i = tween;
const a = Vec3;
const s = UIOpacity;
const o = ENEMY_SHADOW_NODE;

var r = .385;
var l = 1.25;

export class BattleEnemySpawnAnimator {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        this.routeJumpShadows=new WeakSet,this.opacityByNode=new WeakMap,this.shadowByNode=new WeakMap,this.deps=t
    }
    playSpawnFadeIn(t,e) {
        var s,o=this.deps.isBossUnit(t),u="emerge"===(null==e?void 0:e.monsterSpawnStyle),p=this.getOpacity(t);
        n.stopAllByTarget(p),n.stopAllByTarget(t),p.opacity=0,i(p).to(u?l:r,{
            opacity:255
        },{
            easing:"quadOut"
        }).start();
        var h=this.deps.getChild(this.deps.getChild(t,"EnemyRockRoot"),"EnemyVisual");
        if(h){
            var d=this.deps.getChild(t,"EnemyRockRoot"),m=null!=(s=null==d?void 0:d.position.y)?s:0;
            if(d&&(this.deps.stopEnemyRocking(d),n.stopAllByTarget(d),d.setRotationFromEuler(0,0,0)),n.stopAllByTarget(h),u)this.playEmergingSpawn(t,h,d,m);
            else{
                d&&d.setPosition(new a(0,m+-30,0));
                var c=o?.072:.12;
                o?this.playBossSpawn(h,d,m,c):this.playNormalSpawn(t,h,d,m,c)
            }
        }
    }
    syncJumpOpacity(t,e) {
        var n,i;
        if("monster"===e.side&&"emerge"!==e.monsterSpawnStyle){
            var a=this.getOpacity(t),s=(null!=(n=e.spawnJumpTimer)?n:0)>0||(null!=(i=e.jumpMoveTimer)?i:0)>0?130:255;
            a.opacity!==s&&(a.opacity=s)
        }
    }
    syncJumpShadow(t,e) {
        if("monster"===e.side){
            var i=this.getShadow(t);
            if(i){
                var a=this.getRouteJumpProgress(e);
                if(a<=0||a>=1)this.routeJumpShadows.delete(i)&&(this.deps.shouldUseBreathingShadow(e)?this.deps.startEnemyShadowBreathing(i):i.setScale(1,1,1));
                else{
                    this.routeJumpShadows.has(i)||(this.deps.stopEnemyShadowBreathing(i),n.stopAllByTarget(i),this.routeJumpShadows.add(i));
                    var s=1-.65*Math.sin(Math.PI*a);
                    i.setScale(s,s,1)
                }
            }
        }
    }
    resetUnitNode(t) {
        if(null!=t&&t.isValid){
            var e=this.getShadow(t);
            null!=e&&e.isValid&&(this.routeJumpShadows.delete(e),this.deps.stopEnemyShadowBreathing(e),n.stopAllByTarget(e),e.setScale(a.ONE))
        }
    }
    getRouteJumpVisualOffsetY(t) {
        var e=this.getRouteJumpProgress(t),n=this.deps.getCellHeight();
        return e<=0||e>=1||n<=0?0:Math.sin(Math.PI*e)*n*1.35
    }
    playBossSpawn(t,e,n,s) {
        var o=Math.min(s,.18),r=t.position.x,l=t.position.z,u=t.position.y;
        t.setScale(new a(1.15*o,.9*o,1)),t.setPosition(new a(r,u+42,l)),i(t).to(.3157,{
            scale:new a(1.06,.94,1),position:new a(r,u-4,l)
        },{
            easing:"quadIn"
        }).to(.1617,{
            scale:new a(1.02,.98,1),position:new a(r,u-1,l)
        },{
            easing:"quadOut"
        }).to(.13090000000000002,{
            scale:a.ONE,position:new a(r,u,l)
        },{
            easing:"sineOut"
        }).start(),e&&i(e).to(.3157,{
            position:new a(0,n-3,0)
        },{
            easing:"quadIn"
        }).to(.2926,{
            position:new a(0,n,0)
        },{
            easing:"quadOut"
        }).start()
    }
    playEmergingSpawn(t,e,n,s) {
        var o=this;
        e.setScale(a.ONE),t.setScale(new a(.72,.72,1)),i(t).to(l,{
            scale:a.ONE
        },{
            easing:"sineOut"
        }).start(),n&&(n.setPosition(new a(0,s,0)),i(n).to(.8999999999999999,{
            position:new a(0,s+4,0)
        },{
            easing:"sineOut"
        }).to(.35000000000000003,{
            position:new a(0,s,0)
        },{
            easing:"sineInOut"
        }).call((function(){
            return o.deps.startEnemyRocking(n)
        })).start())
    }
    playNormalSpawn(t,e,n,s,o) {
        var r=this;
        e.setScale(a.ONE),t.setScale(new a(o,o,1)),i(t).to(.2464,{
            scale:new a(1.16,1.16,1)
        },{
            easing:"backOut"
        }).to(.07700000000000001,{
            scale:new a(.94,.94,1)
        },{
            easing:"quadInOut"
        }).to(.0616,{
            scale:a.ONE
        },{
            easing:"quadOut"
        }).start(),n&&i(n).to(.2464,{
            position:new a(0,s+10,0)
        },{
            easing:"backOut"
        }).to(.07700000000000001,{
            position:new a(0,s-2,0)
        },{
            easing:"quadInOut"
        }).to(.0616,{
            position:new a(0,s,0)
        },{
            easing:"quadOut"
        }).call((function(){
            return r.deps.startEnemyRocking(n)
        })).start()
    }
    getRouteJumpProgress(t) {
        var e;
        if((null!=(e=t.jumpMoveTimer)?e:0)<=0||!t.jumpMoveFromCell||!t.jumpMoveTargetCell)return 0;
        var n=t.jumpMoveTargetCell.x-t.jumpMoveFromCell.x,i=t.jumpMoveTargetCell.y-t.jumpMoveFromCell.y,a=Math.hypot(n,i);
        if(a<=0)return 0;
        var s=Math.hypot(t.position.x-t.jumpMoveFromCell.x,t.position.y-t.jumpMoveFromCell.y);
        return Math.max(0,Math.min(1,s/a))
    }
    getOpacity(t) {
        var e,n=this.opacityByNode.get(t);
        if(null!=n&&n.isValid&&n.node===t)return n;
        var i=null!=(e=t.getComponent(s))?e:t.addComponent(s);
        return this.opacityByNode.set(t,i),i
    }
    getShadow(t) {
        var e=this.shadowByNode.get(t);
        if(null!=e&&e.isValid&&e.parent===t)return e;
        var n=t.getChildByName(o);
        return null!=n&&n.isValid?(this.shadowByNode.set(t,n),n):null
    }
}

const t = BattleEnemySpawnAnimator;

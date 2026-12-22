// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleEnemyAbsorbAnimator.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, UITransform, UIOpacity, Tween, tween, Vec3 } from 'cc';

const e = cclegacy;
const i = UITransform;
const s = UIOpacity;
const n = Tween;
const o = tween;
const a = Vec3;

export class BattleEnemyAbsorbAnimator {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        this.activeAbsorbs=new Map,this.nextAbsorbToken=1,this.deps=t
    }
    play(t,e,a) {
        var r,c=this;
        this.cancel(t.uid),this.deps.cancelUnitAttackByUid(t.uid),this.deps.stopUnitEffects(t.uid);
        var d=this.deps.getUnitNode(t.uid);
        if(null!=d&&d.isValid&&d.parent){
            var l=null!=a&&a.isValid?a:d.parent,p=d.worldPosition.clone();
            d.setParent(l,!0),this.deps.setNodeLayerRecursive(d,l.layer),d.setSiblingIndex(this.deps.getNodeChildCount(l)-1);
            var u=l.getComponent(i),b=u?u.convertToNodeSpaceAR(p):d.position.clone(),A=u?u.convertToNodeSpaceAR(e):e,h=null!=(r=d.getComponent(s))?r:d.addComponent(s);
            n.stopAllByTarget(d),n.stopAllByTarget(h),d.setPosition(b);
            var v={
                t:0
            },y=this.nextAbsorbToken++;
            this.activeAbsorbs.set(t.uid,{
                node:d,opacity:h,state:v,token:y
            }),o(v).to(.52,{
                t:1
            },{
                easing:"quadIn",onUpdate:function(){
                    c.isAbsorbActive(t.uid,d,y)&&c.updateSPath(d,b,A,v.t)
                }
            }).call((function(){
                c.isAbsorbActive(t.uid,d,y)&&(c.activeAbsorbs.delete(t.uid),c.deps.playEnemyDeathSmokeAtWorld(e,a),c.deps.removeUnit(t.uid))
            })).start(),o(h).to(.52,{
                opacity:0
            },{
                easing:"quadIn"
            }).start()
        }else this.deps.removeUnit(t.uid)
    }
    cancel(t) {
        this.cancelActiveAbsorb(t,!1)
    }
    clear() {
        for(var t=0,e=Array.from(this.activeAbsorbs.keys()); t<e.length;
        t++){
            var i=e[t];
            this.cancelActiveAbsorb(i,!0)
        }
    }
    cancelActiveAbsorb(t,e) {
        var i=this.activeAbsorbs.get(t);
        this.activeAbsorbs.delete(t),i&&(n.stopAllByTarget(i.state),i.node.isValid&&n.stopAllByTarget(i.node),i.opacity.isValid&&n.stopAllByTarget(i.opacity),e&&i.node.isValid&&i.node.destroy())
    }
    updateSPath(t,e,i,s) {
        var n=Math.max(0,Math.min(1,s)),o=i.x-e.x,r=i.y-e.y,c=Math.hypot(o,r),d=c>0?-r/c:0,l=c>0?o/c:1,p=Math.min(120,Math.max(48,.18*c)),u=Math.sin(n*Math.PI*2)*p*(1-.2*n),b=e.x+o*n+d*u,A=e.y+r*n+l*u,h=1-.92*n;
        t.setPosition(new a(b,A,e.z)),t.setScale(new a(h,h,1))
    }
    isAbsorbActive(t,e,i) {
        var s=this.activeAbsorbs.get(t);
        return!!s&&s.node===e&&s.token===i&&e.isValid
    }
}

const t = BattleEnemyAbsorbAnimator;

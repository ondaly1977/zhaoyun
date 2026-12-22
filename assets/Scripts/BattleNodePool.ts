// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleNodePool.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Vec3, UIOpacity, Tween, Sprite } from 'cc';
import { getNodeChildren } from './NodeChildren';

const t = createForOfIteratorHelperLoose;
const o = cclegacy;
const i = Vec3;
const n = UIOpacity;
const s = Tween;
const r = Sprite;
const a = getNodeChildren;

export class BattleNodePool {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.pools=new Map,this.activeNodes=new Set,this.activeKeyByNode=new Map,this.activeCountByKey=new Map,this.createdCount=0,this.reusedCount=0,this.releasedCount=0
    }
    acquire(e,t) {
        var o,r=this.normalizeKey(e),a=this.pools.get(r),l=null!=(o=null==a?void 0:a.pop())?o:null,u=null!=l?l:t();
        if(l?this.reusedCount+=1:this.createdCount+=1,this.activeNodes.has(u)){
            var c=this.activeKeyByNode.get(u);
            c&&c!==r&&(this.decrementActiveCount(c),this.incrementActiveCount(r))
        }else this.incrementActiveCount(r);
        this.activeNodes.add(u),this.activeKeyByNode.set(u,r),u.active=!0,u.setScale(i.ONE),u.setRotationFromEuler(0,0,0);
        var v=u.getComponent(n);
        return v&&(v.opacity=255,s.stopAllByTarget(v)),this.stopTweensRecursive(u),u
    }
    release(e,t) {
        var o,n;
        if(null!=t&&t.isValid){
            var s=this.activeNodes.delete(t);
            if(s||t.parent){
                var r=null!=(o=this.activeKeyByNode.get(t))?o:this.normalizeKey(e);
                s&&this.decrementActiveCount(r),this.activeKeyByNode.delete(t),this.stopTweensRecursive(t),t.removeFromParent(),t.active=!1,t.setPosition(i.ZERO),t.setScale(i.ONE),t.setRotationFromEuler(0,0,0),null!=(null==(n=this.pools.get(r))?void 0:n.push(t))||this.pools.set(r,[t]),this.releasedCount+=1
            }
        }
    }
    clear() {
        for(var e,o=t(this.activeNodes); !(e=o()).done;
        ){
            var i=e.value;
            i.isValid&&(this.stopTweensRecursive(i),i.destroy())
        }this.activeNodes.clear(),this.activeKeyByNode.clear(),this.activeCountByKey.clear();
        for(var n,s=t(this.pools.values()); !(n=s()).done;
        )for(var r,a=n.value,l=t(a); !(r=l()).done;
        ){
            var u=r.value;
            u.isValid&&(this.stopTweensRecursive(u),u.destroy())
        }this.pools.clear(),this.createdCount=0,this.reusedCount=0,this.releasedCount=0
    }
    getActiveCount(e) {
        var t;
        return null!=(t=this.activeCountByKey.get(this.normalizeKey(e)))?t:0
    }
    getStats() {
        for(var e,o=this,i=new Set,n=t(this.activeCountByKey.keys()); !(e=n()).done;
        ){
            var s=e.value;
            i.add(s)
        }for(var r,a=t(this.pools.keys()); !(r=a()).done;
        ){
            var l=r.value;
            i.add(l)
        }var u=Array.from(i).map((function(e){
            var t,i,n;
            return{
                key:o.normalizeKey(e),active:null!=(t=o.activeCountByKey.get(e))?t:0,pooled:null!=(i=null==(n=o.pools.get(e))?void 0:n.length)?i:0
            }
        })).sort((function(e,t){
            return String(e.key).localeCompare(String(t.key))
        }));
        return{
            activeTotal:this.activeNodes.size,pooledTotal:Array.from(this.pools.values()).reduce((function(e,t){
                return e+t.length
            }),0),created:this.createdCount,reused:this.reusedCount,released:this.releasedCount,keys:u
        }
    }
    incrementActiveCount(e) {
        var t,o=this.normalizeKey(e);
        this.activeCountByKey.set(o,(null!=(t=this.activeCountByKey.get(o))?t:0)+1)
    }
    decrementActiveCount(e) {
        var t,o=this.normalizeKey(e),i=(null!=(t=this.activeCountByKey.get(o))?t:0)-1;
        i<=0?this.activeCountByKey.delete(o):this.activeCountByKey.set(o,i)
    }
    normalizeKey(e) {
        return""+e
    }
    stopTweensRecursive(e) {
        s.stopAllByTarget(e);
        var o=e.getComponent(n);
        o&&s.stopAllByTarget(o);
        var i=e.getComponent(r);
        i&&s.stopAllByTarget(i);
        for(var l,u=t(a(e)); !(l=u()).done;
        ){
            var c=l.value;
            this.stopTweensRecursive(c)
        }
    }
}

const e = BattleNodePool;

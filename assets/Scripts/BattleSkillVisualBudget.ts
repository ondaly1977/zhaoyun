// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleSkillVisualBudget.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const e = cclegacy;

var i = ["projectile","persistentStatus","fallingWeapon","impact","trail","generic"];
var a = {total:64,byCategory:{projectile:18,persistentStatus:18,fallingWeapon:20,impact:12,trail:12,generic:32}};

export class BattleSkillVisualBudget {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        void 0===t&&(t=a),this.activeTotal=0,this.deniedTotal=0,this.generation=0,this.activeByCategory=new Map,this.deniedByCategory=new Map,this.limits=t
    }
    reserveRequired(t) {
        return this.reserve(t)
    }
    tryReserve(t,e) {
        var i;
        void 0===e&&(e={

        });
        var a=(null!=(i=this.activeByCategory.get(t))?i:0)>=this.limits.byCategory[t];
        return this.activeTotal>=this.limits.total||a&&!e.allowCategoryOverflow?(this.recordDenied(t),null):this.reserve(t)
    }
    reset() {
        this.generation+=1,this.activeTotal=0,this.deniedTotal=0,this.activeByCategory.clear(),this.deniedByCategory.clear()
    }
    getSnapshot() {
        return{
            activeTotal:this.activeTotal,deniedTotal:this.deniedTotal,activeByCategory:this.createCategoryRecord(this.activeByCategory),deniedByCategory:this.createCategoryRecord(this.deniedByCategory)
        }
    }
    release(t) {
        var e,i=Math.max(0,(null!=(e=this.activeByCategory.get(t))?e:0)-1);
        i>0?this.activeByCategory.set(t,i):this.activeByCategory.delete(t),this.activeTotal=Math.max(0,this.activeTotal-1)
    }
    reserve(t) {
        var e,i=this,a=!1,r=this.generation;
        return this.activeTotal+=1,this.activeByCategory.set(t,(null!=(e=this.activeByCategory.get(t))?e:0)+1),{
            release:function(){
                a||(a=!0,r===i.generation&&i.release(t))
            }
        }
    }
    recordDenied(t) {
        var e;
        this.deniedTotal+=1,this.deniedByCategory.set(t,(null!=(e=this.deniedByCategory.get(t))?e:0)+1)
    }
    createCategoryRecord(t) {
        return i.reduce((function(e,i){
            var a;
            return e[i]=null!=(a=t.get(i))?a:0,e
        }),{

        })
    }
}

const t = BattleSkillVisualBudget;

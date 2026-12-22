// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleDeityRuntimeEffects.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';

const t = createForOfIteratorHelperLoose;
const r = extendsHelper;
const s = cclegacy;

export class BattleDeityRuntimeEffects {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.deps=e
    }
    strikeNearestMonsters(e,r,s,a,i) {
        void 0===i&&(i=!1);
        var n=Math.max(0,Math.min(1,a));
        if(!this.canTrigger(s)||n<=0)return[];
        var c=this.deps.selectNearestMonsters(i),o=this.takeTargetSnapshots(c,s);
        if(c.length=0,0===o.length)return[];
        for(var h,l=this.createDamageSource(e),u=this.createStatisticsSource(e,r),p=t(o); !(h=p()).done;
        ){
            var g=h.value,d=this.deps.getUnitByUid(g.uid);
            if(!(!d||d.hp<=0||d.maxHp<=0)){
                var f=Math.max(1,Math.floor(d.maxHp*n));
                this.deps.applyDirectDamage(l,d,f,u)
            }
        }return this.deps.checkResult(),o
    }
    immobilizeNearestMonsters(e,t,r,s) {
        if(!this.canTrigger(r)||s<=0)return[];
        for(var a=this.deps.selectNearestMonsters(!0),i=[],n=this.createDamageSource(e),c=this.createStatisticsSource(e,t),o=0; o<a.length&&i.length<r;
        o+=1){
            var h=a[o];
            !h||h.hp<=0||this.deps.applyStunToMonster(n,h,s,c,"kunxian")&&i.push(this.deps.cloneUnit(h))
        }return a.length=0,i
    }
    executeLowHpMonster(e,t,r,s) {
        if(!this.canTrigger(s)||r<=0)return[];
        for(var a=this.deps.selectNearestMonsters(!0),i=[],n=this.createDamageSource(e),c=this.createStatisticsSource(e,t),o=0; o<a.length&&i.length<s;
        o+=1){
            var h,l=a[o];
            !l||l.hp<=0||l.maxHp<=0||(l.hp/l.maxHp>r||(i.push(this.deps.cloneUnit(l)),this.deps.applyDirectDamage(n,l,l.hp+Math.max(0,null!=(h=l.shieldHp)?h:0),c)))
        }return a.length=0,i.length>0&&this.deps.checkResult(),i
    }
    canTrigger(e) {
        return"playing"===this.deps.getResult()&&e>0
    }
    takeTargetSnapshots(e,t) {
        for(var r=[],s=0; s<e.length&&r.length<t;
        s+=1){
            var a=e[s];
            !a||a.hp<=0||r.push(this.deps.cloneUnit(a))
        }return r
    }
    createDamageSource(e) {
        var t=this.deps.getPlayerCoreCell();
        return{
            uid:0,configId:"deity_"+e,side:"player",type:"deity_"+e,unitClass:"immortal",level:1,hp:1,maxHp:1,attack:1,range:99,attackSpeed:1,moveSpeed:0,cell:r({

            },t),position:r({

            },t),attackTimer:0
        }
    }
    createStatisticsSource(e,t) {
        return{
            key:"immortal:deity_"+e,label:t||e,category:"immortal"
        }
    }
}

const e = BattleDeityRuntimeEffects;

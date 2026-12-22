// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattlePlayerStatBuffController.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';

const e = extendsHelper;
const n = cclegacy;

export class BattlePlayerStatBuffController {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.buffs=[]
    }
    reset() {
        this.buffs.length=0
    }
    add(t) {
        this.buffs.push(e({

        },t,{
            remainingSeconds:Math.max(0,t.durationSeconds)
        }))
    }
    update(t) {
        for(var e=0,n=0; n<this.buffs.length;
        n+=1){
            var u=this.buffs[n];
            u.remainingSeconds-=t,u.remainingSeconds>0&&(this.buffs[e]=u,e+=1)
        }this.buffs.length=e
    }
    getAttackMultiplier(t) {
        for(var e=1,n=0; n<this.buffs.length;
        n+=1){
            var u,i=this.buffs[n];
            this.appliesToUnitType(i,t)&&(e*=null!=(u=i.attackMultiplier)?u:1)
        }return e
    }
    getRangeBonus() {
        for(var t=0,e=0; e<this.buffs.length;
        e+=1){
            var n;
            t+=null!=(n=this.buffs[e].rangeBonus)?n:0
        }return t
    }
    getAttackSpeedMultiplier() {
        for(var t=1,e=0; e<this.buffs.length;
        e+=1){
            var n;
            t*=null!=(n=this.buffs[e].attackSpeedMultiplier)?n:1
        }return t
    }
    appliesToUnitType(t,e) {
        return!t.unitTypes||0===t.unitTypes.length||!!e&&t.unitTypes.includes(e)
    }
}

const t = BattlePlayerStatBuffController;

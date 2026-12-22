// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHandState.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const n = cclegacy;

export class BattleHandState {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        this.units=void 0,this.nodes=void 0,this.slotCount=t,this.units=Array(t).fill(null),this.nodes=Array(t).fill(null)
    }
    reset() {
        this.units.fill(null),this.nodes.fill(null)
    }
    getSlotCount() {
        return this.slotCount
    }
    getUnit(t) {
        var n;
        return null!=(n=this.units[t])?n:null
    }
    setUnit(t,n) {
        this.units[t]=n
    }
    getNode(t) {
        var n;
        return null!=(n=this.nodes[t])?n:null
    }
    setNode(t,n) {
        this.nodes[t]=n
    }
    clearSlot(t) {
        this.units[t]=null,this.nodes[t]=null
    }
    getNodes() {
        return this.nodes
    }
}

const t = BattleHandState;

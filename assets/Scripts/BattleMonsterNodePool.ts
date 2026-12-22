// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleMonsterNodePool.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { BattleNodePool } from './BattleNodePool';

const t = cclegacy;
const o = BattleNodePool;

var n = "MonsterUnitNode";

export class BattleMonsterNodePool {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.pool=new o,this.visualKeyByNode=new Map
    }
    acquire(e,t,o) {
        var i=this.pool.acquire(n,o),s=this.visualKeyByNode.get(i)===e;
        return this.visualKeyByNode.set(i,e),i.name="Unit_"+t,{
            node:i,canReuseVisual:s
        }
    }
    release(e) {
        null!=e&&e.isValid&&this.pool.release(n,e)
    }
    clear() {
        this.pool.clear(),this.visualKeyByNode.clear()
    }
    getStats() {
        return this.pool.getStats()
    }
}

const e = BattleMonsterNodePool;

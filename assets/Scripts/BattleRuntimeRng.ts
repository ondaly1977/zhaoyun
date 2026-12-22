// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleRuntimeRng.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const n = cclegacy;

function e(t,n){void 0===n&&(n=0);var e=Number.isFinite(null!=t?t:NaN)?Math.floor(null!=t?t:1):1,i=Number.isFinite(n)?Math.floor(n):0;return(e^Math.imul(i,2654435761))>>>0||1}
function i(t){return Math.imul(t,1664525)+1013904223>>>0}

export class BattleRuntimeRng {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.state=e(1)
    }
    reset(t,n) {
        void 0===n&&(n=0),this.state=e(t,n)
    }
    next() {
        return this.state=i(this.state),this.state/4294967296
    }
    forkRandomSource() {
        var t=this.state;
        return function(){
            return(t=i(t))/4294967296
        }
    }
    range(t,n) {
        return t+this.next()*Math.max(0,n-t)
    }
    pickIndex(t) {
        return Math.floor(this.next()*Math.max(0,t))
    }
}

const t = BattleRuntimeRng;

export function createBattleSeededRandom(t,n){void 0===n&&(n=0);var r=e(t,n);return function(){return(r=i(r))/4294967296}}

export const normalizeBattleRngSeed = e;

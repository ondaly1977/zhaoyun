// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardRandom.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const e = cclegacy;

export class BattleBoardRandom {
    [key: string]: any;
    static [key: string]: any;
    static createGroundDecorationSeed(t) {
        for(var e,n,r=t.id+":"+t.width+"x"+t.height+":"+(null!=(e=null==(n=t.guaranteedRoute)?void 0:n.length)?e:0)+":"+Date.now(),o=2166136261,a=0; a<r.length;
        a+=1)o^=r.charCodeAt(a),o=Math.imul(o,16777619);
        return o>>>0
    }
    static createSeededRandom(t) {
        var e=Math.max(1,Math.floor(t)>>>0);
        return function(){
            return(e=1664525*e+1013904223>>>0)/4294967296
        }
    }
}

const t = BattleBoardRandom;

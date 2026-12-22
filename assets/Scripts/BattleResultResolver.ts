// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleResultResolver.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const t = cclegacy;

export class BattleResultResolver {
    [key: string]: any;
    static [key: string]: any;
    static resolve(e) {
        return e.playerCoreHp<=0?"lose":e.allWavesCleared?"win":null
    }
}

const e = BattleResultResolver;

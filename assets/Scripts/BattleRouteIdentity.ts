// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleRouteIdentity.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const e = cclegacy;

export function getBattleRouteIdentity(t){if(!t||t.length<2)return null;return t.map((function(t){return t.x+":"+t.y})).join("|")}

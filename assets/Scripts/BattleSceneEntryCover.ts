// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleSceneEntryCover.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, UIOpacity, Tween, tween } from 'cc';

const e = cclegacy;
const n = UIOpacity;
const r = Tween;
const a = tween;

var l = "BattleSceneEntryCover";

function i(t){for(var e=null!=t?t:null;e;){var n=e.getChildByName(l);if(null!=n&&n.isValid)return n;e=e.parent}return null}

export const BATTLE_SCENE_ENTRY_COVER_NODE = "BattleSceneEntryCover";

export function fadeOutBattleSceneEntryCover(t,e,l){var o;void 0===e&&(e=0);void 0===l&&(l=.12);var u=i(t);if(null==u||!u.isValid)return;var c=null!=(o=u.getComponent(n))?o:u.addComponent(n);r.stopAllByTarget(c),a(c).delay(Math.max(0,e)).to(Math.max(.01,l),{opacity:0},{easing:"quadInOut"}).call((function(){u.isValid&&u.destroy()})).start()}

export const findBattleSceneEntryCover = i;

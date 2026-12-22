// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleMonsterControlResistance.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const t = cclegacy;

function e(n,t){var e;return"monster"===n.side&&(null!=(e=n.immuneTags)?e:[]).includes(t)}
function r(n){var t;if("monster"!==n.side)return!1;var e=null!=(t=n.tags)?t:[];return!!n.bossId||"boss"===n.monsterLabel||"monster_boss_001"===n.configId||e.includes("boss")||e.includes("elite")}

export function applyMonsterKnockbackResistance(n,t){var s=Math.max(0,t);if(e(n,"control")||e(n,"knockback"))return 0;return r(n)?.5*s:s}

export function applyMonsterSlowResistance(n,t){if(!Number.isFinite(t))return 1;var s=Math.max(0,t);if(e(n,"slow"))return 1;return r(n)?Math.max(.85,s):s}

export function applyMonsterStunResistance(n,t){var s=Math.max(0,t);if(e(n,"control")||e(n,"stun"))return 0;return r(n)?.5*s:s}

export const hasMonsterControlResistance = r;

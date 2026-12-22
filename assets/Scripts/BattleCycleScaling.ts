// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleCycleScaling.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { EIGHTY_ONE_TRIAL_CHAPTER_ID } from './BattleModeConstants';

const e = cclegacy;
const r = EIGHTY_ONE_TRIAL_CHAPTER_ID;

function n(t){return Math.max(1,Math.floor(Number(t)||1))}
function c(t){var e,r;return Math.max(1,Math.floor(null!=(e=null!=(r=t.trialOrder)?r:t.difficulty)?e:1))}
function l(t){return t.chapterId===r&&n(t.currentCycle)>1}
function u(t){var e=Math.max(1,Math.floor(t));return e<=10?.4:e<=50?.7:1}

export function getBattleCycleGoldRewardMultiplier(t){if(!l(t))return 1;return 1+.1*Math.min(3,n(t.currentCycle)-1)}

export function getBattleCycleHpMultiplier(t,e){void 0===e&&(e=!1);if(!l(t))return 1;var r=Math.min(5,n(t.currentCycle)-1),i=u(c(t));return 1+r*(e?.15:.12)*i}

export function getBattleCycleMoveSpeedMultiplier(t){if(!l(t))return 1;var e=Math.min(5,n(t.currentCycle)-1),r=u(c(t));return 1+.03*e*r}

export const getBattleCycleStageWeight = u;

export function getBattleCycleWeaponDropChanceMultiplier(t){if(!l(t))return 1;return 1+.03*Math.min(10,n(t.currentCycle)-1)}

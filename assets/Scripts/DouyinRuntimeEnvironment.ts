// @ts-nocheck
// 逆向生成自 chunks:///_virtual/DouyinRuntimeEnvironment.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const t = cclegacy;

var e = /(?:open\s*harmony|harmony\s*os|ohos)/i;

function o(n){if(!n)return!1;var t=[n.platform,n.system,n.deviceType,n.devicePlatform].filter((function(n){return"string"==typeof n})).join(" ");return e.test(t)}
function r(n){var t=null!=n?n:globalThis.tt,e=null;try{var r;e=null!=(r=null==t||null==t.getSystemInfoSync?void 0:t.getSystemInfoSync())?r:null}catch(n){e=null}return{isOpenHarmony:o(e),systemInfo:e}}

export const getDouyinRuntimeEnvironment = r;

export function isDouyinOpenHarmonyRuntime(){return r().isOpenHarmony}

export const isOpenHarmonySystemInfo = o;

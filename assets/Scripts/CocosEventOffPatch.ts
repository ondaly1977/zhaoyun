// @ts-nocheck
// 逆向生成自 chunks:///_virtual/CocosEventOffPatch.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Node } from 'cc';

const e = cclegacy;
const r = Node;

var n = "__cdyygSafeEventOffPatched";
var o = "_eventProcessor";

function f(t){var e=t instanceof Error?t.message:String(t);return e.includes(o)&&e.includes("off")}
function c(t){return!(!t||!(o in t))&&null==t._eventProcessor}

export function installCocosEventOffPatch(){var t=function(){var t=r.prototype;for(;t&&!Object.prototype.hasOwnProperty.call(t,"off");)t=Object.getPrototypeOf(t);return t}();if(!t||!0===t[n]||"function"!=typeof t.off)return;var e=t.off;Object.defineProperty(t,n,{configurable:!1,enumerable:!1,value:!0,writable:!1}),t.off=function(){if(c(this))return this;try{for(var t=arguments.length,r=new Array(t),n=0;n<t;n++)r[n]=arguments[n];return e.apply(this,r)}catch(t){if(f(t))return this;throw t}}}

export const isClearedEventProcessorOffError = f;

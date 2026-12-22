// @ts-nocheck
// 逆向生成自 chunks:///_virtual/RuntimeLog.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';

const r = createForOfIteratorHelperLoose;
const e = cclegacy;

var o = {silent:0,error:1,warn:2,info:3,debug:4};
var t = {debug:"debug",info:"info",log:"info",warn:"warn",error:"error"};
var i = ["debug","info","log","warn","error"];
var l = ["mgsdk all right"];

function u(n){var r=n[0];return"string"==typeof r&&l.some((function(n){return r.startsWith(n)}))}
function a(n){return o[f()]>=o[n]}
function f(){var n=globalThis;if(!0===n.CDYYG_ENABLE_VERBOSE_LOGS)return"debug";var r,e=n.CDYYG_LOG_LEVEL;if("string"==typeof e){var t=e.toLowerCase();if(r=t,Object.prototype.hasOwnProperty.call(o,r))return t}return"error"}
function s(n){return a(t[n])}

export const getRuntimeLogLevel = f;

export function installRuntimeLogFilter(){var n=function(){var n=globalThis,r=n.__CDYYG_RUNTIME_LOG_STATE__;if(r)return r;var e={installed:!1,originalConsole:{}};return n.__CDYYG_RUNTIME_LOG_STATE__=e,e}();if(n.installed||"undefined"==typeof console)return;for(var e,o=console,t=function(){var r=e.value,t=o[r];if("function"!=typeof t)return 1;n.originalConsole[r]=t.bind(console),o[r]=function(){for(var e,o,t=arguments.length,i=new Array(t),l=0;l<t;l++)i[l]=arguments[l];(s(r)||u(i))&&(null==(e=(o=n.originalConsole)[r])||e.call.apply(e,[o].concat(i)))}},l=r(i);!(e=l()).done;)t();n.installed=!0}

export const isRuntimeLogLevelEnabled = a;

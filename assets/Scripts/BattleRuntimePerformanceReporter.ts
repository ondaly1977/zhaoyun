// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleRuntimePerformanceReporter.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { DirectPlayActivationService } from './DirectPlayActivationService';

const e = cclegacy;
const r = DirectPlayActivationService;

var n = "http://127.0.0.1:17777/battle-perf";
var i = "BATTLE_PERF_REPORT_URL";
var a = 0;

export function reportBattleRuntimePerformance(t,e){if(r.isBusinessActionBlocked())return;var o=function(){var t=globalThis,e=t.BATTLE_PERF_REPORT;if(!1===e)return null;var r=t[i];if("string"==typeof r&&r.length>0)return r;if(!0===e)return n;return null}();if(!o)return;var c=Date.now();if(c<a)return;var u=globalThis.fetch;if(!u)return void(a=c+5e3);var f=JSON.stringify({type:t,timestampMs:c,payload:e});u(o,{method:"POST",headers:{"content-type":"application/json"},body:f,keepalive:!0}).catch((function(){a=Date.now()+5e3}))}

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/RuntimeTimer.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, director, Scheduler } from 'cc';

const n = cclegacy;
const t = director;
const c = Scheduler;

var u = {};
var r = !1;

export function scheduleRuntimeDelay(e,n){!function(){if(r)return;c.enableForTarget(u),r=!0}();var i=t.getScheduler(),a=!0,o=Math.max(0,n),l=function(){a&&(a=!1,e())};return i.schedule(l,u,0,0,o,!1),{cancel:function(){a&&(a=!1,i.unschedule(l,u))}}}

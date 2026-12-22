// @ts-nocheck
// 逆向生成自 chunks:///_virtual/CocosGetComponentNullTypeGuard.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Node } from 'cc';

const e = cclegacy;
const o = Node;

var t = !1;
var r = 0;

export function installCocosGetComponentNullTypeGuard(){if(t||!0!==globalThis.CC_BYTEDANCE)return;t=!0;var n=o.prototype,e=n.getComponent;n.getComponent=function(n){if(!n){var o;if(r<3)r+=1,console.warn("[Cocos3804Trace] empty component type on "+function(n){for(var e=[],o=n;o;o=o.parent)e.push(o.name||"<unnamed>");return e.reverse().join("/")}(this)+"\n"+(null!=(o=(new Error).stack)?o:""));return null}return e.call(this,n)}}

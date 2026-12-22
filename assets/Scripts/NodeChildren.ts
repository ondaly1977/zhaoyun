// @ts-nocheck
// 逆向生成自 chunks:///_virtual/NodeChildren.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Node } from 'cc';
import { isClearedEventProcessorOffError } from './CocosEventOffPatch';

const e = createForOfIteratorHelperLoose;
const n = cclegacy;
const t = Node;
const o = isClearedEventProcessorOffError;

function u(r,n){if(n.length=0,null==r||!r.isValid)return n;try{var t=r.children;if(!t)return n;if(Array.isArray(t)){for(var o,u=e(t);!(o=u()).done;){var c=o.value;i(c)&&n.push(c)}return n}if(f(t)){for(var l,s=e(t);!(l=s()).done;){var d=l.value;i(d)&&n.push(d)}return n}if(a(t)){for(var h=0;h<t.length;h+=1){var v=t[h];i(v)&&n.push(v)}return n}}catch(r){return n.length=0,n}return n}
function i(r){return r instanceof t&&r.isValid}
function f(r){return"function"==typeof r[Symbol.iterator]}
function a(r){var e=r.length;return"number"==typeof e&&e>=0}

export function getNodeChildCount(r){if(null==r||!r.isValid)return 0;try{var n=r.children;if(!n)return 0;var t=0;if(Array.isArray(n)||f(n)){for(var o,u=e(n);!(o=u()).done;){i(o.value)&&(t+=1)}return t}if(a(n))for(var c=0;c<n.length;c+=1)i(n[c])&&(t+=1);return t}catch(r){return 0}}

export function getNodeChildren(r){return u(r,[])}

export const getNodeChildrenInto = u;

export function safeOff(r,e,n,t,u){if(null==r||!r.isValid||"function"!=typeof r.off)return;try{r.off(e,n,t,u)}catch(r){if(!o(r))throw r}}

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/PlaythroughTitleConfig.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const e = cclegacy;

var n = ["破劫者","镇劫者","斩劫者","斩劫真君","万劫真君","万劫尊者","万劫不灭","九转劫主","九转无极","无量劫尊"];

function r(t){var e=Math.max(1,Math.floor(Number(t)||1));return Math.max(1,Math.min(n.length,e-1))}

export const PLAYTHROUGH_TITLE_NAMES = ["破劫者","镇劫者","斩劫者","斩劫真君","万劫真君","万劫尊者","万劫不灭","九转劫主","九转无极","无量劫尊"];

export const getPlaythroughTitleIndex = r;

export function getPlaythroughTitleName(t){return n[r(t)-1]}

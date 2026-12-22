// @ts-nocheck
// 逆向生成自 chunks:///_virtual/CreatorProgressService.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy, sys } from 'cc';
import { EIGHTY_ONE_TRIAL_MAX_ORDER } from './BattleModeConstants';
import { GameLocalStorage } from './GameLocalStorage';

const e = createForOfIteratorHelperLoose;
const t = extendsHelper;
const n = cclegacy;
const o = sys;
const u = EIGHTY_ONE_TRIAL_MAX_ORDER;
const a = GameLocalStorage;

var i = "cdyyg_creator_progress_v1";
var c = new Set(["cdyygCreatorMode","creatorMode"]);
var l = new Set(["1","true","yes","on"]);
var s = ["/sites/creator","/h5_creator"];
var f = 11;
var d = null;

function v(r){return!0===r||1===r||"string"==typeof r&&l.has(r.trim().toLowerCase())}
function m(r){try{return decodeURIComponent(r)}catch(e){return r}}
function h(r){if(!r)return!1;for(var t,n=r.replace(/^[?#]/,"").split(/[?&#]/),o=e(n);!(t=o()).done;){var u=t.value;if(u){var a=u.split("="),i=a[0],l=a[1],s=m(null!=i?i:"").trim();if(c.has(s)){if(void 0===l||""===l)return!0;if(v(m(l)))return!0}}}return!1}
function C(r){return Math.max(1,Math.min(u,Math.floor(Number(r)||1)))}
function g(r){return Math.max(1,Math.min(f,Math.floor(Number(r)||1)))}
function y(r){var e=r;return{trialOrder:C(null==e?void 0:e.trialOrder),currentCycle:g(null==e?void 0:e.currentCycle)}}
function p(){if(d)return d;try{var r=a.getItem(i);d=y(r?JSON.parse(r):null)}catch(r){d=y(null)}return d}
function M(r){d=y(r);try{a.setItem(i,JSON.stringify(d))}catch(r){console.warn("[CreatorProgressService] Failed to persist creator progress.",r)}return d}

export function isCreatorModeEnabled(){var r,e,t;if(!0!==o.isBrowser&&o.platform!==o.Platform.DESKTOP_BROWSER&&o.platform!==o.Platform.MOBILE_BROWSER)return!1;var n=globalThis;if(v(n.cdyygCreatorMode))return!0;return function(r){if(!r)return!1;var e=r.toLowerCase();return s.some((function(r){return e.includes(r)}))}(null==(r=n.location)?void 0:r.pathname)||h(null==(e=n.location)?void 0:e.search)||h(null==(t=n.location)?void 0:t.hash)}

export const CREATOR_MAX_CYCLE = 11;

export class CreatorProgressService {
    [key: string]: any;
    static [key: string]: any;
    static getSelection() {
        return t({

        },p())
    }
    static setTrialOrder(r) {
        return t({

        },M(t({

        },p(),{
            trialOrder:r
        })))
    }
    static setCurrentCycle(r) {
        return t({

        },M(t({

        },p(),{
            currentCycle:r
        })))
    }
    static setSelection(r) {
        return t({

        },M(r))
    }
    static resetRuntimeCacheForTest() {
        d=null
    }
}

const r = CreatorProgressService;

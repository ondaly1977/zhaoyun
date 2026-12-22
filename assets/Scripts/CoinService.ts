// @ts-nocheck
// 逆向生成自 chunks:///_virtual/CoinService.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { GlobalEventBus } from './EventBus';
import { GameLocalStorage } from './GameLocalStorage';

const r = cclegacy;
const e = GlobalEventBus;
const n = GameLocalStorage;

var o = "cdyyg_coin_v1";
var a = 100;
var i = "coin:changed";

function u(){try{var t=n.getItem(o);if(!t)return a;var r=Number(t);return Number.isFinite(r)?Math.max(0,Math.floor(r)):a}catch(t){return a}}
function c(t){n.setItem(o,""+Math.max(0,Math.floor(t)))}

export const INITIAL_COIN = 100;

export const COIN_CHANGED_EVENT = "coin:changed";

export class CoinService {
    [key: string]: any;
    static [key: string]: any;
    static getCurrent() {
        var t=u();
        return c(t),t
    }
    static setCurrent(t,r) {
        void 0===r&&(r=!0);
        var n=Number(t),o=Number.isFinite(n)?Math.max(0,Math.floor(n)):a;
        return c(o),r&&e.emit(i,o),o
    }
    static add(t) {
        var r=u()+Math.max(0,Math.floor(t));
        return c(r),e.emit(i,r),r
    }
    static spend(t) {
        var r=Math.max(0,Math.floor(t)),n=u();
        if(n<r)return!1;
        var o=n-r;
        return c(o),e.emit(i,o),!0
    }
}

const t = CoinService;

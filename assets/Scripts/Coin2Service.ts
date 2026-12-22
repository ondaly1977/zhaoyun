// @ts-nocheck
// 逆向生成自 chunks:///_virtual/Coin2Service.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { GlobalEventBus } from './EventBus';
import { GameLocalStorage } from './GameLocalStorage';

const r = cclegacy;
const e = GlobalEventBus;
const n = GameLocalStorage;

var a = "cdyyg_coin2_v1";
var o = 0;
var i = "coin2:changed";

function u(){try{var t=n.getItem(a);if(!t)return o;var r=Number(t);return Number.isFinite(r)?Math.max(0,Math.floor(r)):o}catch(t){return o}}
function c(t){n.setItem(a,""+Math.max(0,Math.floor(t)))}

export const INITIAL_COIN2 = 0;

export const COIN2_CHANGED_EVENT = "coin2:changed";

export class Coin2Service {
    [key: string]: any;
    static [key: string]: any;
    static getCurrent() {
        var t=u();
        return c(t),t
    }
    static setCurrent(t,r) {
        void 0===r&&(r=!0);
        var n=Number(t),a=Number.isFinite(n)?Math.max(0,Math.floor(n)):o;
        return c(a),r&&e.emit(i,a),a
    }
    static add(t) {
        var r=u()+Math.max(0,Math.floor(t));
        return c(r),e.emit(i,r),r
    }
    static spend(t) {
        var r=Math.max(0,Math.floor(t)),n=u();
        if(n<r)return!1;
        var a=n-r;
        return c(a),e.emit(i,a),!0
    }
}

const t = Coin2Service;

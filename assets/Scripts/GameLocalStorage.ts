// @ts-nocheck
// 逆向生成自 chunks:///_virtual/GameLocalStorage.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { DirectPlayStorageSandbox } from './DirectPlayStorageSandbox';

const t = cclegacy;
const n = DirectPlayStorageSandbox;

export class GameLocalStorage {
    [key: string]: any;
    static [key: string]: any;
    static getItem(e) {
        return n.getItem(e)
    }
    static setItem(e,t) {
        n.setItem(e,t)
    }
    static removeItem(e) {
        n.removeItem(e)
    }
    static clear() {
        n.clear()
    }
    static key(e) {
        return n.key(e)
    }
    static getLength() {
        return n.getLength()
    }
}

const e = GameLocalStorage;

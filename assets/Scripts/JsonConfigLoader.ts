// @ts-nocheck
// 逆向生成自 chunks:///_virtual/JsonConfigLoader.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { ResourceLoadCache } from './ResourceLoadCache';

const o = cclegacy;
const e = ResourceLoadCache;

export class JsonConfigLoader {
    [key: string]: any;
    static [key: string]: any;
    static load(n) {
        return new Promise((function(o,t){
            e.loadJsonAsset(n,(function(e,c){
                !e&&c?o(c.json):t(null!=e?e:new Error("Config not found: "+n))
            }))
        }))
    }
}

const n = JsonConfigLoader;

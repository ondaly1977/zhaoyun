// @ts-nocheck
// 逆向生成自 chunks:///_virtual/GameSettingsService.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { GameLocalStorage } from './GameLocalStorage';

const n = extendsHelper;
const t = cclegacy;
const r = GameLocalStorage;

var a = "cdyyg_game_settings_v1";
var u = null;

function i(e){return{damageNumbersEnabled:!1!==(null==e?void 0:e.damageNumbersEnabled)}}
function c(){if(u)return u;try{var e=r.getItem(a);return u=i(e?JSON.parse(e):null)}catch(e){return u=i(null)}}

export class GameSettingsService {
    [key: string]: any;
    static [key: string]: any;
    static resetRuntimeCacheForTest() {
        u=i(null)
    }
    static isDamageNumbersEnabled() {
        return c().damageNumbersEnabled
    }
    static setDamageNumbersEnabled(e) {
        var t=c();
        !function(e){
            u=i(e),r.setItem(a,JSON.stringify(u))
        }(n({

        },t,{
            damageNumbersEnabled:e
        }))
    }
}

const e = GameSettingsService;

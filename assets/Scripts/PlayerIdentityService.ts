// @ts-nocheck
// 逆向生成自 chunks:///_virtual/PlayerIdentityService.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { PlayerSaveService } from './PlayerSaveService';

const e = cclegacy;
const n = PlayerSaveService;

var r = "cdyyg_player_identity_v1";
var i = /^[1-9]\d{9}$/;

function u(t,e){var n=Math.floor(Number(t));return!Number.isFinite(n)||n<=0?e:Math.min(n,Date.now())}
function a(t){var e="number"==typeof t?""+Math.floor(t):"string"==typeof t?t.trim():"";return i.test(e)?e:null}
function o(){var t=globalThis.crypto;if("function"==typeof(null==t?void 0:t.getRandomValues)){var e,n=new Uint32Array(1);return t.getRandomValues(n),null!=(e=n[0])?e:0}return Math.floor(4294967296*Math.random())}
function d(){for(var t=""+(1+o()%9),e=1;e<10;e+=1)t+=""+o()%10;return t}

export const PLAYER_IDENTITY_STORAGE_KEY = "cdyyg_player_identity_v1";

export class PlayerIdentityService {
    [key: string]: any;
    static [key: string]: any;
    static init() {
        return this.getIdentity()
    }
    static getUid() {
        return this.getIdentity().uid
    }
    static getIdentity() {
        var t=function(t){
            var e=Date.now();
            if("string"==typeof t||"number"==typeof t){
                var n=a(t);
                return n?{
                    uid:n,createdAt:e,updatedAt:e,schemaVersion:1
                }:null
            }var r=t,i=a(null==r?void 0:r.uid);
            if(!i)return null;
            var o=u(null==r?void 0:r.createdAt,e);
            return{
                uid:i,createdAt:o,updatedAt:Math.max(o,u(null==r?void 0:r.updatedAt,o)),schemaVersion:1
            }
        }(n.readPermanent(r,null));
        if(t)return n.writePermanent(r,t),t;
        var e,i=(void 0===e&&(e=Date.now()),{
            uid:d(),createdAt:e,updatedAt:e,schemaVersion:1
        });
        return n.writePermanent(r,i),i
    }
}

const t = PlayerIdentityService;

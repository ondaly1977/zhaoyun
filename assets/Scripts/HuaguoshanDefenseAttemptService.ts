// @ts-nocheck
// 逆向生成自 chunks:///_virtual/HuaguoshanDefenseAttemptService.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { PlayerSaveService } from './PlayerSaveService';

const e = cclegacy;
const n = PlayerSaveService;

var a = "cdyyg_huaguoshan_defense_attempts_v1";
var r = 108e5;

function u(t,e){var n=Math.floor(Number(t));return!Number.isFinite(n)||n<=0?null:Math.min(n,e)}
function o(t,e){var n,a,r,o=t,s=Math.max(0,Math.min(3,Math.floor(Number(null!=(n=null==o?void 0:o.attempts)?n:3))));return s>=3?function(t){return void 0===t&&(t=Date.now()),{attempts:3,lastRecoveryAt:null,updatedAt:t}}(e):{attempts:s,lastRecoveryAt:s<=0?null!=(a=u(null==o?void 0:o.lastRecoveryAt,e))?a:e:null,updatedAt:null!=(r=u(null==o?void 0:o.updatedAt,e))?r:e}}
function s(t){var e,r=Math.max(0,Math.min(3,Math.floor(t.attempts)));n.writePermanent(a,{attempts:r,lastRecoveryAt:r<=0?null!=(e=t.lastRecoveryAt)?e:Date.now():null,updatedAt:Date.now()})}

export class HuaguoshanDefenseAttemptService {
    [key: string]: any;
    static [key: string]: any;
    static getSnapshot() {
        var t=this.settleRecovery();
        return{
            attempts:t.attempts,maxAttempts:3,canEnter:t.attempts>0,remainingRecoveryMs:this.getCooldownRemainingMs(t)
        }
    }
    static consumeAttempt() {
        var t=this.settleRecovery();
        return t.attempts<=0?(s(t),!1):(t.attempts-=1,t.attempts<=0&&(t.lastRecoveryAt=Date.now()),s(t),!0)
    }
    static refundAttempt() {
        var t=this.settleRecovery();
        t.attempts=Math.min(3,t.attempts+1),t.attempts>0&&(t.lastRecoveryAt=null),s(t)
    }
    static settleRecovery() {
        var t,e=Date.now(),u=o(n.readPermanent(a,null),e);
        if(u.attempts>0)return s(u),u;
        var HuaguoshanDefenseAttemptService=null!=(t=u.lastRecoveryAt)?t:e;
        return Math.max(0,e-HuaguoshanDefenseAttemptService)<r?(s(u),u):(u.attempts=3,u.lastRecoveryAt=null,s(u),u)
    }
    static getCooldownRemainingMs(t) {
        var e;
        if(t.attempts>0)return 0;
        var n=null!=(e=t.lastRecoveryAt)?e:Date.now(),a=Math.max(0,Date.now()-n);
        return Math.max(0,r-Math.min(r,a))
    }
}

const t = HuaguoshanDefenseAttemptService;

HuaguoshanDefenseAttemptService.maxAttempts=3,HuaguoshanDefenseAttemptService.recoverIntervalMs=r

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BlessingWheelService.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { DailyResetService } from './DailyResetService';
import { PlayerSaveService } from './PlayerSaveService';

const r = cclegacy;
const n = DailyResetService;
const t = PlayerSaveService;

var a = "cdyyg_blessing_wheel_v1";

function c(){return{freeDrawUsed:!1,freeShovelCount:0,recentRewardKeys:[]}}
function o(e){var r,n=e,t=Array.isArray(null==n?void 0:n.recentRewardKeys)?n.recentRewardKeys.filter((function(e){return"string"==typeof e&&e.length>0})).slice(0,8):[];return{freeDrawUsed:!(null==n||!n.freeDrawUsed),freeShovelCount:Math.max(0,Math.floor(Number(null!=(r=null==n?void 0:n.freeShovelCount)?r:0))),recentRewardKeys:t}}
function u(){return n.ensureToday(),o(t.readDaily(a,c))}
function i(e){n.ensureToday(),t.writeDaily(a,o(e))}

export class BlessingWheelService {
    [key: string]: any;
    static [key: string]: any;
    static hasDailyFreeDraw() {
        var e=u();
        return i(e),!e.freeDrawUsed
    }
    static consumeDailyFreeDraw() {
        var e=u();
        return e.freeDrawUsed?(i(e),!1):(e.freeDrawUsed=!0,i(e),!0)
    }
    static getFreeShovelCount() {
        var e=u();
        return i(e),e.freeShovelCount
    }
    static addFreeShovels(e) {
        var r=u();
        return r.freeShovelCount+=Math.max(0,Math.floor(e)),i(r),r.freeShovelCount
    }
    static consumeFreeShovel() {
        var e=u();
        return e.freeShovelCount<=0?(i(e),!1):(e.freeShovelCount-=1,i(e),!0)
    }
    static getRecentRewardKeys() {
        var e=u();
        return i(e),[].concat(e.recentRewardKeys)
    }
    static recordRecentReward(e) {
        var r=e.trim();
        if(!r)return this.getRecentRewardKeys();
        var n=u();
        return n.recentRewardKeys=[r].concat(n.recentRewardKeys).slice(0,8),i(n),[].concat(n.recentRewardKeys)
    }
}

const e = BlessingWheelService;

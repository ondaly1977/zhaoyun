// @ts-nocheck
// 逆向生成自 chunks:///_virtual/JingdongDesktopRewardService.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { PlatformSDK } from './PlatformSDK';
import { CoinService } from './CoinService';
import { PlayerSaveService } from './PlayerSaveService';
import { JingdongIaaEventTracker } from './JingdongIaaEventTracker';

const n = cclegacy;
const i = PlatformSDK;
const t = CoinService;
const a = PlayerSaveService;
const r = JingdongIaaEventTracker;

var o = "a7bd";
var s = 100;
var c = "cdyyg_jingdong_desktop_revisit_reward_v1";

export const JINGDONG_DESKTOP_SCENE = "a7bd";

export const JINGDONG_DESKTOP_REWARD_COIN = 100;

export class JingdongDesktopRewardService {
    [key: string]: any;
    static [key: string]: any;
    static isJingdong() {
        return"jingdong"===i.current.name
    }
    static isDesktopRevisitLaunch() {
        return!!this.isJingdong()&&i.getLaunchInfo().scene===o
    }
    static hasClaimedToday() {
        return a.readDaily(c,!1)
    }
    static canClaimToday() {
        return this.isDesktopRevisitLaunch()&&!this.hasClaimedToday()
    }
    static claimDailyRevisitReward() {
        if(!this.isJingdong())return{
            claimed:!1,amount:s,reason:"not_jingdong"
        };
        if(!this.isDesktopRevisitLaunch())return{
            claimed:!1,amount:s,reason:"not_desktop_revisit"
        };
        if(this.hasClaimedToday())return{
            claimed:!1,amount:s,reason:"already_claimed"
        };
        a.writeDaily(c,!0);
        var e=t.add(s);
        return r.reportDesktopRevisitRewardClaimed(),{
            claimed:!0,amount:s,balance:e
        }
    }
}

const e = JingdongDesktopRewardService;

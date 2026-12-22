// @ts-nocheck
// 逆向生成自 chunks:///_virtual/JingdongIaaEventTracker.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const t = cclegacy;

var r = Object.freeze({rewardedVideoStarted:"Dc_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",rewardedVideoCompleted:"Hy_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",desktopAddRewardClaimed:"Sv_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",desktopRevisitRewardClaimed:"Op_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"});

export const JINGDONG_IAA_EVENT_IDS = Object.freeze({rewardedVideoStarted:"Dc_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",rewardedVideoCompleted:"Hy_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",desktopAddRewardClaimed:"Sv_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",desktopRevisitRewardClaimed:"Op_AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"});

export class JingdongIaaEventTracker {
    [key: string]: any;
    static [key: string]: any;
    static reportRewardedVideoStarted() {
        this.report(r.rewardedVideoStarted)
    }
    static reportRewardedVideoCompleted() {
        this.report(r.rewardedVideoCompleted)
    }
    static reportDesktopAddRewardClaimed() {
        this.report(r.desktopAddRewardClaimed)
    }
    static reportDesktopRevisitRewardClaimed() {
        this.report(r.desktopRevisitRewardClaimed)
    }
    static report(e) {
        var t=this.getApi();
        if(null!=t&&t.reportEvent)try{
            t.reportEvent(2,e)
        }catch(t){
            console.warn("[JingdongIaaEventTracker] reportEvent failed",{
                eventId:e,error:t
            })
        }
    }
    static getApi() {
        var e,t;
        return"undefined"!=typeof jd?null!=(e=jd)?e:null:this.isJingdongRuntime()&&"undefined"!=typeof wx&&null!=(t=wx)?t:null
    }
    static isJingdongRuntime() {
        try{
            var e,t=globalThis;
            return!0===t.__JINGDONG_MINIGAME__||!0===(null==(e=t.GameGlobal)?void 0:e.__JINGDONG_MINIGAME__)
        }catch(e){
            return!1
        }
    }
}

const e = JingdongIaaEventTracker;

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/PlayerRecordService.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { PlayerSaveService } from './PlayerSaveService';
import { EIGHTY_ONE_TRIAL_MAX_ORDER } from './BattleModeConstants';

const r = cclegacy;
const t = PlayerSaveService;

var a = "cdyyg_player_records_v1";

function l(){return{highestTrialOrder:1,highestClearedTrialOrder:0,totalTrialClears:0,lastReachedAt:0,lastClearedAt:0}}
function i(e){return Math.max(1,Math.min(EIGHTY_ONE_TRIAL_MAX_ORDER,Math.floor(Number(e)||1)))}
function n(e){var r,t,a,l,n=e;return{highestTrialOrder:i(null==n?void 0:n.highestTrialOrder),highestClearedTrialOrder:Math.max(0,Math.min(EIGHTY_ONE_TRIAL_MAX_ORDER,Math.floor(Number(null!=(r=null==n?void 0:n.highestClearedTrialOrder)?r:0)))),totalTrialClears:Math.max(0,Math.floor(Number(null!=(t=null==n?void 0:n.totalTrialClears)?t:0))),lastReachedAt:Math.max(0,Math.floor(Number(null!=(a=null==n?void 0:n.lastReachedAt)?a:0))),lastClearedAt:Math.max(0,Math.floor(Number(null!=(l=null==n?void 0:n.lastClearedAt)?l:0)))}}

export class PlayerRecordService {
    [key: string]: any;
    static [key: string]: any;
    static getHighestTrialOrder() {
        return this.readState().highestTrialOrder
    }
    static getHighestClearedTrialOrder() {
        return this.readState().highestClearedTrialOrder
    }
    static getTotalTrialClears() {
        return this.readState().totalTrialClears
    }
    static recordTrialReached(e) {
        var r=this.readState(),t=i(e);
        return(t>r.highestTrialOrder||r.lastReachedAt<=0)&&(r.highestTrialOrder=t,r.lastReachedAt=Date.now(),this.writeState(r)),r
    }
    static recordTrialCleared(e) {
        var r=this.readState(),t=i(e),a=Date.now(),l=Math.min(EIGHTY_ONE_TRIAL_MAX_ORDER,t+1);
        return(l>r.highestTrialOrder||r.lastReachedAt<=0)&&(r.highestTrialOrder=l,r.lastReachedAt=a),r.highestClearedTrialOrder=Math.max(r.highestClearedTrialOrder,t),r.totalTrialClears+=1,r.lastClearedAt=a,this.writeState(r),r
    }
    static readState() {
        return n(t.readPermanent(a,l))
    }
    static writeState(e) {
        t.writePermanent(a,n(e))
    }
}

const e = PlayerRecordService;

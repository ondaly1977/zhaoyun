// @ts-nocheck
// 逆向生成自 chunks:///_virtual/DailyRunService.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { DailyResetService } from './DailyResetService';
import { GlobalEventBus } from './EventBus';
import { PlayerRecordService } from './PlayerRecordService';
import { PlayerSaveService } from './PlayerSaveService';
import { EIGHTY_ONE_TRIAL_MAX_ORDER } from './BattleModeConstants';

const r = cclegacy;
const t = DailyResetService;
const a = GlobalEventBus;
const i = PlayerRecordService;
const n = PlayerSaveService;

var h = "cdyyg_daily_run_v1";
var l = "cdyyg_trial_checkpoint_v1";
var c = EIGHTY_ONE_TRIAL_MAX_ORDER;
var u = "daily-run:changed";

function d(){var e=T();return{currentTrialOrder:e.currentTrialOrder,currentCycle:e.currentCycle,highestReachedThisWeek:e.currentTrialOrder,highestCycleReachedThisWeek:e.currentCycle,clearedTrialIds:[],runCount:0,lastBattleStartedAt:0,lastBattleClearedAt:0}}
function s(e,r){return void 0===r&&(r=c),Math.max(1,Math.min(r,Math.floor(Number(e)||1)))}
function o(e){return Math.max(1,Math.floor(Number(e)||1))}
function T(e){var r;void 0===e&&(e=c);var t=n.readPermanent(l,null),a=i.getHighestTrialOrder();return{currentTrialOrder:s(null!=(r=null==t?void 0:t.currentTrialOrder)?r:a,e),currentCycle:o(null==t?void 0:t.currentCycle)}}
function y(e){var r,t,a,i,n,h,l,c,u=e,d=T(),y=s(null!=(r=null==u?void 0:u.currentTrialOrder)?r:d.currentTrialOrder),v=o(null!=(t=null==u?void 0:u.currentCycle)?t:d.currentCycle),g=Array.isArray(null==u?void 0:u.clearedTrialIds)?u.clearedTrialIds.filter((function(e){return"string"==typeof e&&/^trial_\d+$/.test(e)})):[],C=null==u?void 0:u.highestReachedToday,R=Math.max(y,s(null!=(a=null!=(i=null==u?void 0:u.highestReachedThisWeek)?i:C)?a:y));return{currentTrialOrder:y,currentCycle:v,highestReachedThisWeek:R,highestCycleReachedThisWeek:Math.max(v,o(null!=(n=null==u?void 0:u.highestCycleReachedThisWeek)?n:v)),highestReachedToday:R,clearedTrialIds:Array.from(new Set(g)),runCount:Math.max(0,Math.floor(Number(null!=(h=null==u?void 0:u.runCount)?h:0))),lastBattleStartedAt:Math.max(0,Math.floor(Number(null!=(l=null==u?void 0:u.lastBattleStartedAt)?l:0))),lastBattleClearedAt:Math.max(0,Math.floor(Number(null!=(c=null==u?void 0:u.lastBattleClearedAt)?c:0)))}}

export const DAILY_RUN_CHANGED_EVENT = "daily-run:changed";

export class DailyRunService {
    [key: string]: any;
    static [key: string]: any;
    static getCurrentTrialOrder(e) {
        return void 0===e&&(e=c),t.ensureToday(),s(this.readState().currentTrialOrder,e)
    }
    static getCurrentCycle() {
        return t.ensureToday(),o(this.readState().currentCycle)
    }
    static getRunCount() {
        return t.ensureToday(),Math.max(0,Math.floor(this.readState().runCount))
    }
    static getAllClearedTrialIds() {
        return t.ensureToday(),[].concat(this.readState().clearedTrialIds)
    }
    static recordBattleStarted(e) {
        t.ensureToday();
        var r=this.readState(),a=s(e);
        return r.currentTrialOrder=a,r.highestReachedThisWeek=Math.max(r.highestReachedThisWeek,a),r.highestCycleReachedThisWeek=Math.max(r.highestCycleReachedThisWeek,r.currentCycle),r.highestReachedToday=r.highestReachedThisWeek,r.runCount+=1,r.lastBattleStartedAt=Date.now(),this.writeState(r),r
    }
    static recordTrialCleared(e,r,a) {
        void 0===a&&(a=c),t.ensureToday();
        var i=this.readState(),n=s(r,a);
        if(i.clearedTrialIds.includes(e)||i.clearedTrialIds.push(e),n>=a)i.currentCycle+=1,i.currentTrialOrder=1,i.clearedTrialIds=[];
        else{
            var h=Math.min(a,n+1);
            i.currentTrialOrder=Math.max(i.currentTrialOrder,h)
        }return i.highestReachedThisWeek=Math.max(i.highestReachedThisWeek,n,i.currentTrialOrder),i.highestCycleReachedThisWeek=Math.max(i.highestCycleReachedThisWeek,i.currentCycle),i.highestReachedToday=i.highestReachedThisWeek,i.lastBattleClearedAt=Date.now(),this.writeState(i),i
    }
    static recordTrialFailed(e,r) {
        void 0===r&&(r=c),t.ensureToday();
        var a=this.readState(),i=s(e,r);
        return a.currentTrialOrder=i,a.highestReachedThisWeek=Math.max(a.highestReachedThisWeek,i),a.highestCycleReachedThisWeek=Math.max(a.highestCycleReachedThisWeek,a.currentCycle),a.highestReachedToday=a.highestReachedThisWeek,this.writeState(a),a
    }
    static resetTodayProgress() {
        t.ensureToday(),this.writeState(d())
    }
    static setCurrentProgress(e,r,a) {
        void 0===a&&(a=c),t.ensureToday();
        var i=this.readState(),n=s(e,a),h=o(r);
        return i.currentTrialOrder=n,i.currentCycle=h,i.highestReachedThisWeek=Math.max(i.highestReachedThisWeek,n),i.highestCycleReachedThisWeek=Math.max(i.highestCycleReachedThisWeek,h),i.highestReachedToday=i.highestReachedThisWeek,this.writeState(i),i
    }
    static readState() {
        var e,r,t,a=n.readPermanent(h,null);
        return y(null!=(e=(t=r=a)&&"object"==typeof t&&Object.prototype.hasOwnProperty.call(t,"state")?t.state:r)?e:d())
    }
    static writeState(e) {
        var r,t,i,d=y(e);
        n.writePermanent(h,d),r=d.currentTrialOrder,t=d.currentCycle,void 0===i&&(i=c),n.writePermanent(l,{
            currentTrialOrder:s(r,i),currentCycle:o(t),updatedAt:Date.now()
        }),a.emit(u,d)
    }
}

const e = DailyRunService;

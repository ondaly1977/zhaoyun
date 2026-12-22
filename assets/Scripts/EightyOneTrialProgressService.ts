// @ts-nocheck
// 逆向生成自 chunks:///_virtual/EightyOneTrialProgressService.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { DailyRunService } from './DailyRunService';
import { PlayerRecordService } from './PlayerRecordService';
import { EIGHTY_ONE_TRIAL_MAX_ORDER } from './BattleModeConstants';

const e = createForOfIteratorHelperLoose;
const t = extendsHelper;
const a = cclegacy;
const l = DailyRunService;
const n = PlayerRecordService;

export class EightyOneTrialProgressService {
    [key: string]: any;
    static [key: string]: any;
    static getCurrentTrialOrder(r) {
        return void 0===r&&(r=EIGHTY_ONE_TRIAL_MAX_ORDER),l.getCurrentTrialOrder(r)
    }
    static getTrialIdByOrder(r) {
        return"trial_"+String(Math.max(1,Math.floor(r))).padStart(3,"0")
    }
    static getProgress(r) {
        return l.getAllClearedTrialIds().includes(r)?this.createClearedProgress(r):null
    }
    static getAllProgress() {
        for(var r,t={

        },a=e(l.getAllClearedTrialIds()); !(r=a()).done;
        ){
            var n=r.value;
            t[n]=this.createClearedProgress(n)
        }return t
    }
    static isUnlocked(r) {
        return!r.unlockTrialId||l.getAllClearedTrialIds().includes(r.unlockTrialId)
    }
    static recordClear(r,e) {
        return this.recordClearInternal(r.id,r.order,e)
    }
    static recordClearById(r,e) {
        var t=this.getOrderFromTrialId(r);
        return this.recordClearInternal(r,t>0?t:1,e)
    }
    static recordFailureById(r) {
        var e=this.getOrderFromTrialId(r);
        l.recordTrialFailed(e>0?e:1)
    }
    static resetProgress() {
        l.resetTodayProgress()
    }
    static recordClearInternal(r,e,a) {
        var o,i=null!=(o=this.getProgress(r))?o:this.normalizeProgress(void 0,r,this.now()),c=this.now(),s=t({

        },i,{
            cleared:!0,bestStars:Math.max(i.bestStars,Math.max(0,Math.min(3,Math.floor(a)))),clearCount:i.clearCount+1,clearedAt:i.clearedAt>0?i.clearedAt:c
        });
        return l.recordTrialCleared(r,e),n.recordTrialCleared(e),s
    }
    static createClearedProgress(r) {
        var e=this.now();
        return this.normalizeProgress({
            cleared:!0,bestStars:3,clearCount:1,clearedAt:e
        },r,e)
    }
    static normalizeProgress(r,e,t) {
        var a,l,n,o;
        return{
            trialId:e,cleared:!0===(null==r?void 0:r.cleared),bestStars:Math.max(0,Math.min(3,Math.floor(null!=(a=null==r?void 0:r.bestStars)?a:0))),clearCount:Math.max(0,Math.floor(null!=(l=null==r?void 0:r.clearCount)?l:0)),unlockedAt:Math.max(0,Math.floor(null!=(n=null==r?void 0:r.unlockedAt)?n:t)),clearedAt:Math.max(0,Math.floor(null!=(o=null==r?void 0:r.clearedAt)?o:0))
        }
    }
    static now() {
        return Date.now()
    }
    static getOrderFromTrialId(r) {
        var e=/^trial_(\d+)$/.exec(r);
        return e?Math.max(0,Math.floor(Number(e[1]))):0
    }
}

const r = EightyOneTrialProgressService;

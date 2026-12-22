// @ts-nocheck
// 逆向生成自 chunks:///_virtual/HuaguoshanDefenseUnlockService.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, sys } from 'cc';
import { HUAGUOSHAN_DEFENSE_ENTRY_VISIBLE_TRIAL_ORDER, HUAGUOSHAN_DEFENSE_UNLOCK_TRIAL_ORDER, EIGHTY_ONE_TRIAL_MAX_ORDER } from './BattleModeConstants';
import { DailyRunService } from './DailyRunService';
import { PlayerRecordService } from './PlayerRecordService';
import { PlayerSaveService } from './PlayerSaveService';

const n = cclegacy;
const r = sys;
const t = HUAGUOSHAN_DEFENSE_ENTRY_VISIBLE_TRIAL_ORDER;
const o = HUAGUOSHAN_DEFENSE_UNLOCK_TRIAL_ORDER;
const i = EIGHTY_ONE_TRIAL_MAX_ORDER;
const c = DailyRunService;
const a = PlayerRecordService;
const u = PlayerSaveService;

var s = "cdyyg_huaguoshan_unlock_notice_v1";

function l(){return!0===r.isBrowser||r.platform===r.Platform.DESKTOP_BROWSER||r.platform===r.Platform.MOBILE_BROWSER}

export class HuaguoshanDefenseUnlockService {
    [key: string]: any;
    static [key: string]: any;
    static isEntryVisible() {
        return l()||this.isUnlocked()||this.getReachedTrialOrder()>=t
    }
    static isUnlocked() {
        return l()||c.getCurrentCycle()>1||this.getReachedTrialOrder()>=o
    }
    static consumePendingUnlockNotice() {
        return!(l()||!this.isUnlocked())&&(!(e=u.readPermanent(s,null),{
            shown:!0===(null==(n=e)?void 0:n.shown),shownAt:Math.max(0,Math.floor(Number(null==n?void 0:n.shownAt)||0))
        }).shown&&(u.writePermanent(s,{
            shown:!0,shownAt:Date.now()
        }),!0));
        var e,n
    }
    static getReachedTrialOrder() {
        return Math.max(a.getHighestTrialOrder(),c.getCurrentTrialOrder(i))
    }
}

const e = HuaguoshanDefenseUnlockService;

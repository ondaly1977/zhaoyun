// @ts-nocheck
// 逆向生成自 chunks:///_virtual/HuaguoshanDefenseRecordService.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { PlayerSaveService } from './PlayerSaveService';

const t = cclegacy;
const a = PlayerSaveService;

var n = "cdyyg_huaguoshan_defense_record_v1";
var o = "cdyyg_huaguoshan_defense_daily_record_v1";

function r(){return{bestWave:0,bestSeconds:0,totalRuns:0,updatedAt:0}}
function s(e){var t=e;return{bestWave:Math.max(0,Math.floor(Number(null==t?void 0:t.bestWave)||0)),bestSeconds:Math.max(0,Math.floor(Number(null==t?void 0:t.bestSeconds)||0)),totalRuns:Math.max(0,Math.floor(Number(null==t?void 0:t.totalRuns)||0)),updatedAt:Math.max(0,Math.floor(Number(null==t?void 0:t.updatedAt)||0))}}

export class HuaguoshanDefenseRecordService {
    [key: string]: any;
    static [key: string]: any;
    static getRecord() {
        return s(a.readPermanent(n,r))
    }
    static getTodayRecord() {
        return s(a.readDaily(o,r))
    }
    static recordRun(e,t) {
        var r=this.getRecord(),s=this.getTodayRecord(),u=Math.max(0,Math.floor(e)),c=Math.max(0,Math.floor(t)),d=u>r.bestWave,i=c>r.bestSeconds,v=u>s.bestWave,l={
            bestWave:Math.max(r.bestWave,u),bestSeconds:Math.max(r.bestSeconds,c),totalRuns:r.totalRuns+1,updatedAt:Date.now()
        };
        return a.writePermanent(n,l),a.writeDaily(o,{
            bestWave:Math.max(s.bestWave,u),bestSeconds:Math.max(s.bestSeconds,c),totalRuns:s.totalRuns+1,updatedAt:Date.now()
        }),{
            record:l,isNewWaveRecord:d,isNewTimeRecord:i,isNewDailyWaveRecord:v
        }
    }
}

const e = HuaguoshanDefenseRecordService;

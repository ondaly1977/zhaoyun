// @ts-nocheck
// 逆向生成自 chunks:///_virtual/DailyResetService.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { GameLocalStorage } from './GameLocalStorage';
import { PlayerSaveService } from './PlayerSaveService';
import { EIGHTY_ONE_TRIAL_MAX_ORDER } from './BattleModeConstants';

const t = cclegacy;
const r = GameLocalStorage;
const a = PlayerSaveService;

var n = "cdyyg_daily_reset_v1";
var i = ["cdyyg_shop_items_v1","cdyyg_shop_offer_round_v1","cdyyg_blessing_wheel_v1","cdyyg_expired_shop_item_retention_v1","cdyyg_eighty_one_trial_progress_v1","cdyyg_battle_entry_allowed","cdyyg_battle_run_config","cdyyg_battle_speed_ad_unlocked_v1","cdyyg_hero_weapon_action_test","cdyyg_open_shop_after_battle_result","cdyyg_stamina_reward_daily_v1"];

function o(e,t){var r,a;return{lastActiveDay:"string"==typeof(null==e?void 0:e.lastActiveDay)&&e.lastActiveDay?e.lastActiveDay:t,previousActiveDay:"string"==typeof(null==e?void 0:e.previousActiveDay)?e.previousActiveDay:"",resetCount:Math.max(0,Math.floor(Number(null!=(r=null==e?void 0:e.resetCount)?r:0))),lastResetAt:Math.max(0,Math.floor(Number(null!=(a=null==e?void 0:e.lastResetAt)?a:0)))}}

export class DailyResetService {
    [key: string]: any;
    static [key: string]: any;
    static ensureToday() {
        var e=a.todayKey(),t=o(a.readPermanent(n,null),e);
        if(t.lastActiveDay===e)return a.writePermanent(n,t),!1;
        !function(){
            var e=r.getItem("cdyyg_daily_run_v1");
            if(e)try{
                var t=JSON.parse(e),a=t&&"object"==typeof t&&Object.prototype.hasOwnProperty.call(t,"state")?t.state:t,n={
                    currentTrialOrder:Math.max(1,Math.min(EIGHTY_ONE_TRIAL_MAX_ORDER,Math.floor(Number(null==a?void 0:a.currentTrialOrder)||1))),currentCycle:Math.max(1,Math.floor(Number(null==a?void 0:a.currentCycle)||1)),updatedAt:Date.now()
                };
                r.setItem("cdyyg_trial_checkpoint_v1",JSON.stringify(n))
            }catch(e){

            }
        }();
        for(var c=0,y=i; c<y.length;
        c++){
            var l=y[c];
            r.removeItem(l)
        }return a.writePermanent(n,{
            lastActiveDay:e,previousActiveDay:t.lastActiveDay,resetCount:t.resetCount+1,lastResetAt:Date.now()
        }),!0
    }
    static getLastActiveDay() {
        var e=a.todayKey();
        return o(a.readPermanent(n,null),e).lastActiveDay
    }
}

const e = DailyResetService;

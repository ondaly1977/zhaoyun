// @ts-nocheck
// 逆向生成自 chunks:///_virtual/PlayerSaveService.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { GameLocalStorage } from './GameLocalStorage';

const t = createForOfIteratorHelperLoose;
const _ = cclegacy;
const a = GameLocalStorage;

var r = ["cdyyg_audio_settings_v1","cdyyg_avatar_system_v1","cdyyg_battle_entry_allowed","cdyyg_battle_dynamic_assist_v1","cdyyg_battle_call_out_button_clicks_v1","cdyyg_battle_run_config","cdyyg_battle_speed_ad_unlocked_v1","cdyyg_blessing_wheel_v1","cdyyg_coin_v1","cdyyg_coin2_v1","cdyyg_daily_reset_v1","cdyyg_daily_run_v1","cdyyg_douyin_feed_revisit_last_store_at_v1","cdyyg_douyin_feed_revisit_subscribe_retry_at_v1","cdyyg_douyin_th_level_enter_counts_v1","cdyyg_deity_levels_v1","cdyyg_eighty_one_trial_progress_v1","cdyyg_expired_shop_item_retention_v1","cdyyg_first_battle_tutorial_v1","cdyyg_first_battle_tutorial_v2","cdyyg_game_settings_v1","cdyyg_huaguoshan_defense_attempts_v1","cdyyg_huaguoshan_defense_daily_record_v1","cdyyg_huaguoshan_defense_ranking_upload_v1","cdyyg_huaguoshan_defense_record_v1","cdyyg_huaguoshan_unlock_notice_v1","cdyyg_jingdong_desktop_revisit_reward_v1","cdyyg_lobby_announcement_read_20260707_items","cdyyg_lobby_announcement_read_20260731_ui_weapon","cdyyg_lobby_announcement_read_20260801_systems","cdyyg_lobby_announcement_read_20260825_huaguoshan_avatar","cdyyg_money_tree_v1","cdyyg_hero_weapon_action_test","cdyyg_open_shop_after_battle_result","cdyyg_player_identity_v1","cdyyg_player_records_v1","cdyyg_shop_items_v1","cdyyg_shop_offer_round_v1","cdyyg_sidebar_reward_v1","cdyyg_sidebar_visit_v1","cdyyg_stamina_reward_cooldown_v1","cdyyg_stamina_reward_daily_v1","cdyyg_stamina_reward_window_v1","cdyyg_stamina_v2","cdyyg_title_level_v1","cdyyg_trial_checkpoint_v1","cdyyg_weapon_fragments_v1","cdyyg_weapon_hall_equipment_v1","cdyyg_weapon_inventory_v1"];

function y(e){return void 0===e&&(e=new Date),e.getFullYear()+"-"+(""+(e.getMonth()+1)).padStart(2,"0")+"-"+(""+e.getDate()).padStart(2,"0")}
function n(e){void 0===e&&(e=new Date);var t=new Date(e.getFullYear(),e.getMonth(),e.getDate()),_=t.getDay(),a=0===_?-6:1-_;return t.setDate(t.getDate()+a),y(t)}
function o(e){return"function"==typeof e?e():e}

export class PlayerSaveService {
    [key: string]: any;
    static [key: string]: any;
    static todayKey() {
        return y()
    }
    static weekKey() {
        return n()
    }
    static readPermanent(e,t) {
        try{
            var _=a.getItem(e);
            return _?JSON.parse(_):o(t)
        }catch(e){
            return o(t)
        }
    }
    static writePermanent(e,t) {
        a.setItem(e,JSON.stringify(t))
    }
    static readDaily(e,t) {
        try{
            var _=a.getItem(e);
            if(!_)return o(t);
            var r=JSON.parse(_);
            return"string"==typeof(null==(y=r)?void 0:y.day)&&Object.prototype.hasOwnProperty.call(y,"state")&&r.day===this.todayKey()?r.state:o(t)
        }catch(e){
            return o(t)
        }var y
    }
    static writeDaily(e,t) {
        a.setItem(e,JSON.stringify({
            day:this.todayKey(),state:t
        }))
    }
    static readWeekly(e,t) {
        try{
            var _=a.getItem(e);
            if(!_)return o(t);
            var r=JSON.parse(_);
            return"string"==typeof(null==(y=r)?void 0:y.week)&&Object.prototype.hasOwnProperty.call(y,"state")&&r.week===this.weekKey()?r.state:o(t)
        }catch(e){
            return o(t)
        }var y
    }
    static writeWeekly(e,t) {
        a.setItem(e,JSON.stringify({
            week:this.weekKey(),state:t
        }))
    }
    static remove(e) {
        a.removeItem(e)
    }
    static resetLevelProgressForTesting() {
        var e=["cdyyg_daily_run_v1","cdyyg_trial_checkpoint_v1","cdyyg_player_records_v1","cdyyg_eighty_one_trial_progress_v1","cdyyg_battle_entry_allowed","cdyyg_battle_run_config","cdyyg_hero_weapon_action_test"];
        return e.forEach((function(e){
            a.removeItem(e)
        })),e
    }
    static removeAllGameData() {
        for(var e,_=[],y=t(function(){
            for(var e=new Set(r),t=Math.max(0,Math.floor(a.getLength())),_=0; _<t;
            _+=1){
                var y=a.key(_);
                "string"==typeof y&&y.startsWith("cdyyg_")&&e.add(y)
            }return[].concat(e)
        }());
        !(e=y()).done;
        ){
            var n=e.value;
            try{
                a.removeItem(n),_.push(n)
            }catch(e){
                console.warn("[PlayerSaveService] Failed to remove save key: "+n,e)
            }
        }return _
    }
}

const e = PlayerSaveService;

export const createTodayKey = y;

export const createWeekKey = n;

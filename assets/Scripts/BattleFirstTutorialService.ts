// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleFirstTutorialService.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { PlayerSaveService } from './PlayerSaveService';

const t = extendsHelper;
const _ = cclegacy;
const T = PlayerSaveService;

var r = "cdyyg_first_battle_tutorial_v2";
var a = {completed:!1,skipped:!1,completedAt:0,skippedAt:0};

export const FIRST_BATTLE_TUTORIAL_ENABLED = !0;

export const FIRST_BATTLE_TUTORIAL_FIRST_HAND_UNIT_IDS = ["bow_lv1","bow_lv1","hero_char_wu","hero_char_kong","shove_lv1"];

export const DIRECT_PLAY_FIRST_BATTLE_TUTORIAL_FIRST_HAND_UNIT_IDS = ["bow_lv1","bow_lv1","shove_lv1","shove_lv1","shove_lv1"];

export const FIRST_BATTLE_TUTORIAL_PLACE_UNIT_ID = "bow_lv1";

export const FIRST_BATTLE_TUTORIAL_PLACE_SLOT_INDEX = 0;

export const FIRST_BATTLE_TUTORIAL_MERGE_SOURCE_SLOT_INDEX = 1;

export const FIRST_BATTLE_TUTORIAL_WU_UNIT_ID = "hero_char_wu";

export const FIRST_BATTLE_TUTORIAL_WU_SLOT_INDEX = 2;

export const FIRST_BATTLE_TUTORIAL_KONG_UNIT_ID = "hero_char_kong";

export const FIRST_BATTLE_TUTORIAL_KONG_SLOT_INDEX = 3;

export const FIRST_BATTLE_TUTORIAL_SHOVEL_UNIT_ID = "shove_lv1";

export const FIRST_BATTLE_TUTORIAL_SHOVEL_SLOT_INDEX = 4;

export class BattleFirstTutorialService {
    [key: string]: any;
    static [key: string]: any;
    static shouldStart(e,t) {
        var _=Math.max(1,Math.floor(null!=e?e:1)),T=Math.max(1,Math.floor(null!=t?t:1));
        if(1!==_||1!==T)return!1;
        var r=this.readState();
        return!r.completed&&!r.skipped
    }
    static markCompleted() {
        var e=Date.now();
        T.writePermanent(r,t({

        },this.readState(),{
            completed:!0,completedAt:e
        }))
    }
    static markSkipped() {
        var e=Date.now();
        T.writePermanent(r,t({

        },this.readState(),{
            skipped:!0,skippedAt:e
        }))
    }
    static readState() {
        var e=T.readPermanent(r,a),_=this.normalizeState(e);
        if(_.completed||_.skipped||_.completedAt>0||_.skippedAt>0)return _;
        var o=T.readPermanent("cdyyg_first_battle_tutorial_v1",a),i=this.normalizeState(o);
        return i.skipped?t({

        },a,{
            skipped:!0,skippedAt:i.skippedAt
        }):a
    }
    static normalizeState(e) {
        var t,_;
        return{
            completed:!0===e.completed,skipped:!0===e.skipped,completedAt:Math.max(0,Math.floor(null!=(t=e.completedAt)?t:0)),skippedAt:Math.max(0,Math.floor(null!=(_=e.skippedAt)?_:0))
        }
    }
}

const e = BattleFirstTutorialService;

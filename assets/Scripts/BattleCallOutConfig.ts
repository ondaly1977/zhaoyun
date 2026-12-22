// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleCallOutConfig.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const t = cclegacy;

var r = 2;

export function isBattleCallOutUnlockedForCycle(e){return Math.max(1,Math.floor(Number(e)||1))>=r}

export const BATTLE_CALL_OUT_UNLOCK_CYCLE = 2;

export const BATTLE_CALL_OUT_CARD_NORMAL_PATH = "textures/ui/popups/jz_01/spriteFrame";

export const BATTLE_CALL_OUT_CARD_SELECTED_PATH = "textures/ui/popups/jz_select/spriteFrame";

export const BATTLE_CALL_OUT_BUTTON_PATH = "textures/ui/common/jiaozhen/spriteFrame";

export const BATTLE_CALL_OUT_SLASH_BG_PATH = "textures/ui/popups/jz_bg/spriteFrame";

export const BATTLE_CALL_OUT_TEXT_PATH = "textures/ui/popups/jz_text/spriteFrame";

export const BATTLE_CALL_OUT_FAIL_TIP = "叫阵失败，boss无动于衷，甚至在嘲笑你";

export const BATTLE_CALL_OUT_HEROES = [{key:"shaseng",heroUnitId:"hero_di_shaseng",name:"沙僧",charText:["沙","僧"],charSpritePaths:["textures/battle/units/di_shaseng_sha/spriteFrame","textures/battle/units/di_shaseng_seng/spriteFrame"],successRate:.5,hpMultiplier:1,roleSpritePath:"textures/ui/popups/jz_ss/spriteFrame",lines:["妖孽，莫要躲","沙某在此候你","出来见个高低"]},{key:"bajie",heroUnitId:"hero_di_bajie",name:"八戒",charText:["八","戒"],charSpritePaths:["textures/battle/units/di_bajie_ba/spriteFrame","textures/battle/units/di_bajie_jie/spriteFrame"],successRate:.75,hpMultiplier:1.25,roleSpritePath:"textures/ui/popups/jz_bj/spriteFrame",lines:["妖怪，尝尝钉耙","老猪不怕你","快出来挨耙"]},{key:"wukong",heroUnitId:"hero_wukong",name:"悟空",charText:["悟","空"],charSpritePaths:["textures/battle/units/tian_wukong_wu/spriteFrame","textures/battle/units/tian_wukong_kong/spriteFrame"],successRate:1,hpMultiplier:1.5,roleSpritePath:"textures/ui/popups/jz_wk/spriteFrame",lines:["妖怪，吃俺一棒","俺老孙来也","泼魔休走"]}];

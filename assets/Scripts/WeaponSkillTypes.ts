// @ts-nocheck
// 逆向生成自 chunks:///_virtual/WeaponSkillTypes.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const n = cclegacy;

var o = {hero_wukong:"悟空",hero_di_bajie:"八戒",hero_di_lijing:"李靖",hero_di_shaseng:"沙僧",hero_di_weizheng:"魏征",hero_tian_change:"嫦娥",hero_tian_nezha:"哪吒",hero_tian_yangjian:"杨戬",hero_youming_mamian:"马面",hero_youming_mengpo:"孟婆",hero_youming_niutou:"牛头",hero_niuma:"牛马",hero_wangpo:"王婆",hero_youming_yanwang:"阎王",hero_hgs_tangseng:"唐僧"};

export function createWeaponSkillDamageSource(e){var n;return{key:"hero:"+e.ownerHeroUnitId,label:null!=(n=o[e.ownerHeroUnitId])?n:e.ownerHeroUnitId,category:"hero",presentationCategory:"weapon_skill"}}

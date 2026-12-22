// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleRunConfigFactory.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { BATTLE_TEST_CHAPTER_ID, HUAGUOSHAN_DEFENSE_CHAPTER_ID } from './BattleModeConstants';
import { getBattleCycleGoldRewardMultiplier } from './BattleCycleScaling';

const t = cclegacy;
const r = BATTLE_TEST_CHAPTER_ID;
const n = HUAGUOSHAN_DEFENSE_CHAPTER_ID;
const a = getBattleCycleGoldRewardMultiplier;

export class BattleRunConfigFactory {
    [key: string]: any;
    static [key: string]: any;
    static createDynamicLevelConfig(e) {
        var t,a,i;
        if(e.chapterId===r)return{
            id:"dynamic_"+r,name:"技能测试关",mapId:e.mapId,initialRice:1e4,riceGainPerSecond:0,playerCoreHp:999999,enemyCoreHp:3,rewardGoldWin:0,rewardGoldLose:0
        };
        if(e.chapterId===n)return{
            id:"dynamic_"+n,name:"花果山擂台赛",mapId:e.mapId,initialRice:50,riceGainPerSecond:0,playerCoreHp:6,enemyCoreHp:3,rewardGoldWin:0,rewardGoldLose:5
        };
        var c=Math.max(1,null!=(t=e.difficulty)?t:1);
        return{
            id:"dynamic_"+e.chapterId+"_trial_"+(null!=(a=e.trialOrder)?a:c),name:"动态试炼 第"+(null!=(i=e.trialOrder)?i:c)+"难",mapId:e.mapId,initialRice:20,riceGainPerSecond:0,playerCoreHp:3,enemyCoreHp:3,rewardGoldWin:this.calculateRewardGold(e),rewardGoldLose:e.isTestRun?0:5
        }
    }
    static getInitialRice(e) {
        return e.initialRice
    }
    static calculateRewardGold(e) {
        return e.chapterId===r||e.chapterId===n||e.isTestRun?0:Math.max(0,Math.round(25*a(e)))
    }
}

const e = BattleRunConfigFactory;

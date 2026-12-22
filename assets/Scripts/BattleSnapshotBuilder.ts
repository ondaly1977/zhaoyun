// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleSnapshotBuilder.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { HUAGUOSHAN_DEFENSE_CHAPTER_ID } from './BattleModeConstants';

const l = extendsHelper;
const t = cclegacy;
const n = HUAGUOSHAN_DEFENSE_CHAPTER_ID;

export class BattleSnapshotBuilder {
    [key: string]: any;
    static [key: string]: any;
    static build(e) {
        var t,o,r,i,a,u,s,c,d,v,m,p,f,C=this,g=Math.max(1,e.waveIndex),h=null!=(t=null==(o=e.runConfig)?void 0:o.startTotalWave)?t:1;
        return{
            result:e.result,rice:Math.floor(e.rice),map:e.map,waveIndex:g,waveTotal:e.waveTotal,startTotalWave:h,currentTotalWave:h+Math.max(0,g-1),totalWaves:null!=(r=null==(i=e.runConfig)?void 0:i.totalWaves)?r:e.waveTotal,clearedThisRun:"win"===e.result?e.waveTotal:Math.max(0,g-1),chapterId:null!=(a=null==(u=e.runConfig)?void 0:u.chapterId)?a:"",trialId:null==(s=e.runConfig)?void 0:s.trialId,trialOrder:null==(c=e.runConfig)?void 0:c.trialOrder,isTestRun:!0===(null==(d=e.runConfig)?void 0:d.isTestRun),difficulty:null!=(v=null==(m=e.runConfig)?void 0:m.difficulty)?v:1,rewardGold:"win"===e.result||(null==(p=e.runConfig)?void 0:p.chapterId)===n?e.rewardGold:e.level.rewardGoldLose,playerCore:this.cloneCore(e.playerCore),enemyCore:this.cloneCore(e.enemyCore),units:e.units.map((function(e){
                return C.cloneUnit(e)
            })),coveredPlayerCells:null==(f=e.coveredPlayerCells)?void 0:f.map((function(e){
                return l({

                },e)
            })),statistics:e.statistics
        }
    }
    static cloneUnit(e) {
        var t;
        return l({

        },e,{
            cell:l({

            },e.cell),position:l({

            },e.position),path:null==(t=e.path)?void 0:t.map((function(e){
                return l({

                },e)
            })),tags:e.tags?[].concat(e.tags):void 0,immuneTags:e.immuneTags?[].concat(e.immuneTags):void 0,monsterSkillIds:e.monsterSkillIds?[].concat(e.monsterSkillIds):void 0,jumpMoveFromCell:e.jumpMoveFromCell?l({

            },e.jumpMoveFromCell):void 0,jumpMoveTargetCell:e.jumpMoveTargetCell?l({

            },e.jumpMoveTargetCell):void 0
        })
    }
    static cloneCore(e) {
        return l({

        },e,{
            cell:l({

            },e.cell)
        })
    }
}

const e = BattleSnapshotBuilder;

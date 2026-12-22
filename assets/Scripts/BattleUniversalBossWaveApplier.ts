// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleUniversalBossWaveApplier.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { EIGHTY_ONE_TRIAL_CHAPTER_ID } from './BattleModeConstants';

const t = extendsHelper;
const n = cclegacy;
const s = EIGHTY_ONE_TRIAL_CHAPTER_ID;

var a = "monster_boss_001";

export const UNIVERSAL_BOSS_MONSTER_ID = "monster_boss_001";

export class BattleUniversalBossWaveApplier {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.configs=e
    }
    apply(e,n) {
        var r;
        if(!e||0===e.events.length)return e;
        if((null==n?void 0:n.chapterId)===s)return e;
        var o=e.events.length-1,i=e.events.map((function(e){
            return t({

            },e,{
                stats:t({

                },e.stats)
            })
        })),l=i[o],u=l.stats,c=null!=(r=u.moveSpeedPercent)?r:100,p=this.configs.getMonster(a).hp,v=Math.max(p,u.hp);
        i[o]=t({

        },l,{
            monsterId:a,count:1,isFinalWave:!0,spawnSequence:void 0,stats:t({

            },u,{
                hp:Math.max(1,Math.floor(v)),moveSpeedPercent:Math.max(1,Math.floor(.5*c)),label:"boss"
            })
        });
        for(var h=0; h<i.length;
        h+=1)h!==o&&(i[h]=t({

        },i[h],{
            isFinalWave:!1
        }));
        return t({

        },e,{
            events:i
        })
    }
}

const e = BattleUniversalBossWaveApplier;

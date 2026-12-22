// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleCallOutWaveService.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';

const t = extendsHelper;
const n = cclegacy;

export class BattleCallOutWaveService {
    [key: string]: any;
    static [key: string]: any;
    static getFinalWaveEventIndex(e) {
        if(!e||0===e.events.length)return-1;
        for(var t=e.events.length-1; t>=0;
        t-=1)if(!0===e.events[t].isFinalWave)return t;
        return e.events.length-1
    }
    static applyFinalWaveHpMultiplier(e,n,a) {
        var r=this;
        if(!e)return e;
        var s=e.events[n];
        if(!s)return e;
        var u=Math.max(1,Number.isFinite(a)?a:1),i=e.events.map((function(e,a){
            var i;
            return a!==n?e:t({

            },s,{
                stats:r.scaleWaveStatsHp(s.stats,u),spawnSequence:null==(i=s.spawnSequence)?void 0:i.map((function(e){
                    return t({

                    },e,{
                        stats:e.stats?r.scaleWaveStatsHp(e.stats,u):void 0
                    })
                }))
            })
        }));
        return t({

        },e,{
            events:i
        })
    }
    static scaleWaveStatsHp(e,n) {
        return t({

        },e,{
            hp:Math.max(1,Math.floor(e.hp*n))
        })
    }
}

const e = BattleCallOutWaveService;

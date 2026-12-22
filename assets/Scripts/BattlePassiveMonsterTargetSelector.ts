// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattlePassiveMonsterTargetSelector.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { BattleGridRules } from './BattleGridRules';

const t = createForOfIteratorHelperLoose;
const r = cclegacy;
const n = BattleGridRules;

export class BattlePassiveMonsterTargetSelector {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.targetsScratch=[],this.deps=e
    }
    selectNearest(e) {
        var r=this,n=this.targetsScratch;
        n.length=0;
        for(var s,a=t(this.deps.getUnits()); !(s=a()).done;
        ){
            var o=s.value;
            this.canTarget(o)&&(e&&this.deps.isBossMonster(o)||n.push(o))
        }return n.sort((function(e,t){
            return r.getDistanceSquaredToPlayerCore(e)-r.getDistanceSquaredToPlayerCore(t)
        })),n
    }
    clear() {
        this.targetsScratch.length=0
    }
    canTarget(e) {
        var t,r,s,a;
        if("monster"!==e.side||e.hp<=0)return!1;
        if((null!=(t=e.spawnJumpTimer)?t:0)>0||(null!=(r=e.jumpMoveTimer)?r:0)>0)return!1;
        if((null!=(s=e.pathIndex)?s:0)<1)return!1;
        var o=null==(a=e.path)?void 0:a[0];
        return!o||!n.sameCell(e.cell,o)
    }
    getDistanceSquaredToPlayerCore(e) {
        var t=this.deps.getPlayerCoreCell(),r=e.position.x-t.x,n=e.position.y-t.y;
        return r*r+n*n
    }
}

const e = BattlePassiveMonsterTargetSelector;

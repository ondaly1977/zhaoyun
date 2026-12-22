// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattlePageDragResolver.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Tween, tween } from 'cc';
import { BattleHandRules } from './BattleHandRules';

const t = cclegacy;
const n = Tween;
const i = tween;
const s = BattleHandRules;

export class BattlePageDragResolver {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.deps=e
    }
    resolveHandUnitDragEnd(e) {
        var t;
        if(this.deps.clearDragGuides(),null==e||null==(t=e.node)||!t.isValid)return!1;
        if(this.deps.canResolveHandUnitDrag&&!this.deps.canResolveHandUnitDrag(e))return this.returnHandUnitHome(e),!1;
        if(this.deps.tryRecycleHandUnitIntoBaguaFurnace(e))return!0;
        if(this.tryResolveShove(e))return!0;
        var n=this.deps.resolveHeroCharFeedExp(e);
        return"resolved"===n||("blocked"===n?(this.returnHandUnitHome(e),!1):!(!s.isCombatUnit(e.unit)||!this.tryResolveCombatHandDrop(e))||(!!this.tryResolveHandSlotDrop(e)||(this.returnHandUnitHome(e),!1)))
    }
    resolveBoardUnitDrag(e,t,n) {
        var i,s=null!=(i=null==e?void 0:e.node)?i:t;
        if(this.deps.clearDragGuides(),!this.tryResolveBoardUnitToHand(e,s,n)&&!this.tryResolveBoardUnitToBoard(e,s,n)){
            var d=this.deps.getRuntimeUnit(n.uid);
            if(d)return this.deps.cleanupBoardDragVisual(e,!0),void this.deps.updateBoardUnit(d,!1);
            this.deps.cleanupBoardDragVisual(e,!0)
        }
    }
    tryResolveShove(e) {
        var t,n=this;
        if(!s.isShoveUnit(e.unit))return!1;
        var i=null!=(t=this.deps.getClearableGrassCellAtWorldPosition(e.node.worldPosition))?t:this.deps.getCoveredPlayerCellAtWorldPosition(e.node.worldPosition);
        if(!i)return!1;
        var d=this.deps.isAdShoveSlot(e.slotIndex);
        if(d&&!this.deps.tryBeginAdShoveUse())return e.node.isValid&&e.node.destroy(),!0;
        var o=d&&this.deps.isGoldShovelUse()||!d&&s.isGoldShoveUnit(e.unit);
        return this.deps.clearHandSlot(e.slotIndex),this.deps.playShoveClearGrass(e,i,(function(){
            n.deps.unlockPlayerCell(i),o&&n.deps.onGoldShovelClear(i)
        }),(function(){
            d&&n.deps.finishAdShoveUse()
        })),!0
    }
    tryResolveCombatHandDrop(e) {
        var t=this.deps.getBuildableCellAtWorldPosition(e.node.worldPosition);
        if(t&&(this.deps.unlockPlayerCell(t),this.deps.placePlayerUnitFromHand(e.unit,t,e.slotIndex)))return this.deps.clearHandSlot(e.slotIndex),e.node.destroy(),this.deps.onBoardUnitsChanged(),!0;
        var n=this.deps.getBoardCellAtWorldPosition(e.node.worldPosition);
        if(!n)return!1;
        if(this.deps.mergeHandUnitIntoPlayerUnit(e.unit.id,n,e.slotIndex))return this.deps.clearHandSlot(e.slotIndex),e.node.destroy(),this.deps.onBoardUnitsChanged(),!0;
        var i=this.deps.getPlayerUnitAtCell(n);
        if(!i)return!1;
        var s=this.deps.replacePlayerUnitFromHand(e.unit,i.uid);
        if(!s)return!1;
        this.deps.removeBoardUnit(s.removedUnit.uid);
        var d=this.deps.createHandUnitFromRuntime(s.removedUnit);
        return this.deps.setHandSlotUnit(e.slotIndex,d),this.deps.replaceDraggedHandUnitNode(e,d),this.deps.onBoardUnitsChanged(),!0
    }
    tryResolveHandSlotDrop(e) {
        var t=this.deps.getHandLocalPositionFromWorld(e.node.worldPosition),n=t?this.deps.findHandUnitSlotAtLocalPosition(t):null;
        return null!==n&&n!==e.slotIndex&&this.deps.tryMoveOrMergeHandUnit(e,n)
    }
    returnHandUnitHome(e) {
        var t,s=this,d=null!=(t=this.deps.restoreHandSlotNode(e.slotIndex,e.node))?t:e.homePosition;
        n.stopAllByTarget(e.node),this.deps.bindHandUnitDrag(e.node,e.unit,e.slotIndex,d),i(e.node).to(.16,{
            position:d
        },{
            easing:"quadOut"
        }).call((function(){
            e.node.isValid&&(e.node.setPosition(d),s.deps.bindHandUnitDrag(e.node,e.unit,e.slotIndex,d))
        })).start()
    }
    tryResolveBoardUnitToHand(e,t,n) {
        var i=this.deps.getHandLocalPositionFromWorld(t.worldPosition);
        if(!i)return!1;
        var s=this.deps.findHandUnitSlotAtLocalPosition(i);
        if(null===s)return!1;
        var d=this.deps.createHandUnitFromRuntime(n);
        if(this.deps.canPlaceBoardUnitIntoHand(d,s)){
            var o=this.deps.removePlayerUnitToHand(n.uid);
            if(!o)return this.deps.cleanupBoardDragVisual(e,!0),!0;
            var r=this.deps.createHandUnitFromRuntime(o);
            return this.deps.cleanupBoardDragVisual(e,!1),this.deps.removeBoardUnit(n.uid),this.deps.placeBoardUnitIntoHand(r,s),this.deps.onBoardUnitsChanged(),!0
        }return!!this.deps.canSwapBoardUnitIntoHand(d,s)&&(!!this.deps.swapBoardUnitIntoHand(n,d,s)&&(this.deps.cleanupBoardDragVisual(e,!1),this.deps.onBoardUnitsChanged(),!0))
    }
    tryResolveBoardUnitToBoard(e,t,n) {
        var i=this.deps.getBoardCellAtWorldPosition(t.worldPosition),s=i?this.deps.getPlayerUnitAtCell(i):null;
        if(s&&s.uid!==n.uid){
            if(this.deps.mergeUnits(n.uid,s.uid))return this.deps.cleanupBoardDragVisual(e,!1),this.deps.onBoardUnitsChanged(),!0;
            var d=this.deps.swapPlayerUnits(n.uid,s.uid);
            if(d)return this.deps.cleanupBoardDragVisual(e,!0),this.deps.updateBoardUnit(d.source,!1,"swap_jump"),this.deps.updateBoardUnit(d.target,!1,"swap_jump"),this.deps.onBoardUnitsChanged(),!0
        }if(i&&!s){
            var o=this.deps.movePlayerUnitToCell(n.uid,i);
            if(o)return this.deps.cleanupBoardDragVisual(e,!0),this.deps.updateBoardUnit(o,!1,"swap_jump"),this.deps.onBoardUnitsChanged(),!0
        }return!1
    }
}

const e = BattlePageDragResolver;

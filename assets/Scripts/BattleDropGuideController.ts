// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleDropGuideController.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { HAND_UNIT_SLOT_COUNT } from './BattleHandController';
import { BattleHandRules } from './BattleHandRules';

const t = cclegacy;
const e = HAND_UNIT_SLOT_COUNT;
const n = BattleHandRules;

export class BattleDropGuideController {
    [key: string]: any;
    static [key: string]: any;
    constructor(i) {
        this.lastHandUnitDropGuideKey=null,this.lastBoardUnitDropGuideKey=null,this.deps=i
    }
    clearAll() {
        var i,t;
        this.lastHandUnitDropGuideKey=null,this.lastBoardUnitDropGuideKey=null,this.hideHand(),null==(i=this.deps.getBoardView())||i.hidePlacementGuide(),null==(t=this.deps.getBoardView())||t.hideAttackRangeGuide()
    }
    showHand(i) {
        this.deps.handDropGuideView.showOne(i)
    }
    showHands(i) {
        this.deps.handDropGuideView.show(i)
    }
    hideHand() {
        this.deps.handDropGuideView.hide()
    }
    refreshHandSprites() {
        this.deps.handDropGuideView.refreshSprites()
    }
    showHandUnitDropGuides(i,t) {
        var e="hand:"+i.id+":"+(null!=t?t:-1);
        this.lastHandUnitDropGuideKey!==e&&(this.lastHandUnitDropGuideKey=e,this.showHandUnitBoardDropGuides(i),this.showHands(this.getHandUnitDropSlotIndices(i,t)))
    }
    showShoveDropGuides() {
        var i="shove";
        if(this.lastHandUnitDropGuideKey!==i){
            this.lastHandUnitDropGuideKey=i,this.hideHand();
            var t=this.deps.getBoardView();
            null==t||t.showPlacementGuidesAtCells(t.getClearableGrassCells())
        }
    }
    updateHandDropGuide(i,t) {
        if(!i)return this.hideHand(),!1;
        var e=this.deps.hand.findSlotAtPosition(t);
        if(null===e||e===i.slotIndex)return this.hideHand(),!1;
        var d=this.deps.hand.getUnit(e);
        return!d||n.getMergedUnit(this.deps.configs,i.unit,d)||n.isCombatUnit(i.unit)&&n.isCombatUnit(d)?(this.showHand(e),!0):(this.hideHand(),!1)
    }
    updateBoardDropGuide(i,t) {
        var e=this.deps.getBoardView(),d=this.deps.getSimulator();
        if(i&&!t&&n.isCombatUnit(i.unit))if(null==e?void 0:e.showPlacementGuideAtWorldPosition(i.node.worldPosition))null==e||e.hideAttackRangeGuide();
        else{
            var o=null==e?void 0:e.getBoardCellAtWorldPosition(i.node.worldPosition),s=o?null==d?void 0:d.getPlayerUnitAtCell(o):null;
            o&&(null!=d&&d.canMergeHandUnitIntoPlayerUnit(i.unit.id,o)||s)?(null==e||e.showPlacementGuideAtCell(o),null==e||e.hideAttackRangeGuide()):null==e||e.hidePlacementGuide()
        }else null==e||e.hidePlacementGuide()
    }
    showBoardUnitDropGuides(i) {
        var t="board:"+i.uid+":"+i.position.x+","+i.position.y;
        this.lastBoardUnitDropGuideKey!==t&&(this.lastBoardUnitDropGuideKey=t,this.showBoardDropGuides(i),this.showHands(this.getBoardUnitHandDropSlotIndices(i)))
    }
    updateBoardUnitHoverGuide(i,t) {
        var e=this.deps.hand.getLocalPositionFromWorld(i.worldPosition),d=this.deps.getBoardView(),o=this.deps.getSimulator();
        if(e){
            var s=this.deps.hand.findSlotAtPosition(e);
            if(null!==s){
                var a=n.createFromRuntime(t),l=this.deps.hand.getUnit(s);
                if(!l||n.getMergedUnit(this.deps.configs,a,l)||this.deps.canSwapBoardUnitIntoHand(a,s))return this.showHand(s),null==d||d.hidePlacementGuide(),void(null==d||d.hideAttackRangeGuide())
            }
        }this.hideHand();
        var r=null==d?void 0:d.getBoardCellAtWorldPosition(i.worldPosition),u=r?null==o?void 0:o.getPlayerUnitAtCell(r):null;
        u&&u.uid!==t.uid||r&&null!=o&&o.canMovePlayerUnitToCell(t.uid,r)?(null==d||d.showPlacementGuideAtCell(r),null==d||d.hideAttackRangeGuide()):null==d||d.hidePlacementGuide()
    }
    showHandUnitBoardDropGuides(i) {
        var t=this.deps.getSimulator(),e=this.deps.getBoardView(),n=this.deps.getMap();
        if(t&&e&&n){
            for(var d=[],o=0; o<n.height;
            o++)for(var s=0; s<n.width;
            s++){
                var a={
                    x:s,y:o
                };
                if(e.isPlayerSideCell(a))(t.getPlayerUnitAtCell(a)||t.canPlacePlayerUnitFromHand(a))&&d.push(a)
            }e.showPlacementGuidesAtCells(d)
        }
    }
    getHandUnitDropSlotIndices(i,t) {
        for(var d=[],o=0; o<e;
        o++)if(o!==t){
            var s=this.deps.hand.getUnit(o);
            (!s||n.getMergedUnit(this.deps.configs,i,s)||n.isCombatUnit(i)&&n.isCombatUnit(s))&&d.push(o)
        }return d
    }
    showBoardDropGuides(i) {
        var t=this.deps.getSimulator(),e=this.deps.getBoardView(),n=this.deps.getMap();
        if(t&&e&&n){
            for(var d=[],o=0; o<n.height;
            o++)for(var s=0; s<n.width;
            s++){
                var a={
                    x:s,y:o
                };
                if(e.isPlayerSideCell(a)){
                    var l=t.getPlayerUnitAtCell(a);
                    (l&&l.uid!==i.uid||!l&&t.canMovePlayerUnitToCell(i.uid,a))&&d.push(a)
                }
            }e.showPlacementGuidesAtCells(d)
        }
    }
    getBoardUnitHandDropSlotIndices(i) {
        for(var t=n.createFromRuntime(i),d=[],o=0; o<e;
        o++)(this.deps.canPlaceBoardUnitIntoHand(t,o)||this.deps.canSwapBoardUnitIntoHand(t,o))&&d.push(o);
        return d
    }
}

const i = BattleDropGuideController;

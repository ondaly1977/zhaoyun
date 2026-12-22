// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHandDragController.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Node, Vec3, Tween, UITransform, tween } from 'cc';
import { safeOff, getNodeChildren } from './NodeChildren';
import { HAND_UNIT_ICON_PREFIX, HAND_TIPS_TAP_MOVE_THRESHOLD } from './BattleHandController';
import { BattleHandRules } from './BattleHandRules';
import { BattleItemTipsDataBuilder } from './BattleItemTipsData';

const n = createForOfIteratorHelperLoose;
const i = cclegacy;
const e = Node;
const s = Vec3;
const o = Tween;
const d = UITransform;
const a = tween;
const r = safeOff;
const h = getNodeChildren;
const l = HAND_UNIT_ICON_PREFIX;
const u = HAND_TIPS_TAP_MOVE_THRESHOLD;
const g = BattleHandRules;
const p = BattleItemTipsDataBuilder;

export class BattleHandDragController {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        this.draggingHandUnit=null,this.pendingHandUnit=null,this.handTouchStartUiPosition=null,this.handTouchMovedForTips=!1,this.dismissedTipsOnTouchStart=!1,this.deps=t
    }
    bindUnitDrag(t,n,i,s) {
        var o=this;
        t.name=l+"_"+i+"_"+n.id,r(t,e.EventType.TOUCH_START),r(t,e.EventType.TOUCH_MOVE),r(t,e.EventType.TOUCH_END),r(t,e.EventType.TOUCH_CANCEL),t.on(e.EventType.TOUCH_START,(function(e){
            return o.onDragStart(e,t,n,i,s)
        }),this),t.on(e.EventType.TOUCH_MOVE,(function(t){
            return o.onDragMove(t)
        }),this),t.on(e.EventType.TOUCH_END,(function(t){
            return o.onDragEnd(t)
        }),this),t.on(e.EventType.TOUCH_CANCEL,(function(){
            return o.onDragCancel()
        }),this)
    }
    hasDraggingUnit() {
        return!!this.draggingHandUnit||!!this.pendingHandUnit
    }
    getDraggingSlotIndex() {
        var t,n,i,e;
        return null!=(t=null!=(n=null==(i=this.draggingHandUnit)?void 0:i.slotIndex)?n:null==(e=this.pendingHandUnit)?void 0:e.slotIndex)?t:null
    }
    clear() {
        this.draggingHandUnit=null,this.pendingHandUnit=null,this.handTouchStartUiPosition=null,this.handTouchMovedForTips=!1,this.dismissedTipsOnTouchStart=!1
    }
    bringDraggingHandUnitToTop() {
        var t,n=null==(t=this.draggingHandUnit)?void 0:t.node;
        null!=n&&n.isValid&&(this.deps.bringHandDragNodeToTopLayer(n),n.parent&&n.setSiblingIndex(this.deps.getNodeChildCount(n.parent)-1))
    }
    getDragPathTargetWorldPosition(t) {
        var n,i,e=this.deps.hand.getLocalPositionFromWorld(t);
        if(e){
            var s=this.deps.hand.findSlotAtPosition(e),o=null!==s?this.deps.hand.getSlot(s):null;
            if(null!=o&&o.isValid)return o.worldPosition
        }var d=null==(n=this.deps.getBoardView())?void 0:n.getBoardCellAtWorldPosition(t),a=d?null==(i=this.deps.getBoardView())?void 0:i.getBoardCellWorldPosition(d):null;
        return null!=a?a:t
    }
    onDragStart(t,n,i,e,o) {
        if(this.dismissedTipsOnTouchStart=this.deps.battleItems.hideTips(t),!this.deps.canInteractWithHandUnit||this.deps.canInteractWithHandUnit(i,e)){
            (this.draggingHandUnit||this.pendingHandUnit)&&this.onDragCancel();
            var d=this.resolveDragStartState(n,i,e,o);
            if(d){
                var a=t.getUILocation();
                this.handTouchStartUiPosition=new s(a.x,a.y,0),this.handTouchMovedForTips=!1,this.draggingHandUnit=null,this.pendingHandUnit=d
            }else this.resetTouchState()
        }else this.resetTouchState()
    }
    onDragMove(t) {
        if(this.updateTipsMoveState(t),this.handTouchMovedForTips&&this.deps.battleItems.hideTips(),this.handTouchMovedForTips){
            !this.draggingHandUnit&&this.pendingHandUnit&&this.beginDrag(this.pendingHandUnit,t),this.updateDraggedPosition(t);
            var n=this.draggingHandUnit;
            n&&this.updateDragPath(n.node.worldPosition)
        }
    }
    onDragEnd(t) {
        var n=this.draggingHandUnit,i=this.pendingHandUnit;
        if((n||i)&&this.updateTipsMoveState(t),n&&this.handTouchMovedForTips&&this.updateDraggedPosition(t),!n&&i){
            this.pendingHandUnit=null,this.deps.handDragPathView.hide(),this.deps.clearDragGuides();
            var e=this.restoreAfterTap(i);
            return this.dismissedTipsOnTouchStart||this.deps.hand.isAdShoveSlot(i.slotIndex)||this.showTips(i.unit,this.getDragPathStartWorldPosition(e)),void this.resetTouchState()
        }if(n&&!this.handTouchMovedForTips){
            this.draggingHandUnit=null,this.pendingHandUnit=null,this.deps.handDragPathView.hide(),this.deps.clearDragGuides();
            var s=this.restoreAfterTap(n);
            return this.dismissedTipsOnTouchStart||this.deps.hand.isAdShoveSlot(n.slotIndex)||this.showTips(n.unit,this.getDragPathStartWorldPosition(s)),void this.resetTouchState()
        }this.draggingHandUnit=null,this.pendingHandUnit=null,this.deps.handDragPathView.hide(),n&&this.deps.playPutonSfx(),n&&(n.allowHandSlotMerge=this.shouldAllowHandSlotMerge(n)),this.deps.dragResolver.resolveHandUnitDragEnd(n),this.resetTouchState()
    }
    onDragCancel() {
        this.deps.battleItems.hideTips();
        var t=this.draggingHandUnit,n=this.pendingHandUnit;
        this.draggingHandUnit=null,this.pendingHandUnit=null,this.deps.handDragPathView.hide(),t&&this.handTouchMovedForTips&&this.deps.playPutonSfx();
        var i=null!=t?t:n;
        if(i)return i.allowHandSlotMerge=!1,this.deps.clearDragGuides(),this.returnHandUnitHome(i),void this.resetTouchState();
        this.resetTouchState()
    }
    beginDrag(t,n) {
        var i;
        this.pendingHandUnit=null,o.stopAllByTarget(t.node),this.stopTweensRecursive(t.node),this.deps.hand.destroyNodeInSlot(t.slotIndex,t.node),this.deps.hand.getNode(t.slotIndex)===t.node&&this.deps.hand.setNode(t.slotIndex,null),this.draggingHandUnit=t,this.deps.dropGuides.hideHand(),null==(i=this.deps.getBoardView())||i.hidePlacementGuide(),this.showAttackRange(n,t.unit),g.isShoveUnit(t.unit)?this.deps.dropGuides.showShoveDropGuides():this.deps.dropGuides.showHandUnitDropGuides(t.unit,this.getDraggingSlotIndex()),this.bringDraggingHandUnitToTop();
        var e=this.getDragPathStartWorldPosition(t.homePosition);
        this.deps.handDragPathView.show(e,e)
    }
    updateDraggedPosition(t) {
        var n,i=this.draggingHandUnit,e=this.deps.hand.getRoot(),o=null!=(n=null==i?void 0:i.node.parent)?n:e,a=null==o?void 0:o.getComponent(d);
        if(i&&a){
            var r,h=t.getUILocation(),l=new s(h.x,h.y,0),u=a.convertToNodeSpaceAR(l);
            if(i.node.setPosition(u),g.isCombatUnit(i.unit)&&!g.isHeroCharUnit(i.unit))null==(r=this.deps.getBoardView())||r.showAttackRangeAtWorldPosition(i.node.worldPosition,this.getUnitRange(i.unit),this.deps.getRangeBonus());
            if(g.isCombatUnit(i.unit))this.deps.dropGuides.showHandUnitDropGuides(i.unit,this.getDraggingSlotIndex());
            else if(g.isShoveUnit(i.unit))this.deps.dropGuides.showShoveDropGuides();
            else{
                var p,c=null!=(p=this.deps.hand.getLocalPositionFromWorld(l))?p:u,T=this.deps.dropGuides.updateHandDropGuide(i,c);
                this.deps.dropGuides.updateBoardDropGuide(i,T)
            }
        }
    }
    restoreAfterTap(t) {
        var n;
        o.stopAllByTarget(t.node),this.stopTweensRecursive(t.node);
        var i=null!=(n=this.deps.hand.restorePlayableSlotNode(t.slotIndex,t.node))?n:t.homePosition;
        return t.node.setPosition(i),this.deps.hand.isAdShoveSlot(t.slotIndex)?(this.bindUnitDrag(t.node,t.unit,t.slotIndex,i),i):(this.deps.hand.setUnit(t.slotIndex,t.unit),this.deps.hand.setNode(t.slotIndex,t.node),this.bindUnitDrag(t.node,t.unit,t.slotIndex,i),i)
    }
    returnHandUnitHome(t) {
        var n,i=this;
        if(t.node.isValid){
            var e=null!=(n=this.deps.hand.restorePlayableSlotNode(t.slotIndex,t.node))?n:t.homePosition;
            o.stopAllByTarget(t.node),this.bindUnitDrag(t.node,t.unit,t.slotIndex,e),a(t.node).to(.16,{
                position:e
            },{
                easing:"quadOut"
            }).call((function(){
                t.node.isValid&&(t.node.setPosition(e),i.bindUnitDrag(t.node,t.unit,t.slotIndex,e))
            })).start()
        }
    }
    getDragPathStartWorldPosition(t) {
        return this.deps.hand.getDragPathStartWorldPosition(t)
    }
    updateDragPath(t) {
        var n=this.draggingHandUnit;
        if(n){
            var i=this.deps.hand.getLocalPositionFromWorld(t);
            null===(i?this.deps.hand.findSlotAtPosition(i):null)?this.deps.handDragPathView.update(this.getDragPathTargetWorldPosition(t)):this.deps.handDragPathView.update(this.getDragPathStartWorldPosition(n.homePosition))
        }
    }
    showAttackRange(t,n) {
        var i;
        if(g.isCombatUnit(n)&&!g.isHeroCharUnit(n)){
            var e=t.getUILocation();
            null==(i=this.deps.getBoardView())||i.showAttackRangeAtWorldPosition(new s(e.x,e.y,0),this.getUnitRange(n),this.deps.getRangeBonus())
        }
    }
    getUnitRange(t) {
        var n,i,e,s,o,d=null!=(n=null==(i=(e=this.deps).getUnitConfig)?void 0:i.call(e,t))?n:this.deps.configs.getUnit(t.id);
        return(null!=(s=d.attackRangeCell)?s:Math.round(10*(null!=(o=d.range)?o:1)))/10
    }
    updateTipsMoveState(t) {
        if(this.handTouchStartUiPosition&&!this.handTouchMovedForTips){
            var n=t.getUILocation(),i=n.x-this.handTouchStartUiPosition.x,e=n.y-this.handTouchStartUiPosition.y;
            this.handTouchMovedForTips=Math.sqrt(i*i+e*e)>u
        }
    }
    shouldAllowHandSlotMerge(t) {
        return null!==this.getMergeableHandTargetSlot(t)
    }
    getMergeableHandTargetSlot(t) {
        var n=this.deps.hand.getLocalPositionFromWorld(t.node.worldPosition),i=n?this.deps.hand.findSlotAtPosition(n):null;
        if(null===i||i===t.slotIndex)return null;
        var e=this.deps.hand.getUnit(i);
        return e&&g.getMergedUnit(this.deps.configs,t.unit,e)?i:null
    }
    resolveDragStartState(t,n,i,e) {
        if(null==t||!t.isValid)return null;
        if(this.deps.hand.isAdShoveSlot(i))return this.deps.hand.canStartAdShoveDrag()?{
            node:t,unit:n,slotIndex:i,homePosition:new s(e.x,e.y,e.z)
        }:null;
        var o=this.deps.hand.getSlotIndexForNode(t);
        if(null===o)return null;
        var d=this.deps.hand.getUnit(o);
        return d?this.deps.canInteractWithHandUnit&&!this.deps.canInteractWithHandUnit(d,o)?null:{
            node:t,unit:d,slotIndex:o,homePosition:this.deps.hand.getHomePosition(o,t)
        }:null
    }
    showTips(t,n) {
        try{
            var i,e,s,o,d,a=p.fromHandUnit(this.deps.configs,t,this.deps.getStatTipsModifiers(),null==(i=(e=this.deps).getUnitConfig)?void 0:i.call(e,t),null==(s=(o=this.deps).getTipsModeOptions)?void 0:s.call(o));
            if(this.deps.heroComposition.applyActiveEffectIconsToUnitTips(a),this.deps.itemTipsView.show(a,n),g.isCombatUnit(t)&&!g.isHeroCharUnit(t))null==(d=this.deps.getBoardView())||d.showAttackRangeAtWorldPosition(n,this.getUnitRange(t),this.deps.getRangeBonus())
        }catch(n){
            console.warn("[BattleHandDragController] Failed to show hand unit tips: "+t.id,n)
        }
    }
    stopTweensRecursive(t) {
        o.stopAllByTarget(t);
        for(var i,e=n(h(t)); !(i=e()).done;
        ){
            var s=i.value;
            this.stopTweensRecursive(s)
        }
    }
    resetTouchState() {
        this.handTouchStartUiPosition=null,this.handTouchMovedForTips=!1,this.dismissedTipsOnTouchStart=!1
    }
}

const t = BattleHandDragController;

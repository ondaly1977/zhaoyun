// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardDragController.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Vec3 } from 'cc';
import { HAND_TIPS_TAP_MOVE_THRESHOLD } from './BattleHandController';

const i = cclegacy;
const o = Vec3;
const r = HAND_TIPS_TAP_MOVE_THRESHOLD;

export class BattleBoardDragController {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        this.draggingBoardUnit=null,this.pendingBoardDragUnit=null,this.boardTouchStartUiPosition=null,this.boardTouchMovedForTips=!1,this.dismissedTipsOnTouchStart=!1,this.moveCount=0,this.deps=t
    }
    bind() {
        var t=this,i=this.deps.getBoardView();
        i&&(i.onPlayerUnitDragStart=function(i,o,r){
            return t.onDragStart(i,o,r)
        },i.onPlayerUnitDragMove=function(i,o,r){
            return t.onDragMove(i,o,r)
        },i.onPlayerUnitDragEnd=function(i,o){
            return t.onDragEnd(i,o)
        })
    }
    dispose() {
        var t=this.deps.getBoardView();
        t&&(t.onPlayerUnitDragStart=null,t.onPlayerUnitDragMove=null,t.onPlayerUnitDragEnd=null),this.draggingBoardUnit=null,this.pendingBoardDragUnit=null,this.boardTouchStartUiPosition=null,this.boardTouchMovedForTips=!1,this.dismissedTipsOnTouchStart=!1,this.moveCount=0
    }
    onDragStart(t,i,r) {
        if(!this.deps.canInteractWithBoardUnit||this.deps.canInteractWithBoardUnit()){
            this.dismissedTipsOnTouchStart=this.deps.hideTips(r);
            var s=r.getUILocation();
            this.boardTouchStartUiPosition=new o(s.x,s.y,0),this.boardTouchMovedForTips=!1;
            var a=this.deps.getRuntimeUnit(t.uid,t);
            this.pendingBoardDragUnit={
                unit:a,node:i
            }
        }else this.resetTouchState()
    }
    onDragMove(t,i,o) {
        var r,s,a;
        if((!this.deps.canInteractWithBoardUnit||this.deps.canInteractWithBoardUnit())&&(this.updateTipsMoveState(o),this.boardTouchMovedForTips&&this.deps.hideTips(),this.boardTouchMovedForTips)){
            var n=this.deps.getRuntimeUnit(t.uid,t);
            if(!this.draggingBoardUnit){
                var e,d=(null==(e=this.pendingBoardDragUnit)?void 0:e.node)===i?this.pendingBoardDragUnit.unit:n;
                this.beginDrag(this.deps.getRuntimeUnit(d.uid,d),i)
            }var h=null!=(r=null==(s=this.draggingBoardUnit)?void 0:s.node)?r:i;
            this.setDragNodePositionFromTouch(h,o),this.deps.updateDragPath(this.deps.getDragPathTargetWorldPosition(h.worldPosition)),(null==(a=this.draggingBoardUnit)?void 0:a.sourceNode)===i&&(this.draggingBoardUnit.unit=n),this.moveCount+=1;
            var g=this.deps.getBoardView();
            "hero_char"!==n.unitClass?null==g||g.showAttackRangeAtWorldPosition(h.worldPosition,n.range,this.deps.getRangeBonus()):null==g||g.hideAttackRangeGuide(),this.deps.shouldLogDragMove(this.moveCount)&&this.deps.logDragLayer("move-"+this.moveCount,h,n)
        }
    }
    onDragEnd(t,i) {
        var o,r;
        if(this.deps.canInteractWithBoardUnit&&!this.deps.canInteractWithBoardUnit())return this.draggingBoardUnit=null,this.pendingBoardDragUnit=null,this.deps.hideDragPath(),this.deps.clearDragGuides(),void this.resetTouchState();
        var s=this.deps.getRuntimeUnit(t.uid,t),a=null!=(o=null==(r=this.draggingBoardUnit)?void 0:r.node)?o:i;
        return this.boardTouchMovedForTips?this.draggingBoardUnit?(this.deps.logDragLayer("end-before-resolve",a,s),this.deps.playPutonSfx(),this.resolveDrag(a,s),this.pendingBoardDragUnit=null,void this.resetTouchState()):(this.pendingBoardDragUnit=null,this.deps.clearDragGuides(),void this.resetTouchState()):(this.deps.hideDragPath(),this.deps.clearDragGuides(),this.deps.boardDragVisuals.cleanup(this.draggingBoardUnit,!0),this.draggingBoardUnit=null,this.pendingBoardDragUnit=null,this.dismissedTipsOnTouchStart||this.deps.showBoardUnitTips(s),void this.resetTouchState())
    }
    beginDrag(t,i) {
        var o;
        this.pendingBoardDragUnit=null;
        var r=this.deps.getBoardView();
        null==r||r.preparePlayerUnitForDrag(t,i);
        var s=null!=(o=this.deps.boardDragVisuals.create(i,t))?o:i;
        this.draggingBoardUnit={
            node:s,sourceNode:i,unit:t,sourceOpacity:this.deps.boardDragVisuals.getNodeOpacity(i)
        },s!==i&&this.deps.boardDragVisuals.setNodeOpacity(i,0),this.moveCount=0,this.deps.logDragLayer("start-before-top",s,t),this.deps.showBoardUnitDropGuides(t),"hero_char"!==t.unitClass&&(null==r||r.showAttackRangeAtCell(t.position,t.range,this.deps.getRangeBonus())),this.deps.boardDragVisuals.syncToSource(this.draggingBoardUnit,i),this.deps.boardDragVisuals.bringToTop(this.draggingBoardUnit),this.deps.showDragPath(i.worldPosition,this.deps.getDragPathTargetWorldPosition(s.worldPosition)),this.deps.logDragLayer("start-after-top",s,t)
    }
    resolveDrag(t,i) {
        var o=this.draggingBoardUnit;
        this.draggingBoardUnit=null,this.deps.hideDragPath(),this.deps.dragResolver.resolveBoardUnitDrag(o,t,i)
    }
    setDragNodePositionFromTouch(t,i) {
        var r=i.getUILocation();
        t.setWorldPosition(new o(r.x,r.y,0))
    }
    updateTipsMoveState(t) {
        if(this.boardTouchStartUiPosition&&!this.boardTouchMovedForTips){
            var i=t.getUILocation(),o=i.x-this.boardTouchStartUiPosition.x,s=i.y-this.boardTouchStartUiPosition.y;
            this.boardTouchMovedForTips=Math.sqrt(o*o+s*s)>r
        }
    }
    resetTouchState() {
        this.boardTouchStartUiPosition=null,this.boardTouchMovedForTips=!1,this.dismissedTipsOnTouchStart=!1
    }
}

const t = BattleBoardDragController;

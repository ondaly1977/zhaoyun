// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardGrassController.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Sprite, Node, UITransform } from 'cc';
import { BattleGridRules } from './BattleGridRules';

const t = cclegacy;
const r = Sprite;
const l = Node;
const s = UITransform;
const i = BattleGridRules;

export class BattleBoardGrassController {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.clearedGrassCells=new Set,this.deps=e
    }
    reset() {
        this.clearedGrassCells.clear()
    }
    isCleared(e) {
        return this.clearedGrassCells.has(i.key(e))
    }
    clearAtWorldPosition(e) {
        var t=this.getClearableCellAtWorldPosition(e);
        return!!t&&(this.clearAtCell(t),!0)
    }
    getClearableCellAtWorldPosition(e) {
        var t=this.getBoardCellAtWorldPosition(e);
        return t&&this.deps.isPlayerSideCell(t)&&this.isClearableGrassCell(t)?t:null
    }
    playHorizontalErase(e,t) {
        var s,a=this.deps.getBoardRoot(),n=this.deps.getLayout();
        if(!(a&&n&&this.areTileFramesReady()&&this.isClearableGrassCell(e)))return!1;
        this.clearedGrassCells.add(i.key(e));
        var o=a.getChildByName("Cell_"+e.x+"_"+e.y);
        if(!o)return null==t||t(),!0;
        var d=o.getChildByName("OverlayTile"),u=null==d?void 0:d.getComponent(r),h=null!=(s=null==u?void 0:u.spriteFrame)?s:this.deps.getGrassTileSpriteFrame();
        null==d||d.removeFromParent(),null==d||d.destroy();
        var p=this.deps.getEmptyTileSpriteFrame(e);
        if(p){
            var C=this.deps.createTileSpriteNode("OverlayTile",p);
            o.addChild(C),C.setSiblingIndex(1)
        }if(!h)return null==t||t(),!0;
        var c=new l("GrassZigzagErase");
        return this.deps.ensureTransform(c,n.cellWidth,n.cellHeight),o.addChild(c),c.setSiblingIndex(this.deps.getNodeChildCount(o)-1),this.deps.eraseAnimator.play(c,h,t),!0
    }
    clearAtCell(e) {
        var t=this.deps.getBoardRoot();
        if(!t||!this.areTileFramesReady()||!this.isClearableGrassCell(e))return!1;
        this.clearedGrassCells.add(i.key(e));
        var r=t.getChildByName("Cell_"+e.x+"_"+e.y);
        if(!r)return!0;
        var l=r.getChildByName("GrassZigzagErase");
        null==l||l.removeFromParent(),null==l||l.destroy();
        var s=r.getChildByName("OverlayTile");
        null==s||s.removeFromParent(),null==s||s.destroy();
        var a=this.deps.getEmptyTileSpriteFrame(e);
        return a&&r.addChild(this.deps.createTileSpriteNode("OverlayTile",a)),!0
    }
    getClearableCells() {
        var e=this.deps.getMap();
        if(!e)return[];
        for(var t=[],r=0; r<e.height;
        r+=1)for(var l=0; l<e.width;
        l+=1){
            var s={
                x:l,y:r
            };
            this.deps.isPlayerSideCell(s)&&this.isClearableGrassCell(s)&&t.push(s)
        }return t
    }
    getBuildableCellAtWorldPosition(e) {
        var t=this.getBoardCellAtWorldPosition(e);
        return t&&this.deps.isPlayerSideCell(t)&&"starting_empty"===this.deps.getCellVisualType(t)?t:null
    }
    getBoardCellAtWorldPosition(e) {
        var t,r=this.deps.getBoardRoot();
        if(!r||!this.deps.getLayout()||!this.deps.getMap())return null;
        var l=null==(t=r.getComponent(s))?void 0:t.convertToNodeSpaceAR(e);
        return l?this.deps.getCellFromLocalPosition(l):null
    }
    isClearableGrassCell(e) {
        var t=this.deps.getCellVisualType(e);
        return"blocked"===t||!this.isCleared(e)&&("player_area"===t||"enemy_area"===t)
    }
    areTileFramesReady() {
        return!!this.deps.getEmptyTileSpriteFrame({
            x:0,y:0
        })&&!!this.deps.getEnemyEmptyTileSpriteFrame()
    }
}

const e = BattleBoardGrassController;

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardTileAssets.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { BattleAssetPaths } from './BattleAssetPaths';
import { ResourceLoadCache } from './ResourceLoadCache';

const i = createForOfIteratorHelperLoose;
const t = cclegacy;
const r = BattleAssetPaths;
const a = ResourceLoadCache;

var l = ["textures/battle/board/tile_ground_01/spriteFrame","textures/battle/board/tile_ground_02/spriteFrame","textures/battle/board/tile_ground_03/spriteFrame","textures/battle/board/tile_ground_04/spriteFrame","textures/battle/board/tile_ground_05/spriteFrame","textures/battle/board/tile_ground_06/spriteFrame","textures/battle/board/tile_ground_07/spriteFrame","textures/battle/board/tile_ground_08/spriteFrame","textures/battle/board/tile_ground_09/spriteFrame","textures/battle/board/tile_ground_10/spriteFrame","textures/battle/board/tile_ground_11/spriteFrame","textures/battle/board/tile_ground_12/spriteFrame","textures/battle/board/tile_ground_13/spriteFrame"];

export class BattleBoardTileAssets {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.baseTileSpriteFrame=null,this.grassTileSpriteFrame=null,this.emptyTileSpriteFrame=null,this.enemyEmptyTileSpriteFrame=null,this.cellChangeTileSpriteFrame=null,this.addTileSpriteFrame=null,this.blueTileSpriteFrame=null,this.purpleTileSpriteFrame=null,this.yellowTileSpriteFrame=null,this.gengTileSpriteFrame=null,this.orangeTileSpriteFrame=null,this.goldTileSpriteFrame=null,this.enemyAreaTileSpriteFrame=null,this.boardTileSpritesLoading=!1,this.cellChangeTileSpriteLoading=!1,this.addTileSpriteLoading=!1,this.blueTileSpriteLoading=!1,this.purpleTileSpriteLoading=!1,this.orangeTileSpriteLoading=!1,this.yellowTileSpriteLoading=!1,this.gengTileSpriteLoading=!1,this.goldTileSpriteLoading=!1,this.spriteLoadedCallbacks=new Map,this.disposed=!1,this.selectedBoardTileVariantPath=l[0],this.boardTileVariantVersion=0
    }
    dispose() {
        this.disposed=!0,this.spriteLoadedCallbacks.clear()
    }
    chooseRandomBoardTileVariant() {
        var e=Math.floor(Math.random()*l.length);
        this.setBoardTileVariantPath(l[e])
    }
    useHuaguoshanBoardTile() {
        this.setBoardTileVariantPath("textures/battle/board/tile_ground_hgs/spriteFrame")
    }
    setBoardTileVariantPath(e) {
        this.selectedBoardTileVariantPath!==e&&(this.selectedBoardTileVariantPath=e,this.boardTileVariantVersion+=1,this.baseTileSpriteFrame=null,this.grassTileSpriteFrame=null,this.enemyAreaTileSpriteFrame=null,this.boardTileSpritesLoading=!1)
    }
    ensureAddTileSpriteFrame(e) {
        this.ensureSpriteFrame("add tile sprite",r.board.addTile,"addTileSpriteFrame","addTileSpriteLoading",e)
    }
    ensureCellChangeTileSpriteFrame(e) {
        this.ensureSpriteFrame("cell change tile sprite","textures/battle/board/tile_black/spriteFrame","cellChangeTileSpriteFrame","cellChangeTileSpriteLoading",e)
    }
    ensureOrangeTileSpriteFrame(e) {
        this.ensureSpriteFrame("orange tile sprite",r.board.orangeTile,"orangeTileSpriteFrame","orangeTileSpriteLoading",e)
    }
    ensureYellowTileSpriteFrame(e) {
        this.ensureSpriteFrame("yellow tile sprite",r.board.yellowTile,"yellowTileSpriteFrame","yellowTileSpriteLoading",e)
    }
    ensureHeroComposeFrameSpriteFrame(e,i) {
        var t=this;
        "tile_blue"!==e?"tile_purple"!==e?"tile_yellow"!==e&&"tile_orange"!==e?"tile_geng"!==e?"tile_gold"!==e?this.ensureOrangeTileSpriteFrame(i):this.ensureSpriteFrame("gold tile sprite",r.board.goldTile,"goldTileSpriteFrame","goldTileSpriteLoading",(function(){
            t.applyGoldTileInsets(),i()
        })):this.ensureSpriteFrame("geng tile sprite",r.board.gengTile,"gengTileSpriteFrame","gengTileSpriteLoading",i):this.ensureYellowTileSpriteFrame(i):this.ensureSpriteFrame("purple tile sprite",r.board.purpleTile,"purpleTileSpriteFrame","purpleTileSpriteLoading",i):this.ensureSpriteFrame("blue tile sprite",r.board.blueTile,"blueTileSpriteFrame","blueTileSpriteLoading",i)
    }
    getHeroComposeFrameSpriteFrame(e) {
        return"tile_blue"===e?this.blueTileSpriteFrame:"tile_purple"===e?this.purpleTileSpriteFrame:"tile_yellow"===e||"tile_orange"===e?this.yellowTileSpriteFrame:"tile_geng"===e?this.gengTileSpriteFrame:"tile_gold"===e?(this.applyGoldTileInsets(),this.goldTileSpriteFrame):this.orangeTileSpriteFrame
    }
    ensureBoardTileSpriteFrames(e) {
        var i=this;
        if(!this.disposed){
            var t="boardTileSpriteFrames";
            if(this.areBoardTileSpriteFramesReady())e();
            else if(this.addSpriteLoadedCallback(t,e),!this.boardTileSpritesLoading){
                this.boardTileSpritesLoading=!0;
                var r=this.boardTileVariantVersion,a=5,l=function(){
                    r===i.boardTileVariantVersion&&((a-=1)>0||(i.boardTileSpritesLoading=!1,i.flushSpriteLoadedCallbacks(t)))
                },s=this.getBoardTileVariantPath();
                this.loadBoardTileSpriteFrame("textures/battle/board/tile_01/spriteFrame",(function(e){
                    r===i.boardTileVariantVersion&&(i.baseTileSpriteFrame=e,l())
                })),this.loadBoardTileSpriteFrame(s,(function(e){
                    r===i.boardTileVariantVersion&&(i.grassTileSpriteFrame=e,l())
                })),this.loadBoardTileSpriteFrame(s,(function(e){
                    r===i.boardTileVariantVersion&&(i.enemyAreaTileSpriteFrame=e,l())
                })),this.loadBoardTileSpriteFrame("textures/battle/board/tile_empty/spriteFrame",(function(e){
                    r===i.boardTileVariantVersion&&(i.emptyTileSpriteFrame=e,l())
                })),this.loadBoardTileSpriteFrame("textures/battle/board/tile_enemy_empty/spriteFrame",(function(e){
                    r===i.boardTileVariantVersion&&(i.enemyEmptyTileSpriteFrame=e,l())
                }))
            }
        }
    }
    areBoardTileSpriteFramesReady() {
        return!!(this.baseTileSpriteFrame&&this.grassTileSpriteFrame&&this.enemyAreaTileSpriteFrame&&this.emptyTileSpriteFrame&&this.enemyEmptyTileSpriteFrame)
    }
    getBoardTileVariantPath() {
        return this.selectedBoardTileVariantPath
    }
    ensureSpriteFrame(e,i,t,r,l) {
        var s=this;
        if(!this.disposed){
            var o=this;
            o[t]?l():(this.addSpriteLoadedCallback(t,l),o[r]||(o[r]=!0,a.loadSpriteFrame(i,(function(a,l){
                if(!s.disposed){
                    if(o[r]=!1,a||!l)return console.warn("[BattleBoardTileAssets] Failed to load "+e+": "+i,a),void s.spriteLoadedCallbacks.delete(t);
                    o[t]=l,s.flushSpriteLoadedCallbacks(t)
                }
            }))))
        }
    }
    addSpriteLoadedCallback(e,i) {
        var t,r=null!=(t=this.spriteLoadedCallbacks.get(e))?t:[];
        r.push(i),this.spriteLoadedCallbacks.set(e,r)
    }
    flushSpriteLoadedCallbacks(e) {
        var t;
        if(!this.disposed){
            var r=null!=(t=this.spriteLoadedCallbacks.get(e))?t:[];
            this.spriteLoadedCallbacks.delete(e);
            for(var a,l=i(r); !(a=l()).done;
            ){
                (0,a.value)()
            }
        }
    }
    applyGoldTileInsets() {
        var e=this.goldTileSpriteFrame;
        e&&(e.insetTop=20,e.insetBottom=20,e.insetLeft=20,e.insetRight=20)
    }
    loadBoardTileSpriteFrame(e,i) {
        var t=this;
        a.loadSpriteFrame(e,(function(r,a){
            t.disposed||(!r&&a?i(a):console.warn("[BattleBoardTileAssets] Failed to load board tile sprite: "+e,r))
        }))
    }
}

const e = BattleBoardTileAssets;

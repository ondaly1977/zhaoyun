// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattlePageAssets.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, SpriteFrame, Rect, Size } from 'cc';
import { BattleAssetPaths } from './BattleAssetPaths';
import { getBasicUnitBaseSpritePath } from './BattleUnitLevelVisuals';
import { ResourceLoadCache } from './ResourceLoadCache';

const e = createForOfIteratorHelperLoose;
const t = cclegacy;
const r = SpriteFrame;
const s = Rect;
const i = Size;
const n = BattleAssetPaths;
const o = getBasicUnitBaseSpritePath;
const d = ResourceLoadCache;

export class BattlePageAssets {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.handUnitSpriteFrames=new Map,this.handUnitAnimationFrames=new Map,this.handUnitFallbackSpriteFrame=null,this.handBowArrowSpriteFrame=null,this.handDropGuideSpriteFrame=null,this.summonButtonGraySpriteFrame=null,this.summonButtonFillSpriteFrame=null,this.summonLotsSpriteFrame=null,this.summonSmokeSpriteFrame=null,this.handMergeArrowFrames=[],this.handMergeArrowSpriteFrame=null,this.handDragPathLineSpriteFrame=null,this.handDragPathArrowSpriteFrame=null,this.handDragPathTargetSpriteFrame=null,this.summonSmokeFrames=[],this.handBowArrowSpriteLoading=!1,this.handUnitFallbackSpriteLoading=!1,this.handDropGuideSpriteLoading=!1,this.summonButtonSpritesLoading=!1,this.summonLotsSpriteLoading=!1,this.summonSmokeSpriteLoading=!1,this.handMergeArrowFramesLoading=!1,this.handMergeArrowSpriteLoading=!1,this.handDragPathSpriteLoading=!1,this.handUnitLoadedCallbacks=new Map,this.handUnitFallbackLoadedCallbacks=[],this.handBowArrowLoadedCallbacks=[],this.handDropGuideLoadedCallbacks=[],this.summonButtonLoadedCallbacks=[],this.summonLotsLoadedCallbacks=[],this.summonSmokeLoadedCallbacks=[],this.handMergeArrowFramesLoadedCallbacks=[],this.handMergeArrowLoadedCallbacks=[],this.handDragPathLoadedCallbacks=[],this.disposed=!1
    }
    dispose() {
        this.disposed=!0,this.handUnitLoadedCallbacks.clear(),this.handUnitFallbackLoadedCallbacks.splice(0,this.handUnitFallbackLoadedCallbacks.length),this.handBowArrowLoadedCallbacks.splice(0,this.handBowArrowLoadedCallbacks.length),this.handDropGuideLoadedCallbacks.splice(0,this.handDropGuideLoadedCallbacks.length),this.summonButtonLoadedCallbacks.splice(0,this.summonButtonLoadedCallbacks.length),this.summonLotsLoadedCallbacks.splice(0,this.summonLotsLoadedCallbacks.length),this.summonSmokeLoadedCallbacks.splice(0,this.summonSmokeLoadedCallbacks.length),this.handMergeArrowFramesLoadedCallbacks.splice(0,this.handMergeArrowFramesLoadedCallbacks.length),this.handMergeArrowLoadedCallbacks.splice(0,this.handMergeArrowLoadedCallbacks.length),this.handDragPathLoadedCallbacks.splice(0,this.handDragPathLoadedCallbacks.length)
    }
    loadHandUnitSpriteFrame(a,e) {
        var t=this;
        if(!this.disposed){
            var r=this.handUnitSpriteFrames.get(a.spritePath);
            if(r)e(r);
            else{
                var s=this.handUnitLoadedCallbacks.get(a.spritePath);
                s?s.push(e):(this.handUnitLoadedCallbacks.set(a.spritePath,[e]),d.loadSpriteFrame(a.spritePath,(function(e,r){
                    if(!t.disposed){
                        if(e||!r){
                            console.warn("[BattlePageAssets] Failed to load hand unit sprite: "+a.spritePath,e);
                            var s=o(a.type);
                            return s&&s!==a.spritePath?void d.loadSpriteFrame(s,(function(e,r){
                                if(!t.disposed)return e||!r?(console.warn("[BattlePageAssets] Failed to load hand unit base sprite: "+s,e),void t.loadHandUnitFallbackSpriteFrame((function(e){
                                    t.flushHandUnitLoadedCallbacks(a.spritePath,e)
                                }))):void t.flushHandUnitLoadedCallbacks(a.spritePath,r)
                            })):void t.loadHandUnitFallbackSpriteFrame((function(e){
                                t.flushHandUnitLoadedCallbacks(a.spritePath,e)
                            }))
                        }var i=t.resolveHandUnitPrimarySpriteFrame(a,r);
                        t.handUnitSpriteFrames.set(a.spritePath,i),t.flushHandUnitLoadedCallbacks(a.spritePath,i)
                    }
                })))
            }
        }
    }
    getHandUnitAnimationFrames(a) {
        var e;
        return a.spriteSheetColumns&&a.spriteSheetRows&&null!=(e=this.handUnitAnimationFrames.get(a.spritePath))?e:[]
    }
    resolveHandUnitPrimarySpriteFrame(a,e) {
        var t,r,s,i=Math.max(0,Math.floor(null!=(t=a.spriteSheetColumns)?t:0)),n=Math.max(0,Math.floor(null!=(r=a.spriteSheetRows)?r:0));
        if(i<=0||n<=0)return this.handUnitAnimationFrames.delete(a.spritePath),e;
        var o=this.createFullGridSequenceFrames(e,i,n);
        return 0===o.length?(this.handUnitAnimationFrames.delete(a.spritePath),e):(this.handUnitAnimationFrames.set(a.spritePath,o),null!=(s=o[0])?s:e)
    }
    flushHandUnitLoadedCallbacks(a,t) {
        var r,s=null!=(r=this.handUnitLoadedCallbacks.get(a))?r:[];
        this.handUnitLoadedCallbacks.delete(a);
        for(var i,n=e(s); !(i=n()).done;
        ){
            (0,i.value)(t)
        }
    }
    loadHandUnitFallbackSpriteFrame(a) {
        var t=this;
        this.disposed||(this.handUnitFallbackSpriteFrame?a(this.handUnitFallbackSpriteFrame):(this.handUnitFallbackLoadedCallbacks.push(a),this.handUnitFallbackSpriteLoading||(this.handUnitFallbackSpriteLoading=!0,d.loadSpriteFrame(n.board.emptyTile,(function(a,r){
            if(!t.disposed){
                if(t.handUnitFallbackSpriteLoading=!1,a||!r)return console.warn("[BattlePageAssets] Failed to load hand unit fallback sprite: "+n.board.emptyTile,a),void t.handUnitFallbackLoadedCallbacks.splice(0,t.handUnitFallbackLoadedCallbacks.length);
                t.handUnitFallbackSpriteFrame=r;
                for(var s,i=t.handUnitFallbackLoadedCallbacks.splice(0,t.handUnitFallbackLoadedCallbacks.length),o=e(i); !(s=o()).done;
                ){
                    (0,s.value)(r)
                }
            }
        })))))
    }
    ensureHandBowArrowSpriteFrame(a) {
        var e=this;
        this.disposed||(this.handBowArrowSpriteFrame?a():(this.handBowArrowLoadedCallbacks.push(a),this.handBowArrowSpriteLoading||(this.handBowArrowSpriteLoading=!0,d.loadSpriteFrame(n.units.bowArrow,(function(a,t){
            if(!e.disposed){
                if(e.handBowArrowSpriteLoading=!1,a||!t)return console.warn("[BattlePageAssets] Failed to load hand bow arrow sprite: "+n.units.bowArrow,a),void e.handBowArrowLoadedCallbacks.splice(0,e.handBowArrowLoadedCallbacks.length);
                e.handBowArrowSpriteFrame=t,e.flushCallbacks(e.handBowArrowLoadedCallbacks)
            }
        })))))
    }
    ensureHandDropGuideSpriteFrame(a) {
        var e=this;
        this.disposed||(this.handDropGuideSpriteFrame?a():(this.handDropGuideLoadedCallbacks.push(a),this.handDropGuideSpriteLoading||(this.handDropGuideSpriteLoading=!0,d.loadSpriteFrame(n.board.addTile,(function(a,t){
            if(!e.disposed){
                if(e.handDropGuideSpriteLoading=!1,a||!t)return console.warn("[BattlePageAssets] Failed to load hand drop guide sprite: "+n.board.addTile,a),void e.handDropGuideLoadedCallbacks.splice(0,e.handDropGuideLoadedCallbacks.length);
                e.handDropGuideSpriteFrame=t,e.flushCallbacks(e.handDropGuideLoadedCallbacks)
            }
        })))))
    }
    ensureSummonButtonSpriteFrames(a) {
        var e=this;
        this.disposed||(this.summonButtonGraySpriteFrame&&this.summonButtonFillSpriteFrame?a():(this.summonButtonLoadedCallbacks.push(a),this.summonButtonSpritesLoading||(this.summonButtonSpritesLoading=!0,d.loadSpriteFrame(n.ui.summonButtonGray,(function(a,t){
            if(!e.disposed)return a||!t?(console.warn("[BattlePageAssets] Failed to load summon gray button sprite",a),e.summonButtonSpritesLoading=!1,void e.summonButtonLoadedCallbacks.splice(0,e.summonButtonLoadedCallbacks.length)):void d.loadSpriteFrame(n.ui.summonButtonFill,(function(a,r){
                if(!e.disposed){
                    if(e.summonButtonSpritesLoading=!1,a||!r)return console.warn("[BattlePageAssets] Failed to load summon fill button sprite",a),void e.summonButtonLoadedCallbacks.splice(0,e.summonButtonLoadedCallbacks.length);
                    e.summonButtonGraySpriteFrame=t,e.summonButtonFillSpriteFrame=r,e.flushCallbacks(e.summonButtonLoadedCallbacks)
                }
            }))
        })))))
    }
    ensureSummonLotsSpriteFrame(a) {
        var e=this;
        this.disposed||(this.summonLotsSpriteFrame?a():(this.summonLotsLoadedCallbacks.push(a),this.summonLotsSpriteLoading||(this.summonLotsSpriteLoading=!0,d.loadSpriteFrame("textures/battle/effects/lots/spriteFrame",(function(a,t){
            e.disposed||(e.summonLotsSpriteLoading=!1,!a&&t?(e.summonLotsSpriteFrame=t,e.flushCallbacks(e.summonLotsLoadedCallbacks)):console.warn("[BattlePageAssets] Failed to load summon lots sprite",a))
        })))))
    }
    ensureSummonSmokeFrames(a) {
        var e=this;
        this.disposed||(this.summonSmokeFrames.length>0?a():(this.summonSmokeLoadedCallbacks.push(a),this.summonSmokeSpriteLoading||(this.summonSmokeSpriteLoading=!0,d.loadSpriteFrame("textures/battle/effects/effect_smoke/spriteFrame",(function(a,t){
            e.disposed||(e.summonSmokeSpriteLoading=!1,!a&&t?(e.summonSmokeSpriteFrame=t,e.summonSmokeFrames=e.createFullGridSequenceFrames(t,4,4),e.flushCallbacks(e.summonSmokeLoadedCallbacks)):console.warn("[BattlePageAssets] Failed to load summon smoke sprite",a))
        })))))
    }
    ensureHandMergeArrowSpriteFrame(a) {
        var e=this;
        this.disposed||(this.handMergeArrowSpriteFrame?a():(this.handMergeArrowLoadedCallbacks.push(a),this.handMergeArrowSpriteLoading||(this.handMergeArrowSpriteLoading=!0,d.loadSpriteFrame(n.effects.handMergeArrow,(function(a,t){
            if(!e.disposed){
                if(e.handMergeArrowSpriteLoading=!1,a||!t)return console.warn("[BattlePageAssets] Failed to load hand merge arrow sprite: "+n.effects.handMergeArrow,a),void e.handMergeArrowLoadedCallbacks.splice(0,e.handMergeArrowLoadedCallbacks.length);
                e.handMergeArrowSpriteFrame=t,e.flushCallbacks(e.handMergeArrowLoadedCallbacks)
            }
        })))))
    }
    ensureHandMergeArrowFrames(a) {
        var e=this;
        this.disposed||(this.handMergeArrowFrames.length>0?a():(this.handMergeArrowFramesLoadedCallbacks.push(a),this.handMergeArrowFramesLoading||(this.handMergeArrowFramesLoading=!0,d.loadSpriteFrame(n.effects.handMergeArrow,(function(a,t){
            if(!e.disposed){
                if(e.handMergeArrowFramesLoading=!1,a||!t)return console.warn("[BattlePageAssets] Failed to load hand merge arrow sprite: "+n.effects.handMergeArrow,a),void e.handMergeArrowFramesLoadedCallbacks.splice(0,e.handMergeArrowFramesLoadedCallbacks.length);
                e.handMergeArrowFrames=e.createFullGridSequenceFrames(t,4,4),e.flushCallbacks(e.handMergeArrowFramesLoadedCallbacks)
            }
        })))))
    }
    ensureHandDragPathSpriteFrames(a) {
        var e=this;
        this.disposed||(this.handDragPathLineSpriteFrame&&this.handDragPathArrowSpriteFrame&&this.handDragPathTargetSpriteFrame?a():(this.handDragPathLoadedCallbacks.push(a),this.handDragPathSpriteLoading||(this.handDragPathSpriteLoading=!0,d.loadSpriteFrame(n.ui.handDragPathLine,(function(a,t){
            if(!e.disposed)return a||!t?(console.warn("[BattlePageAssets] Failed to load hand drag path line sprite: "+n.ui.handDragPathLine,a),e.handDragPathSpriteLoading=!1,void e.handDragPathLoadedCallbacks.splice(0,e.handDragPathLoadedCallbacks.length)):void d.loadSpriteFrame(n.ui.handDragPathArrow,(function(a,r){
                if(!e.disposed)return a||!r?(console.warn("[BattlePageAssets] Failed to load hand drag path arrow sprite: "+n.ui.handDragPathArrow,a),e.handDragPathSpriteLoading=!1,void e.handDragPathLoadedCallbacks.splice(0,e.handDragPathLoadedCallbacks.length)):void d.loadSpriteFrame(n.ui.handDragPathTarget,(function(a,s){
                    if(!e.disposed){
                        if(e.handDragPathSpriteLoading=!1,a||!s)return console.warn("[BattlePageAssets] Failed to load hand drag path target sprite: "+n.ui.handDragPathTarget,a),void e.handDragPathLoadedCallbacks.splice(0,e.handDragPathLoadedCallbacks.length);
                        e.handDragPathLineSpriteFrame=t,e.handDragPathArrowSpriteFrame=r,e.handDragPathTargetSpriteFrame=s,e.flushCallbacks(e.handDragPathLoadedCallbacks)
                    }
                }))
            }))
        })))))
    }
    flushCallbacks(a) {
        if(this.disposed)a.splice(0,a.length);
        else for(var t,r=a.splice(0,a.length),s=e(r); !(t=s()).done;
        ){
            (0,t.value)()
        }
    }
    createFullGridSequenceFrames(a,e,t) {
        var n,o,d=[];
        if(e<=0||t<=0)return d;
        for(var l=((null==(n=a.texture)?void 0:n.width)||a.originalSize.width||a.rect.width)/e,h=((null==(o=a.texture)?void 0:o.height)||a.originalSize.height||a.rect.height)/t,u=0; u<t;
        u++)for(var m=0; m<e;
        m++){
            var p=new r;
            p.texture=a.texture,p.rect=new s(m*l,u*h,l,h),p.originalSize=new i(l,h),p.packable=!1,d.push(p)
        }return d
    }
}

const a = BattlePageAssets;

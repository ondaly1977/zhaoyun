// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleFirstTutorialController.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy, Color, tween, Node, Vec3, Graphics, Button, Label, UIOpacity, isValid, Sprite, Tween, UITransform } from 'cc';
import { safeOff } from './NodeChildren';
import { ResourceLoadCache } from './ResourceLoadCache';
import { BattleGridRules } from './BattleGridRules';
import { BattleAssetPaths } from './BattleAssetPaths';
import { FIRST_BATTLE_TUTORIAL_SHOVEL_SLOT_INDEX, DIRECT_PLAY_FIRST_BATTLE_TUTORIAL_FIRST_HAND_UNIT_IDS, FIRST_BATTLE_TUTORIAL_FIRST_HAND_UNIT_IDS, FIRST_BATTLE_TUTORIAL_WU_SLOT_INDEX, FIRST_BATTLE_TUTORIAL_WU_UNIT_ID, FIRST_BATTLE_TUTORIAL_KONG_SLOT_INDEX, FIRST_BATTLE_TUTORIAL_KONG_UNIT_ID, FIRST_BATTLE_TUTORIAL_SHOVEL_UNIT_ID, FIRST_BATTLE_TUTORIAL_PLACE_SLOT_INDEX, FIRST_BATTLE_TUTORIAL_PLACE_UNIT_ID } from './BattleFirstTutorialService';

const e = createForOfIteratorHelperLoose;
const i = extendsHelper;
const o = cclegacy;
const s = Color;
const n = tween;
const r = Node;
const a = Vec3;
const l = Graphics;
const h = Button;
const d = Label;
const u = UIOpacity;
const p = isValid;
const c = Sprite;
const g = Tween;
const S = UITransform;
const v = safeOff;
const w = ResourceLoadCache;
const T = BattleGridRules;
const f = BattleAssetPaths;
const m = FIRST_BATTLE_TUTORIAL_SHOVEL_SLOT_INDEX;
const F = DIRECT_PLAY_FIRST_BATTLE_TUTORIAL_FIRST_HAND_UNIT_IDS;
const P = FIRST_BATTLE_TUTORIAL_FIRST_HAND_UNIT_IDS;
const C = FIRST_BATTLE_TUTORIAL_WU_SLOT_INDEX;
const y = FIRST_BATTLE_TUTORIAL_WU_UNIT_ID;
const R = FIRST_BATTLE_TUTORIAL_KONG_SLOT_INDEX;
const I = FIRST_BATTLE_TUTORIAL_KONG_UNIT_ID;
const L = FIRST_BATTLE_TUTORIAL_SHOVEL_UNIT_ID;
const A = FIRST_BATTLE_TUTORIAL_PLACE_SLOT_INDEX;
const k = FIRST_BATTLE_TUTORIAL_PLACE_UNIT_ID;

var B = "textures/ui/common/hand/spriteFrame";
var _ = A;
var x = k;
var N = "summon_first";
var D = "place_first";
var M = "merge_hand";
var H = "compose_wukong";
var O = "shovel_clear";
var E = new s(255,213,74,255);
var b = new s(33,29,24,218);
var W = new s(255,255,255,255);

export class BattleFirstTutorialController {
    [key: string]: any;
    static [key: string]: any;
    constructor(t,e) {
        void 0===e&&(e="standard"),this.root=null,this.focusRoot=null,this.fingerRoot=null,this.dragLine=null,this.skipButton=null,this.step="inactive",this.layout=null,this.boardMergeTarget=null,this.lastReminderAtMs=0,this.nextStepReadyAtMs=0,this.shovelSlotIndex=m,this.dragPathLineSpriteFrame=null,this.dragPathArrowSpriteFrame=null,this.dragPathTargetSpriteFrame=null,this.dragPathSpriteLoading=!1,this.dragPathLoadedCallbacks=[],this.reportedAnalyticsStepKeys=new Set,this.deps=t,this.flow=e
    }
    start(t) {
        this.reportedAnalyticsStepKeys.clear(),this.layout=this.cloneLayout(t),this.boardMergeTarget=null,this.nextStepReadyAtMs=0,this.shovelSlotIndex=m,this.step="summonFirst",this.ensureRoot(),this.showSummonStep(),this.trackTutorialStep(N,1,"show"),this.deps.ensureSummonReady()
    }
    update() {
        if("waitingFirstCard"!==this.step)"waitingBoardMerge"!==this.step?"waitingWu"!==this.step?"waitingKong"!==this.step?"waitingShovel"===this.step&&this.isNextStepReady()&&this.tryShowShovelStep():this.tryShowKongStep():this.tryShowWuStep():this.isNextStepReady()&&this.tryShowBoardMergeStep();
        else{
            var t=this.getTutorialHandNode();
            null!=t&&t.isValid&&(this.step="placeFirst",this.showPlaceStep())
        }
    }
    dispose() {
        this.step="inactive",this.layout=null,this.nextStepReadyAtMs=0,this.destroyRoot()
    }
    isActive() {
        return"inactive"!==this.step&&"completed"!==this.step
    }
    canClickSummon() {
        return"summonFirst"===this.step
    }
    getCurrentAnalyticsStep() {
        return"summonFirst"===this.step?{
            step:N,stepIndex:1
        }:"waitingFirstCard"===this.step||"placeFirst"===this.step?{
            step:D,stepIndex:2
        }:"waitingBoardMerge"===this.step||"mergeHand"===this.step?{
            step:M,stepIndex:3
        }:"waitingWu"===this.step||"placeWu"===this.step||"waitingKong"===this.step||"placeKong"===this.step?{
            step:H,stepIndex:4
        }:"waitingShovel"===this.step||"shovelClear"===this.step?{
            step:O,stepIndex:5
        }:{
            step:this.step,stepIndex:0
        }
    }
    shouldUseFreeSummon() {
        return"summonFirst"===this.step
    }
    getForcedHandUnits() {
        return"summonFirst"===this.step?("directPlay"===this.flow?F:P).map((function(t,e){
            return{
                slotIndex:e,unitId:t
            }
        })):[]
    }
    canInteractWithHandUnit(t,e) {
        return!this.isActive()||"waitingFirstCard"!==this.step&&"waitingBoardMerge"!==this.step&&"waitingWu"!==this.step&&"waitingKong"!==this.step&&("placeFirst"===this.step?e===_&&t.id===x:"mergeHand"===this.step?(null==(i=this.boardMergeTarget)?void 0:i.sourceSlotIndex)===e:"placeWu"===this.step?e===C&&t.id===y:"placeKong"===this.step?e===R&&t.id===I:"waitingShovel"!==this.step&&"shovelClear"!==this.step||t.id===L);
        var i
    }
    canResolveHandUnitDrag(t) {
        var e;
        if(!this.isActive()||null==t||null==(e=t.node)||!e.isValid)return!0;
        if(!this.canInteractWithHandUnit(t.unit,t.slotIndex))return!1;
        if("placeFirst"===this.step){
            var i,o,s=null!=(i=null==(o=this.layout)?void 0:o.bow)?i:null,n=this.deps.getBoardCellAtWorldPosition(t.node.worldPosition);
            return!!s&&!!n&&T.sameCell(s,n)
        }if("mergeHand"===this.step){
            var r=this.deps.getBoardCellAtWorldPosition(t.node.worldPosition);
            return!!r&&this.isExpectedBoardMergeDrop(t.slotIndex,r)
        }if("placeWu"===this.step){
            var a,l,h=this.deps.getBoardCellAtWorldPosition(t.node.worldPosition);
            return!!h&&this.isExpectedHandPlacementDrop(t.slotIndex,C,h,null!=(a=null==(l=this.layout)?void 0:l.wu)?a:null)
        }if("placeKong"===this.step){
            var d,u,p=this.deps.getBoardCellAtWorldPosition(t.node.worldPosition);
            return!!p&&this.isExpectedHandPlacementDrop(t.slotIndex,R,p,null!=(d=null==(u=this.layout)?void 0:u.kong)?d:null)
        }if("waitingShovel"===this.step||"shovelClear"===this.step){
            var c=this.deps.getClearableGrassCellAtWorldPosition(t.node.worldPosition);
            return!!c&&t.unit.id===L&&this.isLayoutCell("shovel",c)
        }return!0
    }
    canInteractWithBoardUnit() {
        return!this.isBlockingInteractionStep()
    }
    onSummonAccepted() {
        if("summonFirst"===this.step)return this.trackTutorialStep(N,1,"complete"),this.step="waitingFirstCard",void this.clearActionVisuals()
    }
    onHandUnitPlaced(t,e,i) {
        return"placeFirst"===this.step&&t.configId===x&&i===_&&this.isLayoutCell("bow",e)?(this.trackTutorialStep(D,2,"complete"),this.step="waitingBoardMerge",this.nextStepReadyAtMs=Date.now()+700,this.clearActionVisuals(),void this.deps.onFirstBowPlaced()):"placeWu"===this.step&&t.configId===y&&i===C&&this.isLayoutCell("wu",e)?(this.step="waitingKong",void this.clearActionVisuals()):void("placeKong"===this.step&&t.configId===I&&i===R&&this.isLayoutCell("kong",e)&&(this.trackTutorialStep(H,4,"complete"),this.step="waitingShovel",this.nextStepReadyAtMs=Date.now()+650,this.clearActionVisuals()))
    }
    onHandUnitMergedIntoBoard(t,e) {
        "mergeHand"===this.step&&this.isExpectedBoardMergeDrop(t,e)&&(this.trackTutorialStep(M,3,"complete"),this.boardMergeTarget=null,this.clearActionVisuals(),"directPlay"===this.flow?(this.step="waitingShovel",this.nextStepReadyAtMs=Date.now()+650):this.step="waitingWu")
    }
    remindCurrentStep() {
        var t=Date.now();
        if(!(t-this.lastReminderAtMs<450))if(this.lastReminderAtMs=t,"summonFirst"===this.step)this.showSummonStep();
        else if("placeFirst"===this.step)this.showPlaceStep();
        else if("waitingBoardMerge"===this.step)this.isNextStepReady()&&this.tryShowBoardMergeStep();
        else if("mergeHand"===this.step)this.showBoardMergeStep();
        else if("waitingWu"===this.step)this.tryShowWuStep();
        else if("placeWu"===this.step){
            var e,i;
            this.showHeroCharPlacementStep(C,null!=(e=null==(i=this.layout)?void 0:i.wu)?e:null)
        }else if("waitingKong"===this.step)this.tryShowKongStep();
        else if("placeKong"===this.step){
            var o,s;
            this.showHeroCharPlacementStep(R,null!=(o=null==(s=this.layout)?void 0:s.kong)?o:null)
        }else"waitingShovel"===this.step?this.isNextStepReady()&&this.tryShowShovelStep():"shovelClear"===this.step&&this.showShovelStep()
    }
    showSummonStep() {
        var t,e=this.deps.getSummonButtonRoot(),i=null!=(t=null==e?void 0:e.worldPosition)?t:this.getFallbackTipPosition(),o=this.getNodeSize(e,300,90);
        this.showFocus(i,o.width+28,o.height+18,22),this.showTapFinger(i)
    }
    showPlaceStep() {
        var t,e;
        this.trackTutorialStep(D,2,"show");
        var i=this.getTutorialHandNode(),o=null!=(t=null!=(e=this.deps.getHandSlotWorldPosition(_))?e:null==i?void 0:i.worldPosition)?t:this.getFallbackTipPosition(),s=this.getTargetWorldPosition();
        if(!s){
            var n=this.getNodeSize(i,96,112);
            return this.showFocus(o,n.width+20,n.height+20,18),void this.showTapFinger(o)
        }this.showFocus(s,88,88,18),this.showDragFinger(o,s)
    }
    tryShowShovelStep() {
        var t,e,i=null!=(t=null==(e=this.layout)?void 0:e.shovel)?t:null,o=this.deps.ensureTutorialShovelInHand();
        return!(!i||null===o)&&(this.shovelSlotIndex=o,this.step="shovelClear",this.trackTutorialStep(O,5,"show"),this.showShovelStep(),!0)
    }
    showShovelStep() {
        var t,e,i,o,s,n,r=null!=(t=null==(e=this.layout)?void 0:e.shovel)?t:null;
        if(r){
            var a=null!=(i=null!=(o=this.deps.getHandSlotWorldPosition(this.shovelSlotIndex))?o:null==(s=this.deps.getHandNode(this.shovelSlotIndex))?void 0:s.worldPosition)?i:this.getFallbackTipPosition(),l=null!=(n=this.deps.getBoardCellWorldPosition(r))?n:this.getFallbackTipPosition();
            this.showFocus(l,96,96,18),this.showDragFinger(a,l)
        }
    }
    tryShowBoardMergeStep() {
        var t=this.deps.findBoardMergeTarget();
        t&&(this.boardMergeTarget=t,this.step="mergeHand",this.trackTutorialStep(M,3,"show"),this.showBoardMergeStep())
    }
    showBoardMergeStep() {
        var t,e,i,o,s,n=null!=(t=this.boardMergeTarget)?t:this.deps.findBoardMergeTarget();
        if(n){
            this.boardMergeTarget=n;
            var r=null!=(e=null!=(i=this.deps.getHandSlotWorldPosition(n.sourceSlotIndex))?i:null==(o=this.deps.getHandNode(n.sourceSlotIndex))?void 0:o.worldPosition)?e:this.getFallbackTipPosition(),a=null!=(s=this.deps.getBoardCellWorldPosition(n.cell))?s:this.getFallbackTipPosition();
            this.showFocus(a,96,96,20),this.showDragFinger(r,a)
        }
    }
    tryShowWuStep() {
        var t,e;
        return!!this.isExpectedHandUnitReady(C,y)&&(this.step="placeWu",this.trackTutorialStep(H,4,"show"),this.showHeroCharPlacementStep(C,null!=(t=null==(e=this.layout)?void 0:e.wu)?t:null),!0)
    }
    tryShowKongStep() {
        var t,e;
        return!!this.isExpectedHandUnitReady(R,I)&&(this.step="placeKong",this.showHeroCharPlacementStep(R,null!=(t=null==(e=this.layout)?void 0:e.kong)?t:null),!0)
    }
    showHeroCharPlacementStep(t,e) {
        var i,o,s,n;
        if(e){
            var r=null!=(i=null!=(o=this.deps.getHandSlotWorldPosition(t))?o:null==(s=this.deps.getHandNode(t))?void 0:s.worldPosition)?i:this.getFallbackTipPosition(),a=null!=(n=this.deps.getBoardCellWorldPosition(e))?n:this.getFallbackTipPosition();
            this.showFocus(a,88,88,18),this.showDragFinger(r,a)
        }
    }
    completeTutorial() {
        var t=this;
        this.step="completed",this.clearActionVisuals();
        var e=this.root;
        null!=e&&e.isValid?n(e).delay(.45).call((function(){
            return t.deps.onComplete()
        })).start():this.deps.onComplete()
    }
    ensureRoot() {
        var t;
        if(null!=(t=this.root)&&t.isValid)return this.bringRootToFront(),this.root;
        var e=this.deps.getParent();
        if(null==e||!e.isValid)return null;
        var i=new r("FirstBattleTutorialRoot"),o=this.getStageSize(e);
        return this.deps.ensureTransform(i,o.width,o.height),i.setPosition(a.ZERO),e.addChild(i),this.deps.setNodeLayerRecursive(i,e.layer),this.root=i,this.bringRootToFront(),this.createSkipButton(i,o.width,o.height),i
    }
    createSkipButton(t,e,i) {
        var o=new r("TutorialSkipButton"),n=118;
        this.deps.ensureTransform(o,n,52),o.setPosition(new a(e/2-88,-i/2+74,0));
        var u=o.addComponent(l);
        u.fillColor=b,u.strokeColor=new s(255,255,255,90),u.lineWidth=2,u.roundRect(-59,-26,n,52,16),u.fill(),u.stroke();
        var p=o.addComponent(h);
        p.transition=h.Transition.SCALE,p.zoomScale=.94,v(o,h.EventType.CLICK,this.onSkipClicked,this),o.on(h.EventType.CLICK,this.onSkipClicked,this);
        var c=new r("TutorialSkipLabel");
        this.deps.ensureTransform(c,n,52);
        var g=c.addComponent(d);
        g.string="跳过",g.fontSize=26,g.lineHeight=32,g.color=W,g.horizontalAlign=d.HorizontalAlign.CENTER,g.verticalAlign=d.VerticalAlign.CENTER,g.overflow=d.Overflow.SHRINK,o.addChild(c),t.addChild(o),this.skipButton=o
    }
    onSkipClicked(t) {
        t&&(t.propagationStopped=!0),this.deps.onSkip()
    }
    showFocus(t,e,i,o) {
        var s,l=this.ensureRoot(),h=this.toRootLocal(t);
        if(l&&h){
            this.destroyNode(this.focusRoot);
            var d=new r("TutorialFocus");
            this.deps.ensureTransform(d,e,i),d.setPosition(h),l.addChild(d),this.focusRoot=d;
            var p=this.createFocusRing("TutorialFocusOuter",e,i,o,5,E);
            d.addChild(p);
            var c=null!=(s=p.getComponent(u))?s:p.addComponent(u);
            n(p).repeatForever(n().to(.62,{
                scale:new a(1.12,1.12,1)
            },{
                easing:"sineInOut"
            }).to(.62,{
                scale:a.ONE
            },{
                easing:"sineInOut"
            })).start(),n(c).repeatForever(n().to(.62,{
                opacity:100
            },{
                easing:"sineInOut"
            }).to(.62,{
                opacity:255
            },{
                easing:"sineInOut"
            })).start(),this.keepSkipOnTop()
        }
    }
    createFocusRing(t,e,i,o,s,n) {
        var a=new r(t);
        this.deps.ensureTransform(a,e,i);
        var h=a.addComponent(l);
        return h.strokeColor=n,h.lineWidth=s,h.roundRect(-e/2,-i/2,e,i,o),h.stroke(),a
    }
    showTapFinger(t) {
        var e=this.ensureRoot(),i=this.toRootLocal(t);
        if(e&&i){
            this.destroyNode(this.fingerRoot),this.destroyNode(this.dragLine);
            var o=this.createFingerNode(),s=new a(i.x+38,i.y+-38,0),r=new a(i.x,i.y,0);
            o.setPosition(s),e.addChild(o),this.fingerRoot=o,n(o).repeatForever(n().to(.18,{
                position:r,scale:new a(.92,.92,1)
            },{
                easing:"quadOut"
            }).to(.16,{
                scale:new a(1.04,1.04,1)
            },{
                easing:"quadOut"
            }).delay(.38).set({
                position:s,scale:a.ONE
            })).start(),this.keepSkipOnTop()
        }
    }
    showDragFinger(t,e) {
        var i=this.ensureRoot(),o=this.toRootLocal(t),s=this.toRootLocal(e);
        if(i&&o&&s){
            this.destroyNode(this.fingerRoot),this.destroyNode(this.dragLine),this.dragLine=this.createDragLine(o,s),i.addChild(this.dragLine);
            var r=this.createFingerNode();
            r.setPosition(o),i.addChild(r),this.fingerRoot=r,n(r).repeatForever(n().set({
                position:o,scale:a.ONE
            }).delay(.2).to(.72,{
                position:s,scale:new a(.96,.96,1)
            },{
                easing:"quadInOut"
            }).delay(.28).to(.18,{
                scale:new a(1.06,1.06,1)
            },{
                easing:"quadOut"
            })).start(),this.keepSkipOnTop()
        }
    }
    createDragLine(t,e) {
        var i=this,o=new r("TutorialDragLine"),s=this.ensureRoot(),l=this.getStageSize(null!=s?s:this.deps.getPageRoot());
        this.deps.ensureTransform(o,l.width,l.height),o.setPosition(a.ZERO),this.ensureDragPathSpriteFrames((function(){
            p(o,!0)&&i.populateDragPath(o,t,e)
        }));
        var h=o.addComponent(u);
        return h.opacity=190,n(h).repeatForever(n().to(.45,{
            opacity:80
        },{
            easing:"sineInOut"
        }).to(.45,{
            opacity:190
        },{
            easing:"sineInOut"
        })).start(),o
    }
    populateDragPath(t,e,i) {
        var o=this.dragPathLineSpriteFrame,s=this.dragPathArrowSpriteFrame,n=this.dragPathTargetSpriteFrame;
        if(o&&s&&n){
            var r=i.x-e.x,l=i.y-e.y,h=Math.sqrt(r*r+l*l);
            if(!(h<6)){
                for(var d=180*Math.atan2(l,r)/Math.PI-90,u=r/h,p=l/h,c=Math.min(34,.35*h),g=Math.min(26,.35*h),S=Math.max(0,h-c-g),v=Math.max(0,Math.floor(S/18)),w=0; w<v;
                w+=1){
                    var T=this.createDragPathSpriteNode("TutorialDragPathLine_"+w,10,20,o),f=c+18*w;
                    T.setPosition(new a(e.x+u*f,e.y+p*f,0)),T.setRotationFromEuler(0,0,d),t.addChild(T)
                }var m=Math.max(.5*h,h-g),F=this.createDragPathSpriteNode("TutorialDragPathArrow",27,18,s);
                F.setPosition(new a(e.x+u*m,e.y+p*m,0)),F.setRotationFromEuler(0,0,d),t.addChild(F);
                var P=this.createDragPathSpriteNode("TutorialDragPathTarget",86,86,n);
                P.setPosition(new a(i.x,i.y,0)),t.addChild(P)
            }
        }
    }
    createDragPathSpriteNode(t,e,i,o) {
        var s=new r(t);
        this.deps.ensureTransform(s,e,i);
        var n=s.addComponent(c);
        return n.spriteFrame=o,n.sizeMode=c.SizeMode.CUSTOM,s
    }
    ensureDragPathSpriteFrames(t) {
        var i=this;
        this.dragPathLineSpriteFrame&&this.dragPathArrowSpriteFrame&&this.dragPathTargetSpriteFrame?t():(this.dragPathLoadedCallbacks.push(t),this.dragPathSpriteLoading||(this.dragPathSpriteLoading=!0,w.loadSpriteFrame(f.ui.handDragPathLine,(function(t,o){
            !t&&o?w.loadSpriteFrame(f.ui.handDragPathArrow,(function(t,s){
                !t&&s?w.loadSpriteFrame(f.ui.handDragPathTarget,(function(t,n){
                    if(i.dragPathSpriteLoading=!1,!t&&n){
                        i.dragPathLineSpriteFrame=o,i.dragPathArrowSpriteFrame=s,i.dragPathTargetSpriteFrame=n;
                        for(var r,a=i.dragPathLoadedCallbacks.splice(0,i.dragPathLoadedCallbacks.length),l=e(a); !(r=l()).done;
                        ){
                            (0,r.value)()
                        }
                    }else i.handleDragPathSpriteLoadFailed(f.ui.handDragPathTarget,t)
                })):i.handleDragPathSpriteLoadFailed(f.ui.handDragPathArrow,t)
            })):i.handleDragPathSpriteLoadFailed(f.ui.handDragPathLine,t)
        }))))
    }
    handleDragPathSpriteLoadFailed(t,e) {
        this.dragPathSpriteLoading=!1,this.dragPathLoadedCallbacks.splice(0,this.dragPathLoadedCallbacks.length),console.warn("[BattleFirstTutorialController] Failed to load tutorial drag path sprite: "+t,e)
    }
    createFingerNode() {
        var t=new r("TutorialFinger");
        this.deps.ensureTransform(t,100,107).setAnchorPoint(0,1);
        var e=t.addComponent(c);
        return e.sizeMode=c.SizeMode.CUSTOM,w.loadSpriteFrame(B,(function(i,o){
            p(t,!0)&&(!i&&o?e.spriteFrame=o:console.warn("[BattleFirstTutorialController] Failed to load tutorial hand pointer: "+B,i))
        })),t
    }
    clearActionVisuals() {
        this.destroyNode(this.focusRoot),this.focusRoot=null,this.destroyNode(this.fingerRoot),this.fingerRoot=null,this.destroyNode(this.dragLine),this.dragLine=null
    }
    destroyRoot() {
        this.destroyNode(this.root),this.root=null,this.focusRoot=null,this.fingerRoot=null,this.dragLine=null,this.skipButton=null,this.boardMergeTarget=null
    }
    destroyNode(t) {
        p(t,!0)&&(this.stopTweensRecursive(t),t.destroy())
    }
    stopTweensRecursive(t) {
        g.stopAllByTarget(t);
        var i=t.getComponent(u);
        i&&g.stopAllByTarget(i);
        for(var o,s=e(t.children); !(o=s()).done;
        ){
            var n=o.value;
            this.stopTweensRecursive(n)
        }
    }
    getTutorialHandNode() {
        var t=this.deps.getHandUnit(_);
        return(null==t?void 0:t.id)!==x?null:this.deps.getHandNode(_)
    }
    getTargetWorldPosition() {
        return this.layout?this.deps.getBoardCellWorldPosition(this.layout.bow):null
    }
    isBlockingInteractionStep() {
        return"summonFirst"===this.step||"waitingFirstCard"===this.step||"placeFirst"===this.step||"waitingBoardMerge"===this.step||"mergeHand"===this.step||"waitingWu"===this.step||"placeWu"===this.step||"waitingKong"===this.step||"placeKong"===this.step||"waitingShovel"===this.step||"shovelClear"===this.step
    }
    isExpectedBoardMergeDrop(t,e) {
        var i=this.boardMergeTarget;
        return!!i&&(t===i.sourceSlotIndex&&T.sameCell(i.cell,e))
    }
    isExpectedHandPlacementDrop(t,e,i,o) {
        return t===e&&!!o&&T.sameCell(o,i)
    }
    onShovelGrassCleared(t) {
        "shovelClear"!==this.step&&"waitingShovel"!==this.step||!this.isLayoutCell("shovel",t)||(this.trackTutorialStep(O,5,"complete"),this.completeTutorial())
    }
    isExpectedHandUnitReady(t,e) {
        var i;
        return(null==(i=this.deps.getHandUnit(t))?void 0:i.id)===e
    }
    isNextStepReady() {
        return Date.now()>=this.nextStepReadyAtMs
    }
    isLayoutCell(t,e) {
        var i,o,s=null!=(i=null==(o=this.layout)?void 0:o[t])?i:null;
        return!!s&&T.sameCell(s,e)
    }
    cloneLayout(t) {
        return{
            bow:i({

            },t.bow),wu:i({

            },t.wu),kong:i({

            },t.kong),shovel:i({

            },t.shovel)
        }
    }
    getFallbackTipPosition() {
        var t;
        return null!=(t=this.deps.getPageRoot().worldPosition)?t:a.ZERO
    }
    trackTutorialStep(t,e,i) {
        var o,s,n=i+":"+t;
        this.reportedAnalyticsStepKeys.has(n)||(this.reportedAnalyticsStepKeys.add(n),null==(o=(s=this.deps).onTrackStep)||o.call(s,{
            step:t,stepIndex:e,action:i
        }))
    }
    getNodeSize(t,e,i) {
        var o,s,n,r=null==t||null==(o=t.getComponent(S))?void 0:o.contentSize;
        return{
            width:null!=(s=null==r?void 0:r.width)?s:e,height:null!=(n=null==r?void 0:r.height)?n:i
        }
    }
    getStageSize(t) {
        var e,i,o,s=null==(e=t.getComponent(S))?void 0:e.contentSize;
        return{
            width:null!=(i=null==s?void 0:s.width)?i:720,height:null!=(o=null==s?void 0:s.height)?o:1080
        }
    }
    toRootLocal(t) {
        var e=this.ensureRoot(),i=null==e?void 0:e.getComponent(S);
        return e&&i?i.convertToNodeSpaceAR(t):null
    }
    keepSkipOnTop() {
        var t,e;
        null!=(t=this.skipButton)&&t.isValid&&null!=(e=this.root)&&e.isValid&&this.skipButton.setSiblingIndex(this.deps.getNodeChildCount(this.root)-1)
    }
    bringRootToFront() {
        var t=this.root,e=null==t?void 0:t.parent;
        t&&e&&p(t,!0)&&p(e,!0)&&t.setSiblingIndex(this.deps.getNodeChildCount(e)-1)
    }
}

const t = BattleFirstTutorialController;

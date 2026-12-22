// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleCallOutController.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Node, Sprite, Button, UIOpacity, Vec3, tween, BlockInputEvents, Color, Label, Graphics, view, UITransform, Tween } from 'cc';
import { AudioManager } from './AudioManager';
import { ResourceLoadCache } from './ResourceLoadCache';
import { safeOff } from './NodeChildren';
import { applySpriteFrameFullCanvas } from './SpriteFrameFit';
import { BattleAssetPaths } from './BattleAssetPaths';
import { BATTLE_CALL_OUT_BUTTON_PATH, BATTLE_CALL_OUT_CARD_SELECTED_PATH, BATTLE_CALL_OUT_CARD_NORMAL_PATH, BATTLE_CALL_OUT_FAIL_TIP, BATTLE_CALL_OUT_SLASH_BG_PATH, BATTLE_CALL_OUT_TEXT_PATH, BATTLE_CALL_OUT_HEROES } from './BattleCallOutConfig';

const e = createForOfIteratorHelperLoose;
const i = cclegacy;
const o = Node;
const n = Sprite;
const s = Button;
const a = UIOpacity;
const l = Vec3;
const r = tween;
const d = BlockInputEvents;
const u = Color;
const h = Label;
const c = Graphics;
const p = view;
const C = UITransform;
const f = Tween;
const g = AudioManager;
const S = ResourceLoadCache;
const T = safeOff;
const v = applySpriteFrameFullCanvas;
const y = BattleAssetPaths;
const w = BATTLE_CALL_OUT_BUTTON_PATH;
const m = BATTLE_CALL_OUT_CARD_SELECTED_PATH;
const O = BATTLE_CALL_OUT_CARD_NORMAL_PATH;
const B = BATTLE_CALL_OUT_FAIL_TIP;
const R = BATTLE_CALL_OUT_SLASH_BG_PATH;
const b = BATTLE_CALL_OUT_TEXT_PATH;
const L = BATTLE_CALL_OUT_HEROES;

var x = .08;
var A = 1.44;
var M = -202;

export class BattleCallOutController {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        this.buttonNode=null,this.selectRoot=null,this.showRoot=null,this.failTipNode=null,this.selectedHeroKey=null,this.blockedWaveIndex=null,this.hasSucceeded=!1,this.lastVisible=!1,this.battlePaused=!1,this.failTipSerial=0,this.buttonStateRefreshTimer=0,this.spriteFrames=new Map,this.pendingSpriteLoadCallbacks=new Map,this.deps=t
    }
    update(t) {
        this.deps.context.isAlive()?(this.buttonStateRefreshTimer-=Math.max(0,t),this.buttonStateRefreshTimer>0||(this.buttonStateRefreshTimer=.2,this.refreshButtonState())):this.dispose()
    }
    dispose() {
        this.destroyButton(),this.destroySelectRoot(),this.destroyShowRoot(),this.destroyFailureTip(),this.setCallOutPaused(!1),this.spriteFrames.clear(),this.pendingSpriteLoadCallbacks.clear(),this.buttonStateRefreshTimer=0
    }
    refreshButtonState() {
        var t,e,i=this.canShowButton();
        i!==this.lastVisible||i&&(null==(t=this.buttonNode)||!t.isValid)?(this.lastVisible=i,i?this.ensureButton():this.destroyButton()):i&&null!=(e=this.buttonNode)&&e.isValid&&this.positionCallOutButton(this.buttonNode)
    }
    canShowButton() {
        var t,e;
        if(this.hasSucceeded||null!=(t=this.selectRoot)&&t.isValid||null!=(e=this.showRoot)&&e.isValid)return!1;
        if("playing"!==this.deps.getResult())return!1;
        var i=Math.max(0,Math.floor(this.deps.getWaveTotal())),o=Math.max(0,Math.floor(this.deps.getWaveIndex()));
        return!(i<=1||o>=i||o<=Math.ceil(i/2))&&(this.blockedWaveIndex!==o&&this.getAvailableHeroes().length>0)
    }
    ensureButton() {
        var t;
        if(null!=(t=this.buttonNode)&&t.isValid)this.buttonNode.active=!0;
        else{
            var e=this.deps.context.pageRoot;
            if(null!=e&&e.isValid){
                var i=new o("BattleCallOutButton");
                this.deps.context.ensureTransform(i,107,117),this.positionCallOutButton(i),e.addChild(i),i.setSiblingIndex(this.deps.context.getNodeChildCount(e)-1),this.deps.context.setNodeLayerRecursive(i,e.layer),i.addComponent(n).sizeMode=n.SizeMode.CUSTOM,this.applySpriteFrame(i,w),i.addComponent(s).transition=s.Transition.SCALE,i.on(s.EventType.CLICK,this.onButtonClick,this);
                var d=i.addComponent(a);
                d.opacity=0,i.setScale(new l(.72,.72,1)),r(d).to(.16,{
                    opacity:255
                },{
                    easing:"quadOut"
                }).start(),r(i).to(.18,{
                    scale:new l(1.08,1.08,1)
                },{
                    easing:"backOut"
                }).to(.08,{
                    scale:l.ONE
                },{
                    easing:"quadOut"
                }).start(),this.startButtonGuideTween(i),this.buttonNode=i
            }
        }
    }
    onButtonClick() {
        g.playClickSfx(),this.recordButtonGuideClick();
        var t=this.getAvailableHeroes();
        0!==t.length?(this.selectedHeroKey=t[0].key,this.setCallOutPaused(!0),this.destroyButton(),this.showSelection(t)):this.refreshButtonState()
    }
    startButtonGuideTween(t) {
        this.shouldPlayButtonGuide()&&(t.setRotationFromEuler(0,0,0),r(t).delay(.34).repeatForever(r().to(x,{
            eulerAngles:new l(0,0,-8)
        },{
            easing:"quadInOut"
        }).to(x,{
            eulerAngles:new l(0,0,8)
        },{
            easing:"quadInOut"
        }).to(x,{
            eulerAngles:new l(0,0,-4.96)
        },{
            easing:"quadInOut"
        }).to(x,{
            eulerAngles:new l(0,0,4.96)
        },{
            easing:"quadInOut"
        }).to(x,{
            eulerAngles:l.ZERO
        },{
            easing:"quadOut"
        }).delay(1.12)).start())
    }
    shouldPlayButtonGuide() {
        return this.getButtonGuideClickCount()<3
    }
    recordButtonGuideClick() {
        this.deps.recordButtonGuideClick()
    }
    getButtonGuideClickCount() {
        return Math.max(0,Math.min(3,this.deps.getButtonGuideClickCount()))
    }
    showSelection(t) {
        this.destroySelectRoot();
        var e=this.deps.context.pageRoot;
        if(null!=e&&e.isValid){
            var i=this.getScreenSize(e),n=new o("BattleCallOutSelectRoot");
            this.deps.context.ensureTransform(n,i.width,i.height),n.addComponent(d);
            var s=n.addComponent(a);
            s.opacity=0,e.addChild(n),this.alignRootToPageCenter(n),n.setSiblingIndex(this.deps.context.getNodeChildCount(e)-1),this.deps.context.setNodeLayerRecursive(n,e.layer),this.selectRoot=n,this.createDim(n,206,i);
            var h=new o("Panel");
            this.deps.context.ensureTransform(h,i.width,i.height),h.setPosition(new l(0,-18,0)),h.setScale(new l(.86,.86,1)),n.addChild(h),this.createLabel(h,"Title","选择叫阵人员",0,260,63,new u(255,255,255,255),620,88,4),this.createLabel(h,"Subtitle","波次过半，可以直接挑衅boss出场",0,170,41,new u(255,236,151,255),680,62,3),this.createCards(h,t),this.createSelectButton(h),r(s).to(.18,{
                opacity:255
            },{
                easing:"quadOut"
            }).start(),r(h).to(.18,{
                position:new l(0,0,0),scale:new l(1.04,1.04,1)
            },{
                easing:"backOut"
            }).to(.08,{
                scale:l.ONE
            },{
                easing:"quadOut"
            }).start()
        }else this.setCallOutPaused(!1)
    }
    createCards(t,e) {
        var i=this,a=this.getCardPositions(e.length);
        e.forEach((function(r,d){
            var h,c=new o("Card_"+r.key);
            i.deps.context.ensureTransform(c,149,204),c.setPosition(new l(null!=(h=a[d])?h:0,-18,0)),c.setScale(new l(A,A,1)),t.addChild(c),c.addComponent(n).sizeMode=n.SizeMode.CUSTOM,i.applySpriteFrame(c,i.selectedHeroKey===r.key?m:O),c.addComponent(s).transition=s.Transition.SCALE,c.on(s.EventType.CLICK,(function(){
                g.playClickSfx(),i.selectedHeroKey=r.key,i.refreshSelectionCards(t,e)
            }),i),i.createHeroGlyphs(c,r),i.createLabel(c,"Rate","成功率"+Math.round(100*r.successRate)+"%",0,-12,27,new u(43,33,25,255),132,38,0),i.createLabel(c,"Hp",i.formatHpText(r),0,-68,20,new u(50,45,39,255),128,32,0)
        }))
    }
    refreshSelectionCards(t,i) {
        for(var o,n=e(i); !(o=n()).done;
        ){
            var s=o.value,a=t.getChildByName("Card_"+s.key);
            null!=a&&a.isValid&&this.applySpriteFrame(a,this.selectedHeroKey===s.key?m:O)
        }
    }
    createHeroGlyphs(t,e) {
        var i=this,s=[-32,32];
        e.charSpritePaths.forEach((function(e,a){
            var r,d=new o("GlyphBacking_"+a);
            i.deps.context.ensureTransform(d,56,56),d.setPosition(new l(null!=(r=s[a])?r:0,54,0)),d.addComponent(n).sizeMode=n.SizeMode.CUSTOM,i.applySpriteFrame(d,y.board.blueTile),t.addChild(d);
            var u=new o("Glyph_"+a);
            i.deps.context.ensureTransform(u,52,52),u.setPosition(l.ZERO),u.addComponent(n).sizeMode=n.SizeMode.CUSTOM,d.addChild(u),i.applyFullCanvasSpriteFrame(u,e)
        }))
    }
    createSelectButton(t) {
        var e=new o("SelectButton");
        this.deps.context.ensureTransform(e,285,114),e.setPosition(new l(0,-292,0));
        var i=e.addComponent(n);
        i.sizeMode=n.SizeMode.CUSTOM,i.type=n.Type.SLICED,this.applySpriteFrame(e,"textures/ui/popups/btn01/spriteFrame",n.Type.SLICED),e.addComponent(s).transition=s.Transition.SCALE,e.on(s.EventType.CLICK,this.onSelectClick,this),t.addChild(e),this.createLabel(e,"Label","选择",0,4,51,new u(255,255,255,255),249,114,3)
    }
    onSelectClick() {
        g.playClickSfx();
        var t=this.getSelectedHero();
        return t?Math.random()>t.successRate?(this.blockedWaveIndex=Math.max(0,Math.floor(this.deps.getWaveIndex())),this.destroySelectRoot(),this.setCallOutPaused(!1),this.showFailureTip(),void this.refreshButtonState()):(this.hasSucceeded=!0,this.destroySelectRoot(),this.deps.onSuccess(t)?void this.playCallOutShow(t,this.pickLine(t)):(this.hasSucceeded=!1,this.setCallOutPaused(!1),this.showFailureTip(),void this.refreshButtonState())):(this.destroySelectRoot(),this.setCallOutPaused(!1),void this.refreshButtonState())
    }
    showFailureTip() {
        var t=this,e=++this.failTipSerial;
        this.loadSpriteFrame(y.ui.waveTipBackground,(function(i){
            e===t.failTipSerial&&t.deps.context.isAlive()&&t.createFailureTip(i)
        }))
    }
    createFailureTip(t) {
        var e,i=this,s=null!=(e=this.deps.context.getEffectRoot())?e:this.deps.context.pageRoot;
        if(null!=s&&s.isValid){
            this.destroyFailureTip();
            var d=new o("BattleCallOutFailTip");
            this.deps.context.ensureTransform(d,560,57),d.setPosition(new l(0,124,0)),d.setScale(new l(1.08,1.08,1));
            var h=d.addComponent(n);
            h.sizeMode=n.SizeMode.CUSTOM,h.type=n.Type.SLICED,h.spriteFrame=t,this.createLabel(d,"BattleCallOutFailTipText",B,0,0,24,new u(255,88,58,255),520,57,3);
            var c=d.addComponent(a);
            c.opacity=0,s.addChild(d),this.deps.context.setNodeLayerRecursive(d,s.layer),d.setSiblingIndex(this.deps.context.getNodeChildCount(s)-1),this.failTipNode=d,r(c).to(.36,{
                opacity:255
            },{
                easing:"quadOut"
            }).delay(2.2).to(.48,{
                opacity:0
            },{
                easing:"quadIn"
            }).start(),r(d).to(.36,{
                position:new l(0,154,0)
            },{
                easing:"quadOut"
            }).delay(2.2).to(.48,{
                position:new l(0,118,0)
            },{
                easing:"quadIn"
            }).call((function(){
                i.failTipNode===d&&(i.failTipNode=null),d.destroy()
            })).start()
        }
    }
    playCallOutShow(t,e) {
        var i=this;
        this.destroyShowRoot();
        var n=this.deps.context.pageRoot;
        if(null!=n&&n.isValid){
            var s=this.getScreenSize(n),c=new o("BattleCallOutShowRoot");
            this.deps.context.ensureTransform(c,s.width,s.height),c.addComponent(d);
            var p=c.addComponent(a);
            p.opacity=0,n.addChild(c),this.alignRootToPageCenter(c),c.setSiblingIndex(this.deps.context.getNodeChildCount(n)-1),this.deps.context.setNodeLayerRecursive(c,n.layer),this.showRoot=c,this.createDim(c,214,s);
            var C=this.createImage(c,"SlashBg",R,760,369,-s.width/2-400,-20),f=this.createImage(c,"Hero",t.roleSpritePath,336,this.getHeroShowHeight(t),s.width/2+180,78),g=this.createImage(c,"Text",b,318,223,-s.width/2-160,-116),S=this.createLabel(c,"Line",e+"！",12,M,42,new u(255,179,87,255),560,58,4);
            S.angle=22,S.setPosition(new l(360,M,0));
            var T=S.getComponent(h);
            T&&(T.isItalic=!0),r(p).to(.08,{
                opacity:255
            }).start(),r(C).to(.2,{
                position:new l(0,-20,0)
            },{
                easing:"quadOut"
            }).to(.06,{
                position:new l(-18,-20,0)
            },{
                easing:"quadInOut"
            }).to(.08,{
                position:new l(0,-20,0)
            },{
                easing:"quadOut"
            }).start(),r(f).delay(.04).to(.22,{
                position:new l(116,78,0),scale:new l(1.06,1.06,1)
            },{
                easing:"backOut"
            }).to(.08,{
                scale:l.ONE
            },{
                easing:"quadOut"
            }).start(),r(g).delay(.06).to(.18,{
                position:new l(-150,-116,0)
            },{
                easing:"quadOut"
            }).to(.05,{
                position:new l(-168,-116,0)
            },{
                easing:"quadInOut"
            }).to(.07,{
                position:new l(-156,-116,0)
            },{
                easing:"quadOut"
            }).start(),r(S).delay(.12).to(.2,{
                position:new l(10,M,0),scale:new l(1.08,1.08,1)
            },{
                easing:"backOut"
            }).to(.08,{
                scale:l.ONE
            },{
                easing:"quadOut"
            }).start(),r(p).delay(1.24).to(.22,{
                opacity:0
            },{
                easing:"quadIn"
            }).call((function(){
                i.destroyShowRoot(),i.setCallOutPaused(!1)
            })).start()
        }else this.setCallOutPaused(!1)
    }
    setCallOutPaused(t) {
        this.battlePaused!==t&&(this.battlePaused=t,this.deps.setBattlePaused(t))
    }
    createImage(t,e,i,s,a,r,d) {
        var u=new o(e);
        return this.deps.context.ensureTransform(u,s,a),u.setPosition(new l(r,d,0)),u.addComponent(n).sizeMode=n.SizeMode.CUSTOM,t.addChild(u),this.applySpriteFrame(u,i),u
    }
    createDim(t,e,i) {
        var n=new o("Mask");
        this.deps.context.ensureTransform(n,i.width,i.height);
        var s=n.addComponent(c);
        return s.fillColor=new u(0,0,0,e),s.rect(-i.width/2,-i.height/2,i.width,i.height),s.fill(),t.addChild(n),n
    }
    createLabel(t,e,i,n,s,a,r,d,c,p) {
        var C=new o(e);
        this.deps.context.ensureTransform(C,d,c),C.setPosition(new l(n,s,0));
        var f=C.addComponent(h);
        return f.string=i,f.fontSize=a,f.lineHeight=Math.ceil(1.18*a),f.color=r,f.horizontalAlign=h.HorizontalAlign.CENTER,f.verticalAlign=h.VerticalAlign.CENTER,f.enableWrapText=!1,f.overflow=h.Overflow.SHRINK,p>0&&this.deps.context.setLabelOutline(f,p,new u(50,28,20,255)),t.addChild(C),C
    }
    applySpriteFrame(t,e,i) {
        void 0===i&&(i=n.Type.SIMPLE);
        var o=t.getComponent(n);
        if(o){
            o.sizeMode=n.SizeMode.CUSTOM,o.type=i;
            var s=this.spriteFrames.get(e);
            s?o.spriteFrame=s:this.loadSpriteFrame(e,(function(e){
                t.isValid&&o.isValid&&(o.sizeMode=n.SizeMode.CUSTOM,o.type=i,o.spriteFrame=e)
            }))
        }
    }
    applyFullCanvasSpriteFrame(t,e) {
        var i=t.getComponent(n);
        if(i){
            var o=this.spriteFrames.get(e);
            o?v(i,o):this.loadSpriteFrame(e,(function(e){
                t.isValid&&i.isValid&&v(i,e)
            }))
        }
    }
    positionCallOutButton(t) {
        var e,i=this.getScreenSize(null!=(e=t.parent)?e:this.deps.context.pageRoot),o=-i.width/2+52+53.5,n=-i.height/2+104+58.5;
        t.setPosition(new l(o,n,0))
    }
    alignRootToPageCenter(t) {
        var e=this.deps.context.pageRoot;
        null!=e&&e.isValid&&t.isValid&&t.setWorldPosition(e.worldPosition)
    }
    getScreenSize(t) {
        var e,i,o,n,s,a,l=p.getVisibleSize(),r=null==(e=t.getComponent(C))?void 0:e.contentSize,d=null==(i=this.deps.context.pageRoot.getComponent(C))?void 0:i.contentSize;
        return{
            width:Math.max(null!=(o=null==r?void 0:r.width)?o:0,null!=(n=null==d?void 0:d.width)?n:0,l.width||0,720),height:Math.max(null!=(s=null==r?void 0:r.height)?s:0,null!=(a=null==d?void 0:d.height)?a:0,l.height||0,1280)
        }
    }
    loadSpriteFrame(t,i) {
        var o=this,n=this.spriteFrames.get(t);
        if(n)i(n);
        else{
            var s=this.pendingSpriteLoadCallbacks.get(t);
            s?s.push(i):(this.pendingSpriteLoadCallbacks.set(t,[i]),S.loadSpriteFrame(t,(function(i,n){
                var s,a=null!=(s=o.pendingSpriteLoadCallbacks.get(t))?s:[];
                if(o.pendingSpriteLoadCallbacks.delete(t),!i&&n){
                    o.spriteFrames.set(t,n);
                    for(var l,r=e(a); !(l=r()).done;
                    ){
                        (0,l.value)(n)
                    }
                }else console.warn("[BattleCallOutController] Failed to load sprite: "+t,i)
            })))
        }
    }
    getCardPositions(t) {
        var e=227.56;
        return t<=1?[0]:2===t?[-113.78,113.78]:[-227.56,0,e]
    }
    formatHpText(t) {
        var e=Math.round(100*(t.hpMultiplier-1));
        return e>0?"敌人血量提升"+e+"%":"敌人常规血量"
    }
    getAvailableHeroes() {
        var t=new Set(this.deps.getAvailableHeroUnitIds());
        return L.filter((function(e){
            return t.has(e.heroUnitId)
        }))
    }
    getSelectedHero() {
        var t,e,i=this,o=this.getAvailableHeroes();
        return null!=(t=null!=(e=o.find((function(t){
            return t.key===i.selectedHeroKey
        })))?e:o[0])?t:null
    }
    pickLine(t) {
        var e,i=t.lines.length>0?t.lines:[t.name+"叫阵"];
        return null!=(e=i[Math.floor(Math.random()*i.length)])?e:i[0]
    }
    getHeroShowHeight(t) {
        return"wukong"===t.key?340:"bajie"===t.key?332:317
    }
    destroyButton() {
        var t;
        if(null!=(t=this.buttonNode)&&t.isValid){
            T(this.buttonNode,s.EventType.CLICK,this.onButtonClick,this),f.stopAllByTarget(this.buttonNode);
            var e=this.buttonNode.getComponent(a);
            e&&f.stopAllByTarget(e),this.buttonNode.destroy(),this.buttonNode=null
        }else this.buttonNode=null
    }
    destroySelectRoot() {
        var t;
        if(null!=(t=this.selectRoot)&&t.isValid){
            f.stopAllByTarget(this.selectRoot);
            var e=this.selectRoot.getComponent(a);
            e&&f.stopAllByTarget(e),this.selectRoot.destroy(),this.selectRoot=null
        }else this.selectRoot=null
    }
    destroyShowRoot() {
        var t;
        if(null!=(t=this.showRoot)&&t.isValid){
            f.stopAllByTarget(this.showRoot);
            var e=this.showRoot.getComponent(a);
            e&&f.stopAllByTarget(e),this.showRoot.destroy(),this.showRoot=null
        }else this.showRoot=null
    }
    destroyFailureTip() {
        var t;
        if(null!=(t=this.failTipNode)&&t.isValid){
            f.stopAllByTarget(this.failTipNode);
            var e=this.failTipNode.getComponent(a);
            e&&f.stopAllByTarget(e),this.failTipNode.destroy(),this.failTipNode=null
        }else this.failTipNode=null
    }
}

const t = BattleCallOutController;

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHudController.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Color, Node, Vec3, UIOpacity, tween, Graphics, Label, UITransform, Tween, Sprite, BlockInputEvents } from 'cc';
import { AudioManager } from './AudioManager';
import { getNodeChildren, safeOff } from './NodeChildren';
import { BattleSummonButtonView } from './BattleSummonButtonView';
import { BattleWaveInfoView } from './BattleWaveInfoView';
import { BattleAssetPaths } from './BattleAssetPaths';
import { ResourceLoadCache } from './ResourceLoadCache';
import { PlaythroughHudView } from './PlaythroughHudView';
import { HUAGUOSHAN_DEFENSE_CHAPTER_ID } from './BattleModeConstants';
import { GlobalFontManager } from './GlobalFontManager';

const t = createForOfIteratorHelperLoose;
const a = cclegacy;
const n = Color;
const i = Node;
const o = Vec3;
const s = UIOpacity;
const r = tween;
const l = Graphics;
const g = Label;
const p = UITransform;
const h = Tween;
const d = Sprite;
const u = BlockInputEvents;
const m = AudioManager;
const v = getNodeChildren;
const c = safeOff;
const f = BattleSummonButtonView;
const M = BattleWaveInfoView;
const y = BattleAssetPaths;
const C = ResourceLoadCache;
const R = PlaythroughHudView;
const T = HUAGUOSHAN_DEFENSE_CHAPTER_ID;
const w = GlobalFontManager;

var k = -70;
var S = .8775;
var _ = .12;
var B = .07999999999999999;
var D = .06666666666666667;
var x = 1.0066666666666666;
var L = Math.max(0,.8866666666666665);
var b = new n(36,31,27,255);
var N = Math.round(127.5);
var P = "百鬼夜行";
var F = "BattleDamageMvpInfo";
var A = "BattleDamageMvpIcon";
var O = "BattleDamageMvpLabel";
var E = "BattleDamageMvpRankingLayer";
var V = "BattleDamageMvpRankingPanel";
var I = "Name";
var H = "Damage";
var W = "伤害最高:暂无";
var z = 516;
var q = 39;
var U = 31.5;
var Y = new WeakMap;
var j = new WeakMap;

export class BattleHudController {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        var t=this;
        this.summonButtonView=void 0,this.waveInfoView=void 0,this.playthroughHudView=void 0,this.scaledBattleControlNodes=new WeakSet,this.wasSummonReady=!1,this.firstBattleTutorialFreeSummon=!1,this.waveTipSerial=0,this.waveTipNode=null,this.damageMvpRoot=null,this.damageMvpContent=null,this.damageMvpLabel=null,this.damageMvpIconSpriteFrame=null,this.damageMvpIconLoading=!1,this.damageMvpAnimating=!1,this.damageMvpAnimationSerial=0,this.damageMvpRefreshTimer=0,this.lastDamageMvpText="",this.damageMvpRankingLayer=null,this.damageMvpRankingPanel=null,this.damageMvpRankingBackgroundSpriteFrame=null,this.damageMvpRankingBackgroundLoading=!1,this.damageMvpRankingVisible=!1,this.deps=e,this.summonButtonView=new f({
            assets:e.assets,getRoot:function(){
                return e.summonButtonRoot
            },ensureTransform:function(t,a,n){
                return e.context.ensureTransform(t,a,n)
            },getNodeChildCount:function(t){
                return e.context.getNodeChildCount(t)
            },onReady:function(){
                return t.refreshSummonButtonProgress()
            }
        }),this.waveInfoView=new M({
            getWaveLabel:function(){
                return e.waveLabel
            },ensureTransform:function(t,a,n){
                return e.context.ensureTransform(t,a,n)
            }
        }),this.playthroughHudView=new R({
            getParent:function(){
                return e.context.pageRoot.getChildByName("TopHudRoot")
            },isAlive:function(){
                return e.context.isAlive()
            },getCurrentCycle:function(){
                var t;
                return null!=(t=e.getRunConfig().currentCycle)?t:1
            }
        }),e.context.onDispose((function(){
            return t.playthroughHudView.dispose()
        }))
    }
    configureLabels() {
        this.applyResourceLabelPolicy(this.deps.pantaoLabel)
    }
    layoutTopHud() {
        this.applyTopHudLayout()
    }
    layoutBoardAnchoredControls() {
        this.layoutPassiveSkills(),this.shiftBattleContentDownExceptTopHudAndBackground(),this.shiftActiveSkillButtonsWithPassiveRow(),this.shiftSummonButtonDown(),this.shiftHandAndRealmControlsUp()
    }
    scaleBattleControlButtons() {
        this.scaleNodeTransformFromBase(this.deps.summonButtonRoot,1.2),this.scaleNodeTransformFromBase(this.deps.context.findNode("ActiveSkillIconLeft"),S),this.scaleNodeTransformFromBase(this.deps.context.findNode("ActiveSkillIconRight"),S)
    }
    refreshPantao(e) {
        this.deps.pantaoLabel&&(this.deps.pantaoLabel.string=""+e),this.refreshSummonButtonProgress()
    }
    refreshWaveLabel() {
        var e=this.deps.waveLabel;
        e&&(e.color=new n(255,255,255,255),this.updateWaveLabel(1,0))
    }
    preloadWaveStartTip() {

    }
    updateWaveLabel(e,t,a) {
        void 0===a&&(a="battle");
        var n=this.deps.getRunConfig();
        this.waveInfoView.refresh(n.difficulty,"hyakki_yagyo"===a?P:this.deps.getTrialTitle(),e,t>0?t:n.waveCount,n.chapterId===T)
    }
    showWaveStartTip(e,t,a) {
        (void 0===a&&(a="battle"),t<=0||!this.deps.context.isAlive())||++this.waveTipSerial===this.waveTipSerial&&this.deps.context.isAlive()&&this.createWaveStartTip(e,t,a)
    }
    createWaveStartTip(e,t,a) {
        var n,l,g=this,p=null!=(n=this.deps.context.getEffectRoot())?n:this.deps.context.pageRoot;
        if(null!=p&&p.isValid){
            this.destroyWaveTipNode();
            var h=this.getWaveTipWidth(p),d=new i("BattleWaveStartTip");
            this.deps.context.ensureTransform(d,h,67),d.setPosition(new o(0,154,0));
            var u=this.createWaveTipBackground(d,h),m=null!=(l=u.getComponent(s))?l:u.addComponent(s);
            m.opacity=0;
            var v=this.isFinalWaveTip(e,t,a),c=this.createWaveTipLabel(d,this.formatWaveTipText(e,t,a),Math.max(120,h-120),v,"hyakki_yagyo"===a);
            c.opacity=0,p.addChild(d),this.deps.context.setNodeLayerRecursive(d,p.layer),d.setSiblingIndex(this.deps.context.getNodeChildCount(p)-1),this.waveTipNode=d,r(u).to(_,{
                scale:o.ONE
            },{
                easing:"quadOut"
            }).delay(x).to(.13333333333333333,{
                scale:new o(1,.018,1)
            },{
                easing:"quadIn"
            }).start(),r(m).to(.24,{
                opacity:255
            },{
                easing:"quadOut",onUpdate:function(){
                    return g.redrawWaveTipBackground(u,h,m.opacity)
                }
            }).delay(L).to(.24,{
                opacity:0
            },{
                easing:"quadIn",onUpdate:function(){
                    return g.redrawWaveTipBackground(u,h,m.opacity)
                }
            }).call((function(){
                g.waveTipNode===d&&(g.waveTipNode=null),d.destroy()
            })).start(),r(c).delay(.078).to(B,{
                opacity:255
            },{
                easing:"quadOut"
            }).delay(.86).to(D,{
                opacity:0
            },{
                easing:"quadIn"
            }).start()
        }
    }
    createWaveTipBackground(e,t) {
        var a=new i("BattleWaveStartTipBackground");
        return this.deps.context.ensureTransform(a,t,67),a.setPosition(o.ZERO),a.setScale(new o(1,.018,1)),this.deps.context.removeConflictingRenderable(a,[l]),a.addComponent(s).opacity=0,this.redrawWaveTipBackground(a,t,0),e.addChild(a),a
    }
    redrawWaveTipBackground(e,t,a) {
        var i;
        if(e.isValid){
            var o=null!=(i=e.getComponent(l))?i:e.addComponent(l),s=Math.round(N*Math.max(0,Math.min(255,a))/255);
            o.clear(),o.fillColor=new n(b.r,b.g,b.b,s),o.rect(.5*-t,-33.5,t,67),o.fill()
        }
    }
    createWaveTipLabel(e,t,a,r,l) {
        var p,h;
        void 0===l&&(l=!1);
        var d=new i("BattleWaveStartTipText");
        this.deps.context.ensureTransform(d,a,67),d.setPosition(o.ZERO),this.deps.context.removeConflictingRenderable(d,[g]);
        var u=null!=(p=d.getComponent(g))?p:d.addComponent(g);
        u.string=t,u.fontSize=r?38:37,u.lineHeight=r?46:44,u.color=r||l?new n(255,64,46,255):new n(255,238,190,255),u.horizontalAlign=g.HorizontalAlign.CENTER,u.verticalAlign=g.VerticalAlign.CENTER,u.enableWrapText=!1,u.overflow=g.Overflow.SHRINK,this.deps.context.setLabelOutline(u,3,new n(0,0,0,255));
        var m=null!=(h=d.getComponent(s))?h:d.addComponent(s);
        return e.addChild(d),m
    }
    getWaveTipWidth(e) {
        var t,a,n=e.getComponent(p),i=this.deps.context.pageRoot.getComponent(p),o=Math.max(null!=(t=null==n?void 0:n.contentSize.width)?t:0,null!=(a=null==i?void 0:i.contentSize.width)?a:0,760);
        return Math.ceil(o+80)
    }
    formatWaveTipText(e,t,a) {
        void 0===a&&(a="battle");
        var n=Math.max(1,Math.floor(e)),i=Math.max(n,Math.floor(t));
        if("hyakki_yagyo"===a)return"百鬼夜行 第 "+n+"/"+i+" 波";
        if(this.deps.getRunConfig().chapterId===T)return"第"+n+"波";
        if(this.isFinalWaveTip(n,i)){
            var o,s=null==(o=this.deps.getBossNameForWave(n))?void 0:o.trim();
            return s?"最后一波  "+s+"来袭":"最后一波"
        }return"第 "+n+"/"+i+" 波"
    }
    isFinalWaveTip(e,t,a) {
        return void 0===a&&(a="battle"),"hyakki_yagyo"===a||this.deps.getRunConfig().chapterId,t>1&&Math.floor(e)>=Math.floor(t)
    }
    destroyWaveTipNode() {
        var e=this.waveTipNode;
        null!=e&&e.isValid?(this.stopWaveTipTweens(e),e.destroy(),this.waveTipNode=null):this.waveTipNode=null
    }
    stopWaveTipTweens(e) {
        h.stopAllByTarget(e);
        var a=e.getComponent(s);
        a&&h.stopAllByTarget(a);
        for(var n,i=t(v(e)); !(n=i()).done;
        ){
            var o=n.value;
            this.stopWaveTipTweens(o)
        }
    }
    refreshSummonCostLabel() {
        var e=this.deps.getSimulator();
        this.deps.summonCostLabel&&e&&(this.deps.summonCostLabel.string=this.firstBattleTutorialFreeSummon?"0":""+e.getNextPlayerEnlistCost(),this.refreshSummonButtonProgress())
    }
    setFirstBattleTutorialFreeSummon(e) {
        this.firstBattleTutorialFreeSummon=e,this.refreshSummonCostLabel()
    }
    setupSummonButtonProgress() {
        this.summonButtonView.setup(),this.setupDamageMvpInfo(),this.refreshSummonButtonProgress(),this.refreshDamageMvp()
    }
    refreshSummonButtonProgress() {
        var e=this.deps.getSimulator();
        if(!e)return this.wasSummonReady=!1,void this.summonButtonView.setDisabled();
        var t=this.firstBattleTutorialFreeSummon?0:e.getNextPlayerEnlistCost(),a=e.getRice(),n=Math.max(0,Math.min(1,t>0?a/t:1)),i=n>=1&&"playing"===e.getResult();
        this.playSummonReadySfxIfNeeded(i),this.summonButtonView.refresh(n,i)
    }
    stopSummonButtonReadyPulse() {
        this.summonButtonView.stopReadyPulse()
    }
    updateDamageMvp(e) {
        this.damageMvpRefreshTimer-=Math.max(0,e),this.damageMvpRefreshTimer>0||(this.damageMvpRefreshTimer=.35,this.refreshDamageMvp())
    }
    refreshDamageMvp() {
        var e,t;
        this.setupDamageMvpInfo();
        var a=null!=(e=null==(t=this.deps.getSimulator())?void 0:t.getTopDamageSource())?e:null;
        this.setDamageMvpText("伤害最高:"+(a?this.formatDamageMvpSourceLabel(a):"暂无")),this.refreshDamageMvpRankingPanel()
    }
    setupDamageMvpInfo() {
        var e,t,a,r,l=this.deps.summonButtonRoot;
        if(null==l||!l.isValid)return this.hideDamageMvpRankingPanel(),this.damageMvpRoot=null,this.damageMvpContent=null,this.damageMvpLabel=null,this.damageMvpAnimating=!1,this.damageMvpRankingLayer=null,void(this.damageMvpRankingPanel=null);
        var p=null!=(e=l.parent)?e:this.deps.context.pageRoot,h=l.getChildByName(F);
        null!=h&&h.isValid&&h.parent!==p&&(h.removeFromParent(),p.addChild(h));
        var u=null!=(t=this.damageMvpRoot)&&t.isValid&&this.damageMvpRoot.parent===p?this.damageMvpRoot:null!=(a=p.getChildByName(F))?a:h;
        u||(u=new i(F),p.addChild(u)),u.parent!==p&&(u.removeFromParent(),p.addChild(u)),this.damageMvpRoot=u,this.deps.context.ensureTransform(u,300,42);
        var m="playing"===(null==(r=this.deps.getSimulator())?void 0:r.getResult());
        u.active=l.active&&m,u.active||this.hideDamageMvpRankingPanel(),u.setPosition(this.getDamageMvpInfoPosition(p,l)),u.setSiblingIndex(this.deps.context.getNodeChildCount(p)-1),c(u,i.EventType.TOUCH_START,this.stopDamageMvpTouch,this),c(u,i.EventType.TOUCH_END,this.onDamageMvpTap,this),u.on(i.EventType.TOUCH_START,this.stopDamageMvpTouch,this),u.on(i.EventType.TOUCH_END,this.onDamageMvpTap,this);
        var v,f=this.getOrCreateChild(u,"BattleDamageMvpContent");
        (this.deps.context.ensureTransform(f,300,42),this.damageMvpContent!==f)&&(f.setPosition(o.ZERO),f.setScale(o.ONE),(null!=(v=f.getComponent(s))?v:f.addComponent(s)).opacity=255);
        this.damageMvpContent=f,this.moveLegacyDamageMvpChild(u,f,A),this.moveLegacyDamageMvpChild(u,f,O);
        var M=this.getOrCreateChild(f,A),y=this.deps.context.keepSpriteOnly(M);
        y.sizeMode=d.SizeMode.CUSTOM,y.spriteFrame=this.damageMvpIconSpriteFrame;
        var C=this.getOrCreateChild(f,O),R=this.deps.context.keepLabelOnly(C);
        this.damageMvpAnimating||(R.string=this.lastDamageMvpText||W),R.fontSize=26.4,R.lineHeight=34,R.color=new n(255,238,190,255),R.horizontalAlign=g.HorizontalAlign.CENTER,R.verticalAlign=g.VerticalAlign.CENTER,R.enableWrapText=!1,R.overflow=g.Overflow.SHRINK,this.deps.context.setLabelOutline(R,3,new n(0,0,0,255)),w.applyToLabel(R),this.damageMvpLabel=R,this.layoutDamageMvpContent(R.string),this.deps.context.setNodeLayerRecursive(u,l.layer),this.ensureDamageMvpIconSpriteFrame()
    }
    stopDamageMvpTouch(e) {
        e.propagationStopped=!0
    }
    onDamageMvpTap(e) {
        var t;
        e.propagationStopped=!0,null!=(t=this.damageMvpRoot)&&t.isValid&&this.damageMvpRoot.active&&(this.damageMvpRankingVisible?this.hideDamageMvpRankingPanel():this.showDamageMvpRankingPanel())
    }
    showDamageMvpRankingPanel() {
        this.damageMvpRankingVisible=!0,this.refreshDamageMvpRankingPanel()
    }
    hideDamageMvpRankingPanel() {
        var e,t;
        this.damageMvpRankingVisible=!1,null!=(e=this.damageMvpRankingLayer)&&e.isValid&&(this.damageMvpRankingLayer.active=!1),null!=(t=this.damageMvpRankingPanel)&&t.isValid&&(this.damageMvpRankingPanel.active=!1)
    }
    onDamageMvpDismissLayerTap(e) {
        e.propagationStopped=!0,this.hideDamageMvpRankingPanel()
    }
    refreshDamageMvpRankingPanel() {
        var e,t;
        if(this.damageMvpRankingVisible){
            var a=this.ensureDamageMvpRankingPanel();
            if(null!=a&&a.isValid){
                var i=(null!=(e=null==(t=this.deps.getSimulator())?void 0:t.getDamageSourceRanking(6))?e:[]).slice(0,6),s=680;
                this.deps.context.ensureTransform(a,z,s),a.setPosition(o.ZERO),a.active=!0;
                var r=a.getComponent(d);
                r&&(r.sizeMode=d.SizeMode.CUSTOM,r.type=d.Type.SLICED,r.spriteFrame=this.damageMvpRankingBackgroundSpriteFrame),this.getOrCreateDamageMvpRankingLabel(a,"BattleDamageMvpRankingTitle",450,45,0,this.getDamageMvpRankingTitleY(s),36,new n(255,238,190,255),g.HorizontalAlign.CENTER).string="伤害排行";
                var l=this.getOrCreateDamageMvpRankingLabel(a,"BattleDamageMvpRankingEmpty",450,q,0,this.getDamageMvpRankingRowY(s,0),U,new n(255,238,190,255),g.HorizontalAlign.CENTER);
                l.string="暂无伤害数据",l.node.active=0===i.length;
                for(var p=0; p<6;
                p+=1){
                    var h,u,m,v=this.ensureDamageMvpRankingRow(a,p,this.getDamageMvpRankingRowY(s,p)),c=null!=(h=i[p])?h:null;
                    if(v.active=!!c,c){
                        var f=null==(u=v.getChildByName(I))?void 0:u.getComponent(g),M=null==(m=v.getChildByName(H))?void 0:m.getComponent(g);
                        f&&(f.string=p+1+". "+this.formatDamageMvpSourceLabel(c)),M&&(M.string=this.formatDamageMvpDamage(c.damage))
                    }
                }var y,C,R=this.damageMvpRankingLayer;
                if(null!=R&&R.isValid)R.active=!0,this.deps.context.setNodeLayerRecursive(R,null!=(y=null==(C=R.parent)?void 0:C.layer)?y:R.layer),R.setSiblingIndex(this.deps.context.getNodeChildCount(R.parent)-1);
                a.setSiblingIndex(this.deps.context.getNodeChildCount(a.parent)-1)
            }
        }else this.hideDamageMvpRankingPanel()
    }
    ensureDamageMvpRankingPanel() {
        var e,t,a=this.ensureDamageMvpRankingLayer();
        if(null==a||!a.isValid)return null;
        var n=null!=(e=this.damageMvpRankingPanel)&&e.isValid&&this.damageMvpRankingPanel.parent===a?this.damageMvpRankingPanel:a.getChildByName(V),o=null==(t=this.damageMvpRoot)?void 0:t.getChildByName(V);
        !n&&null!=o&&o.isValid&&o.parent!==a?(o.removeFromParent(),a.addChild(o),n=o):n&&null!=o&&o.isValid&&o!==n&&(o.removeFromParent(),o.destroy()),n||(n=new i(V),a.addChild(n)),n.parent!==a&&(n.removeFromParent(),a.addChild(n)),this.damageMvpRankingPanel=n,this.deps.context.ensureTransform(n,z,680);
        var s=this.deps.context.keepSpriteOnly(n);
        return s.sizeMode=d.SizeMode.CUSTOM,s.type=d.Type.SLICED,s.spriteFrame=this.damageMvpRankingBackgroundSpriteFrame,null!=n.getComponent(u)||n.addComponent(u),c(n,i.EventType.TOUCH_START,this.stopDamageMvpTouch,this),c(n,i.EventType.TOUCH_END,this.stopDamageMvpTouch,this),n.on(i.EventType.TOUCH_START,this.stopDamageMvpTouch,this),n.on(i.EventType.TOUCH_END,this.stopDamageMvpTouch,this),this.ensureDamageMvpRankingBackgroundSpriteFrame(),n
    }
    ensureDamageMvpRankingLayer() {
        var e,t,a=null!=(e=this.deps.context.getEffectRoot())?e:this.deps.context.pageRoot;
        if(null==a||!a.isValid)return null;
        var n=null!=(t=this.damageMvpRankingLayer)&&t.isValid&&this.damageMvpRankingLayer.parent===a?this.damageMvpRankingLayer:a.getChildByName(E);
        n||(n=new i(E),a.addChild(n)),n.parent!==a&&(n.removeFromParent(),a.addChild(n)),this.damageMvpRankingLayer=n;
        var s=this.getDamageMvpRankingLayerSize(a);
        return this.deps.context.ensureTransform(n,s.width,s.height),n.setPosition(o.ZERO),n.active=this.damageMvpRankingVisible,n.layer=a.layer,null!=n.getComponent(u)||n.addComponent(u),c(n,i.EventType.TOUCH_START,this.stopDamageMvpTouch,this),c(n,i.EventType.TOUCH_END,this.onDamageMvpDismissLayerTap,this),c(n,i.EventType.TOUCH_CANCEL,this.onDamageMvpDismissLayerTap,this),n.on(i.EventType.TOUCH_START,this.stopDamageMvpTouch,this),n.on(i.EventType.TOUCH_END,this.onDamageMvpDismissLayerTap,this),n.on(i.EventType.TOUCH_CANCEL,this.onDamageMvpDismissLayerTap,this),n.setSiblingIndex(this.deps.context.getNodeChildCount(a)-1),n
    }
    getDamageMvpRankingLayerSize(e) {
        var t=e.getComponent(p),a=null==t?void 0:t.contentSize;
        return{
            width:null!=a&&a.width&&a.width>0?a.width:720,height:null!=a&&a.height&&a.height>0?a.height:1080
        }
    }
    ensureDamageMvpRankingRow(e,t,a) {
        var i=this.getOrCreateChild(e,"BattleDamageMvpRankingRow_"+t),s=450;
        this.deps.context.ensureTransform(i,s,q),i.setPosition(new o(0,a,0));
        var r=Math.max(120,288);
        return this.getOrCreateDamageMvpRankingLabel(i,I,r,q,.5*r-225,0,U,new n(255,238,190,255),g.HorizontalAlign.LEFT),this.getOrCreateDamageMvpRankingLabel(i,H,144,q,153,0,U,new n(255,218,92,255),g.HorizontalAlign.RIGHT),i
    }
    getOrCreateDamageMvpRankingLabel(e,t,a,i,s,r,l,p,h) {
        var d=this.getOrCreateChild(e,t);
        d.active=!0,this.deps.context.ensureTransform(d,a,i),d.setPosition(new o(s,r,0));
        var u=this.deps.context.keepLabelOnly(d);
        return u.fontSize=l,u.lineHeight=i,u.color=p,u.horizontalAlign=h,u.verticalAlign=g.VerticalAlign.CENTER,u.enableWrapText=!1,u.overflow=g.Overflow.SHRINK,this.deps.context.setLabelOutline(u,3,new n(0,0,0,255)),w.applyToLabel(u),u
    }
    getDamageMvpRankingTitleY(e) {
        return.5*e-24-22.5
    }
    getDamageMvpRankingRowY(e,t) {
        return this.getDamageMvpRankingTitleY(e)-22.5-6-19.5-42*t
    }
    ensureDamageMvpRankingBackgroundSpriteFrame() {
        var e=this;
        this.damageMvpRankingBackgroundSpriteFrame?this.applyDamageMvpRankingBackgroundSpriteFrame():this.damageMvpRankingBackgroundLoading||(this.damageMvpRankingBackgroundLoading=!0,C.loadSpriteFrame(y.ui.tipsBackground,(function(t,a){
            e.damageMvpRankingBackgroundLoading=!1,!t&&a?(e.damageMvpRankingBackgroundSpriteFrame=a,e.applyDamageMvpRankingBackgroundSpriteFrame()):console.warn("[BattleHudController] Failed to load damage ranking background: "+y.ui.tipsBackground,t)
        })))
    }
    applyDamageMvpRankingBackgroundSpriteFrame() {
        var e,t=null==(e=this.damageMvpRankingPanel)?void 0:e.getComponent(d);
        t&&this.damageMvpRankingBackgroundSpriteFrame&&(t.spriteFrame=this.damageMvpRankingBackgroundSpriteFrame)
    }
    getOrCreateChild(e,t) {
        var a=e.getChildByName(t);
        return a||(a=new i(t),e.addChild(a)),a
    }
    moveLegacyDamageMvpChild(e,t,a) {
        var n=e.getChildByName(a);
        n&&n.parent!==t&&(n.removeFromParent(),t.addChild(n))
    }
    getSummonButtonHeight(e) {
        var t=e.getComponent(p);
        return null!=t&&t.contentSize.height&&t.contentSize.height>0?t.contentSize.height:90
    }
    getDamageMvpInfoPosition(e,t) {
        var a=e.getChildByName("HandRoot");
        if(null!=a&&a.isValid){
            var n=this.getHandAreaBottomY(a),i=this.getNodeTopY(t);
            return new o(t.position.x,.5*(n+i)+7,t.position.z)
        }return new o(t.position.x,t.position.y-.5*this.getSummonButtonHeight(t)-44+7,t.position.z)
    }
    getHandAreaBottomY(e) {
        for(var a,n,i=null,o=t(v(e)); !(n=o()).done;
        ){
            var s=n.value;
            if(s.name.startsWith("HandSlot_")&&s.active&&s.getComponent(p)){
                var r=e.position.y+this.getNodeBottomY(s)*Math.abs(e.scale.y);
                i=null===i?r:Math.min(i,r)
            }
        }return null!=(a=i)?a:this.getNodeBottomY(e)
    }
    getNodeTopY(e) {
        var t=e.getComponent(p);
        return t?e.position.y+t.contentSize.height*Math.abs(e.scale.y)*(1-t.anchorY):e.position.y
    }
    getNodeBottomY(e) {
        var t=e.getComponent(p);
        return t?e.position.y-t.contentSize.height*Math.abs(e.scale.y)*t.anchorY:e.position.y
    }
    ensureDamageMvpIconSpriteFrame() {
        var e=this;
        this.damageMvpIconSpriteFrame?this.applyDamageMvpIconSpriteFrame():this.damageMvpIconLoading||(this.damageMvpIconLoading=!0,C.loadSpriteFrame(y.ui.mvp,(function(t,a){
            e.damageMvpIconLoading=!1,!t&&a?(e.damageMvpIconSpriteFrame=a,e.applyDamageMvpIconSpriteFrame()):console.warn("[BattleHudController] Failed to load damage MVP icon: "+y.ui.mvp,t)
        })))
    }
    applyDamageMvpIconSpriteFrame() {
        var e,t,a=null==(e=this.damageMvpContent)?void 0:e.getChildByName(A),n=null==a?void 0:a.getComponent(d);
        n&&this.damageMvpIconSpriteFrame&&(n.spriteFrame=this.damageMvpIconSpriteFrame,this.layoutDamageMvpContent((null==(t=this.damageMvpLabel)?void 0:t.string)||this.lastDamageMvpText||W))
    }
    setDamageMvpText(e) {
        var t,a,n=this.lastDamageMvpText;
        if((this.lastDamageMvpText!==e||null==(t=this.damageMvpLabel)||!t.isValid)&&(this.lastDamageMvpText=e,null!=(a=this.damageMvpLabel)&&a.isValid))return n?void this.playDamageMvpChangeAnimation(e):(this.damageMvpLabel.string=e,this.layoutDamageMvpContent(e),void this.resetDamageMvpContentPose(255))
    }
    playDamageMvpChangeAnimation(e) {
        var t,a=this,n=this.damageMvpLabel,i=this.damageMvpContent;
        if(null!=n&&n.isValid&&null!=i&&i.isValid){
            var l=null!=(t=i.getComponent(s))?t:i.addComponent(s),g=++this.damageMvpAnimationSerial;
            this.damageMvpAnimating=!0,h.stopAllByTarget(i),h.stopAllByTarget(l),i.setPosition(o.ZERO),i.setScale(o.ONE),l.opacity=255,r(i).to(.2,{
                position:new o(0,22,0)
            },{
                easing:"quadIn"
            }).call((function(){
                g===a.damageMvpAnimationSerial&&(n.isValid&&i.isValid?(n.string=e,a.layoutDamageMvpContent(e),i.setPosition(new o(0,-18,0)),i.setScale(o.ONE),l.opacity=0,r(i).to(.28,{
                    position:o.ZERO
                },{
                    easing:"quadOut"
                }).call((function(){
                    g===a.damageMvpAnimationSerial&&(i.setPosition(o.ZERO),i.setScale(o.ONE),l.opacity=255,a.damageMvpAnimating=!1)
                })).start(),r(l).to(.28,{
                    opacity:255
                },{
                    easing:"quadOut"
                }).start()):a.damageMvpAnimating=!1)
            })).start(),r(l).to(.2,{
                opacity:0
            },{
                easing:"quadIn"
            }).start()
        }else this.damageMvpAnimating=!1
    }
    resetDamageMvpContentPose(e) {
        var t,a=this.damageMvpContent;
        if(this.damageMvpAnimating=!1,null!=a&&a.isValid){
            h.stopAllByTarget(a),a.setPosition(o.ZERO),a.setScale(o.ONE);
            var n=null!=(t=a.getComponent(s))?t:a.addComponent(s);
            h.stopAllByTarget(n),n.opacity=e
        }
    }
    layoutDamageMvpContent(e) {
        var t,a,n=this.damageMvpContent,i=this.damageMvpLabel;
        if(null!=n&&n.isValid&&null!=i&&i.isValid){
            var s=n.getChildByName(A),r=i.node;
            if(null!=s&&s.isValid&&null!=r&&r.isValid){
                var l=this.getDamageMvpIconSize();
                this.deps.context.ensureTransform(s,l.width,l.height),this.deps.context.ensureTransform(r,this.getDamageMvpLabelWidth(e),42);
                var g=null!=(t=null==(a=r.getComponent(p))?void 0:a.contentSize.width)?t:118,h=l.width+8+g;
                s.setPosition(new o(.5*-h+.5*l.width,0,0)),r.setPosition(new o(.5*h-.5*g,0,0))
            }
        }
    }
    getDamageMvpIconSize() {
        var e,t,a,n,i=this.damageMvpIconSpriteFrame,o=(null==i||null==(e=i.originalSize)?void 0:e.width)||(null==i||null==(t=i.rect)?void 0:t.width)||77,s=(null==i||null==(a=i.originalSize)?void 0:a.height)||(null==i||null==(n=i.rect)?void 0:n.height)||27;
        return{
            width:Math.max(1,Math.ceil(.8*o)),height:Math.max(1,Math.ceil(.8*s))
        }
    }
    getDamageMvpLabelMaxWidth() {
        return Math.max(118,300-this.getDamageMvpIconSize().width-8)
    }
    getDamageMvpLabelWidth(e) {
        for(var t=0,a=0,n=Array.from(e); a<n.length;
        a++){
            var i=n[a];
            /[\u3400-\u9fff]/.test(i)?t+=.92:":"===i||"："===i?t+=.34:/[0-9]/.test(i)?t+=.56:/[A-Z]/.test(i)?t+=.68:t+=.58
        }var o=Math.ceil(26.4*t)+8;
        return Math.max(118,Math.min(this.getDamageMvpLabelMaxWidth(),o))
    }
    formatDamageMvpDamage(e) {
        var t=Math.max(0,Math.floor(Number.isFinite(e)?e:0));
        return t>=1e8?this.formatCompactDamageValue(t/1e8,t>=1e9?1:2)+"亿":t>=1e4?this.formatCompactDamageValue(t/1e4,t>=1e5?1:2)+"万":t.toString()
    }
    formatCompactDamageValue(e,t) {
        return e.toFixed(t).replace(/\.0+$/,"").replace(/(\.\d*[1-9])0+$/,"$1")
    }
    formatDamageMvpSourceLabel(e) {
        var t,a,n,i=(e.label||e.key).trim();
        if(!i)return"暂无";
        var o=i.replace(/_lv\d+$/i,""),s="weapon_skill"===e.category?null!=(t=o.split(":").pop())?t:o:"",r={
            blade:"如意金箍棒",spear:"降妖宝杖",bow:"紧箍咒",hammer:"九齿钉耙",hero_wukong:"悟空",hero_di_bajie:"八戒",hero_di_lijing:"李靖",hero_di_shaseng:"沙僧",hero_di_weizheng:"魏征",hero_tian_change:"嫦娥",hero_tian_nezha:"哪吒",hero_tian_yangjian:"杨戬",hero_youming_mamian:"马面",hero_youming_mengpo:"孟婆",hero_youming_niutou:"牛头",hero_niuma:"牛马",hero_wangpo:"王婆",hero_youming_yanwang:"阎王",hero_hgs_tangseng:"唐僧",eq_skill_weapon_swk_jgb_high:"金箍破阵",eq_skill_weapon_bajie_boss_slam:"九齿旋风",eq_skill_weapon_shaseng_quicksand_rift:"流沙卷浪",eq_skill_weapon_weizheng_arrow_rain:"天刑箭雨",eq_skill_weapon_lijing_pagoda_barrage:"天王箭雨",eq_skill_weapon_change_moonfall:"月刃流光",eq_skill_weapon_nezha_fire_wheel_path:"风火巡天",eq_skill_weapon_yangjian_heaven_spear_rain:"三尖枪雨",eq_skill_weapon_yanwang_talisman_curse:"阎罗符令",eq_skill_weapon_mengpo_soup_curse:"忘川汤引",eq_skill_weapon_mamian_ghost_fire:"幽冥鬼火",eq_skill_weapon_niutou_hellfire:"地府冥焰",eq_skill_weapon_niuma_online_overtime:"在线加班",eq_skill_weapon_wangpo_watermelon_bombs:"王婆卖瓜",eq_skill_weapon_tangseng_woodfish_barrage:"木鱼功德",eq_skill_weapon_tangseng_golden_body_crossing:"金光护体",eq_skill_weapon_tangseng_chant_speeddown:"紧箍诵咒",youming_huangquan_ghost_road:"黄泉鬼道",dijie_route_suppression:"地界镇道",tianjie_hand_attack_blessing:"天界祝攻",active_hyb:"八卦炉",active_yzyjp:"玉净瓶",active_tcl:"太初令",active_pgb:"判官笔",Passive_zhf:"招魂幡",Passive_zjhl:"紫金葫芦"
        };
        return null!=(a=null!=(n=r[o])?n:r[s])?a:o
    }
    applyResourceLabelPolicy(e) {
        e&&(e.enableWrapText=!1,e.overflow=g.Overflow.SHRINK)
    }
    applyTopHudLayout() {
        var e,t=this.deps.context.pageRoot.getChildByPath("TopHudRoot"),a=null==t?void 0:t.getChildByName("PauseButton"),n=null==t?void 0:t.getChildByName("PantaoRoot");
        if(t&&a&&n){
            a.setPosition(new o(-324,a.position.y,a.position.z)),n.setScale(.85,.85,1);
            var i=t.getComponent(p),s=.5*(null!=(e=null==i?void 0:i.width)?e:720),r=this.getNodeLeftX(a),l=9.75-s,g=Math.max(r,l),h=this.getNodeXForLeft(n,g);
            n.setPosition(new o(h,a.position.y-70.483,n.position.z)),n.setSiblingIndex(this.deps.context.getNodeChildCount(t)-1);
            var d=this.playthroughHudView.refresh();
            this.applyWaveLabelPlaythroughLayout(d)
        }
    }
    applyWaveLabelPlaythroughLayout(e) {
        var t,a=null==(t=this.deps.waveLabel)?void 0:t.node;
        if(null!=a&&a.isValid){
            if(e)return a.setPosition(new o(0,-78,a.position.z)),void a.setScale(.68,.68,1);
            a.setPosition(new o(0,-20,a.position.z)),a.setScale(1,1,1)
        }
    }
    getNodeLeftX(e) {
        var t=e.getComponent(p);
        return t?e.position.x-t.width*Math.abs(e.scale.x)*t.anchorX:e.position.x
    }
    getNodeXForLeft(e,t) {
        var a=e.getComponent(p);
        return a?t+a.width*Math.abs(e.scale.x)*a.anchorX:t
    }
    layoutPassiveSkills() {
        var e,t=this.deps.context.pageRoot.getChildByName("SkillRoot"),a=this.deps.context.pageRoot.getChildByName("BoardRoot");
        if(t&&a){
            var n=a.getComponent(p),i=null!=(e=null==n?void 0:n.height)?e:0,s=this.getLayoutBasePosition(a).y+.5*i;
            if(Number.isFinite(s)&&!(s<=-1e6)){
                var r=s+56+-63.155,l=this.getLayoutBasePosition(t);
                t.setPosition(new o(l.x,r,l.z))
            }
        }
    }
    shiftBattleContentDownExceptTopHudAndBackground() {
        for(var e,a=v(this.deps.context.pageRoot),n=t(a); !(e=n()).done;
        ){
            var i=e.value;
            "BackgroundRoot"!==i.name&&"TopHudRoot"!==i.name&&"SkillRoot"!==i.name&&this.setNodeOffsetFromBaseY(i,k)
        }
    }
    shiftActiveSkillButtonsWithPassiveRow() {
        this.setNodeOffsetFromBaseY(this.deps.context.pageRoot.getChildByName("ActiveSkillButtonLeft"),-34),this.setNodeOffsetFromBaseY(this.deps.context.pageRoot.getChildByName("ActiveSkillButtonRight"),-34)
    }
    shiftSummonButtonDown() {
        this.setNodeOffsetFromBaseY(this.deps.summonButtonRoot,-90)
    }
    shiftHandAndRealmControlsUp() {
        this.setNodeOffsetFromBaseY(this.deps.context.pageRoot.getChildByName("HandRoot"),-16),this.setNodeOffsetFromBaseY(this.deps.context.pageRoot.getChildByName("RealmIconRoot"),-36.212)
    }
    setNodeOffsetFromBaseY(e,t) {
        if(null!=e&&e.isValid){
            var a=this.getLayoutBasePosition(e);
            e.setPosition(new o(a.x,a.y+t,a.z))
        }
    }
    getLayoutBasePosition(e) {
        var t=Y.get(e);
        if(t)return t.clone();
        var a=e.position.clone();
        return Y.set(e,a.clone()),a
    }
    scaleNodeTransformFromBase(e,t) {
        if(null!=e&&e.isValid&&!(t<=0)){
            var a=e.getComponent(p);
            if(a){
                var n=j.get(a);
                if(!n){
                    var i=a.contentSize;
                    n={
                        width:i.width,height:i.height
                    },j.set(a,n)
                }a.setContentSize(n.width*t,n.height*t)
            }
        }
    }
    playSummonReadySfxIfNeeded(e) {
        e?(this.wasSummonReady||m.playEvent("battle.summon.ready"),this.wasSummonReady=!0):this.wasSummonReady=!1
    }
}

const e = BattleHudController;

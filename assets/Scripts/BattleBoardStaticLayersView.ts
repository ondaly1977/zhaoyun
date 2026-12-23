// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardStaticLayersView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Color, Node, Vec3, Graphics, Sprite, UIOpacity, Tween, tween, Label, UITransform } from 'cc';
import { getNodeChildren } from './NodeChildren';
import { BattleEnemyExitView } from './BattleEnemyExitView';
import { applySpriteFrameFullCanvas, applySpriteFrameFullCanvasAspectFit } from './SpriteFrameFit';

const t = createForOfIteratorHelperLoose;
const n = cclegacy;
const a = Color;
const r = Node;
const i = Vec3;
const s = Graphics;
const o = Sprite;
const l = UIOpacity;
const d = Tween;
const g = tween;
const u = Label;
const h = UITransform;
const p = getNodeChildren;
const c = BattleEnemyExitView;
const y = applySpriteFrameFullCanvas;
const m = applySpriteFrameFullCanvasAspectFit;

var S = new a(154,145,134,255);
var v = .637;
var C = "TangSengShakeRoot";
var f = "TangSengSprite";
var B = "TangSengDangerousHint";
var T = "DangerousPulse";
var w = 128;
var N = .625;
var L = "TangSengWarningBubble";
var b = "CallOutBossAngerBubble";
var F = 185;
var H = 1.4;
var A = "HuaguoshanDrumLayer";

export class BattleBoardStaticLayersView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        var t=this;
        this.dangerousHintActive=!1,this.tangSengShakeActive=!1,this.tangSengAttackActive=!1,this.tangSengAttackSerial=0,this.huaguoshanDrumTick=null,this.enemyExit=void 0,this.deps=e,this.enemyExit=new c({
            getCellPosition:function(e){
                return t.deps.getCellPosition(e)
            },getEnemyExitSpriteFrame:function(){
                return t.deps.getEnemyExitSpriteFrame()
            },ensureEnemyExitSpriteFrame:function(){
                return t.deps.ensureEnemyExitSpriteFrame()
            },ensureTransform:function(e,n,a){
                return t.deps.ensureTransform(e,n,a)
            }
        })
    }
    renderBoardGridLines() {
        var e,n=this.deps.getBoardRoot(),a=this.deps.getLayout(),o=this.deps.getMap();
        if(n&&a&&o){
            null==(e=n.getChildByName("BoardGridLines"))||e.destroy();
            var l=new r("BoardGridLines");
            this.deps.ensureTransform(l,a.computedBoardWidth,this.deps.getBoardHeight()),l.setPosition(new i(0,0,0));
            var d=l.addComponent(s);
            d.fillColor=S;
            for(var g,u=t(this.deps.getBoardGridLineRects()); !(g=u()).done;
            ){
                var h=g.value;
                d.rect(h.x,h.y,h.width,h.height),d.fill()
            }n.addChild(l)
        }
    }
    renderDivider() {
        var e;
        null==(e=this.deps.getBoardRoot().getChildByName("DividerPath"))||e.destroy()
    }
    renderEnemyExitLayer() {
        var e=this.deps.getBoardRoot(),t=this.deps.getLayout(),n=this.deps.getMap();
        e&&t&&n&&this.enemyExit.renderLayer(e,t,n,this.deps.getBoardHeight())&&this.bringDividerToTop()
    }
    renderHuaguoshanDrumLayer() {
        var e,t=this,n=this.deps.getBoardRoot(),a=this.deps.getLayout(),s=this.deps.getMap();
        if(n&&a&&s&&(this.clearHuaguoshanDrumLayer(),"map_huaguoshan_defense"===s.id)){
            var l=this.deps.getHuaguoshanDrumFrames();
            if(0!==l.length){
                var d=new r(A);
                this.deps.ensureTransform(d,a.computedBoardWidth,this.deps.getBoardHeight()),d.setPosition(i.ZERO);
                var g=new r("HuaguoshanQiaogu");
                this.deps.ensureTransform(g,180,180);
                var u=g.addComponent(o);
                u.spriteFrame=null!=(e=l[0])?e:null,u.sizeMode=o.SizeMode.CUSTOM,u.trim=!1,g.setScale(new i(.66,.66,1)),g.setPosition(new i(0,this.deps.getBoardHeight()/2+104,0)),d.addChild(g),n.addChild(d),this.setNodeLayerRecursive(d,n.layer),this.deps.placeBoardNodeBelowUnits(d);
                var h=0;
                this.huaguoshanDrumTick=function(){
                    var e;
                    g.isValid&&0!==l.length?(h=(h+1)%l.length,u.spriteFrame=null!=(e=l[h])?e:u.spriteFrame):t.clearHuaguoshanDrumTick()
                },this.deps.schedule(this.huaguoshanDrumTick,.28)
            }else this.deps.ensureHuaguoshanDrumFrames((function(){
                return t.renderHuaguoshanDrumLayer()
            }))
        }
    }
    playEnemyExitPulse(e) {
        this.enemyExit.playSpawnPulse(this.deps.getBoardRoot(),e)
    }
    playCallOutBossAnger(e) {
        var t,n=this,a=this.deps.getBoardRoot(),r=this.deps.getLayout(),s=null!=e?e:null==(t=this.deps.getMap())?void 0:t.enemySpawnCells[0];
        if(a&&r&&s){
            var o=this.deps.getCallOutBossAngerBubbleSpriteFrame();
            if(o){
                this.enemyExit.playAngerShake(a,s);
                var l=this.deps.getCellPosition(s);
                this.playCallOutBossAngerBubble(o,new i(l.x,l.y+r.cellHeight/2+88,0))
            }else this.deps.ensureCallOutBossAngerBubbleSpriteFrame((function(){
                return n.playCallOutBossAnger(s)
            }))
        }
    }
    renderTangSengLayer() {
        var e,t,n=this.deps.getBoardRoot(),a=this.deps.getLayout(),s=this.deps.getMap();
        if(n&&a&&s){
            var o=null!=(e=s.playerCoreCells)&&e.length?s.playerCoreCells:[s.playerCoreCell];
            if(s.coreSpritePath){
                var l=this.deps.getCoreSpriteFrame();
                return l?void this.renderSpriteCoreLayer(l,o):void this.deps.ensureCoreSpriteFrame()
            }if(s.coreLabel)this.renderTextCoreLayer(s.coreLabel,o);
            else if(this.deps.getTangSengSpriteFrame()){
                null==(t=n.getChildByName("TangSengLayer"))||t.destroy(),this.tangSengShakeActive=!1;
                var d=new r("TangSengLayer");
                this.deps.ensureTransform(d,a.computedBoardWidth,this.deps.getBoardHeight()),d.setPosition(new i(0,0,0)),d.addChild(this.createTangSengNode("PlayerTangSeng",s.playerCoreCell)),n.addChild(d),this.deps.placeBoardNodeBelowUnits(d)
            }else this.deps.ensureTangSengSpriteFrame()
        }
    }
    setTangSengAlert(e) {
        var t,n=this.deps.getBoardRoot(),a=null==n||null==(t=n.getChildByName("TangSengLayer"))?void 0:t.getChildByName("PlayerTangSeng"),r=null==a?void 0:a.getChildByName(C),i=null==r?void 0:r.getChildByName(f);
        if(i){
            if(!this.tangSengAttackActive){
                var s,l=e?this.deps.getTangSengAlertSpriteFrame():this.deps.getTangSengSpriteFrame();
                if(!l)return void(e?this.deps.ensureTangSengAlertSpriteFrame():this.deps.ensureTangSengSpriteFrame());
                var d=null!=(s=i.getComponent(o))?s:i.addComponent(o);
                d.spriteFrame=l,d.sizeMode=o.SizeMode.CUSTOM
            }this.setTangSengShakeActive(r,e),this.clearTangSengWarningBubble(),this.dangerousHintActive!==e&&(this.dangerousHintActive=e,this.setDangerousHintVisible(!1))
        }
    }
    playTangSengAttack() {
        var e,t=this,n=this.getTangSengSpriteNode();
        if(n){
            var a=this.deps.getTangSengAttackSpriteFrame();
            if(a){
                this.tangSengAttackSerial+=1;
                var r=this.tangSengAttackSerial;
                this.tangSengAttackActive=!0;
                var i=null!=(e=n.getComponent(o))?e:n.addComponent(o);
                i.spriteFrame=a,i.sizeMode=o.SizeMode.CUSTOM,this.deps.scheduleOnce((function(){
                    t.tangSengAttackSerial===r&&n.isValid&&(t.tangSengAttackActive=!1,t.restoreTangSengBaseSprite(n))
                }),.34)
            }else this.deps.ensureTangSengAttackSpriteFrame((function(){
                return t.playTangSengAttack()
            }))
        }
    }
    restoreTangSengBaseSprite(e) {
        var t,n=this.dangerousHintActive?this.deps.getTangSengAlertSpriteFrame():this.deps.getTangSengSpriteFrame();
        if(n){
            var a=null!=(t=e.getComponent(o))?t:e.addComponent(o);
            a.spriteFrame=n,a.sizeMode=o.SizeMode.CUSTOM
        }else this.dangerousHintActive?this.deps.ensureTangSengAlertSpriteFrame():this.deps.ensureTangSengSpriteFrame()
    }
    getTangSengSpriteNode() {
        var e,t;
        return null!=(e=null==(t=this.deps.getBoardRoot())||null==(t=t.getChildByName("TangSengLayer"))||null==(t=t.getChildByName("PlayerTangSeng"))||null==(t=t.getChildByName(C))?void 0:t.getChildByName(f))?e:null
    }
    playEnemySpawnIntroBubble() {
        var e=this,t=this.deps.getBoardRoot(),n=this.deps.getMap(),a=null==n?void 0:n.enemySpawnCells[0],r=this.deps.getEnemySpawnBubbleTextSpriteFrame();
        if(t&&a)if(r){
            var s=this.deps.getCellPosition(a);
            this.playSpeechBubble("EnemySpawnIntroBubble",r,new i(s.x,s.y+92,0))
        }else this.deps.ensureEnemySpawnBubbleTextSpriteFrame((function(){
            return e.playEnemySpawnIntroBubble()
        }))
    }
    clearTangSengWarningBubble() {
        this.destroyBoardFloatingNode(L)
    }
    setDangerousHintVisible(e) {
        var t=this.getOrCreateDangerousHintNode();
        if(t){
            t.active=e;
            var n=t.getChildByName(T),a=null==n?void 0:n.getComponent(l);
            if(!e)return n&&(d.stopAllByTarget(n),n.setScale(i.ONE)),void(a&&(d.stopAllByTarget(a),a.opacity=0));
            this.playDangerousHintPulse(n,a)
        }
    }
    getOrCreateDangerousHintNode() {
        var e=this.deps.getBoardRoot(),t=this.deps.getLayout(),n=this.deps.getMap();
        if(!e||!t||!n)return null;
        var a=this.getBoardUiOrRootChild(B);
        if(a)return this.attachNodeToBoardUiLayer(a),this.resizeDangerousHintNode(a),a;
        var s=this.deps.getDangerousTextSpriteFrame();
        if(!s)return this.deps.ensureDangerousTextSpriteFrame(),null;
        a=new r(B),this.deps.ensureTransform(a,w,w),a.setScale(new i(N,N,1));
        var o={
            x:n.playerCoreCell.x,y:Math.max(0,n.playerCoreCell.y-1)
        };
        a.setPosition(this.deps.getCellPosition(o)),a.active=!1;
        var d=this.createDangerousSpriteNode("DangerousBase",s),g=this.createDangerousSpriteNode(T,s);
        return g.addComponent(l).opacity=0,a.addChild(d),a.addChild(g),this.attachNodeToBoardUiLayer(a)?a:null
    }
    resizeDangerousHintNode(e) {
        this.deps.ensureTransform(e,w,w),e.setScale(new i(N,N,1));
        for(var n,a=t(p(e)); !(n=a()).done;
        ){
            var r=n.value;
            this.deps.ensureTransform(r,w,w)
        }
    }
    createDangerousSpriteNode(e,t) {
        var n=new r(e);
        this.deps.ensureTransform(n,w,w);
        var a=n.addComponent(o);
        return y(a,t),n
    }
    playDangerousHintPulse(e,t) {
        e&&t&&(d.stopAllByTarget(e),d.stopAllByTarget(t),e.setScale(i.ONE),t.opacity=255,g(e).repeatForever(g().set({
            scale:i.ONE
        }).to(.72,{
            scale:new i(2.1,2.1,1)
        },{
            easing:"sineOut"
        }).delay(.14)).start(),g(t).repeatForever(g().set({
            opacity:255
        }).to(.72,{
            opacity:0
        },{
            easing:"quadOut"
        }).delay(.14)).start())
    }
    playTangSengWarningBubble() {
        var e=this;
        if(this.dangerousHintActive){
            var t=this.deps.getBoardRoot(),n=null==t?void 0:t.getChildByName("TangSengLayer"),a=null==n?void 0:n.getChildByName("PlayerTangSeng"),r=this.deps.getTangSengWarningBubbleTextSpriteFrame();
            n&&a&&(r?this.playSpeechBubble(L,r,new i(a.position.x+100,a.position.y+118,0)):this.deps.ensureTangSengWarningBubbleTextSpriteFrame((function(){
                return e.playTangSengWarningBubble()
            })))
        }
    }
    playSpeechBubble(e,t,n,a) {
        var s,d,u=null!=(s=null!=a?a:this.deps.getBoardUiLayer())?s:this.deps.getBoardRoot();
        if(u){
            this.destroyBoardFloatingNode(e,u),null==(d=u.getChildByName(e))||d.destroy();
            var h=new r(e);
            this.deps.ensureTransform(h,120,80),h.setPosition(n),h.setScale(new i(.18,.18,1));
            var p=h.addComponent(o);
            y(p,t);
            var c=h.addComponent(l);
            c.opacity=255,u.addChild(h),this.setNodeLayerRecursive(h,u.layer),h.setSiblingIndex(this.deps.getNodeChildCount(u)-1),g(h).to(.16,{
                scale:new i(1.18,1.18,1)
            },{
                easing:"backOut"
            }).to(.12,{
                scale:new i(.94,.94,1)
            },{
                easing:"quadInOut"
            }).delay(.58).to(.26,{
                scale:new i(.12,.12,1)
            },{
                easing:"quadIn"
            }).call((function(){
                return h.destroy()
            })).start(),g(c).delay(.78).to(.36,{
                opacity:0
            },{
                easing:"quadIn"
            }).start()
        }
    }
    playCallOutBossAngerBubble(e,t) {
        var n,a,s=null!=(n=this.deps.getBoardUiLayer())?n:this.deps.getBoardRoot();
        if(s){
            this.destroyBoardFloatingNode(b,s),null==(a=s.getChildByName(b))||a.destroy();
            var d=new r(b);
            this.deps.ensureTransform(d,F,F),d.setPosition(t),d.setScale(new i(.14,.14,1));
            var u=d.addComponent(o);
            m(u,e,F,F);
            var h=d.addComponent(l);
            h.opacity=255,s.addChild(d),this.setNodeLayerRecursive(d,s.layer),d.setSiblingIndex(this.deps.getNodeChildCount(s)-1),g(d).to(.18,{
                scale:new i(1.18,1.18,1)
            },{
                easing:"backOut"
            }).to(.12,{
                scale:new i(1,1,1)
            },{
                easing:"quadInOut"
            }).delay(2.34).to(.36,{
                scale:new i(.1,.1,1)
            },{
                easing:"quadIn"
            }).call((function(){
                return d.destroy()
            })).start(),g(h).delay(2.52).to(.48,{
                opacity:0
            },{
                easing:"quadIn"
            }).start()
        }
    }
    renderAllCoreHearts() {
        this.renderCoreHearts("player")
    }
    renderCoreHearts(e,t) {
        var n,s,o,l,d,g=this;
        void 0===t&&(t=!1);
        var h=this.deps.getBoardRoot(),p=this.deps.getLayout(),c=this.deps.getMap();
        if(h&&p&&c){
            var y="player"===e?"PlayerCoreHearts":"EnemyCoreHearts";
            null==(n=h.getChildByName(y))||n.destroy(),null==(s=this.deps.getBoardUiLayer())||null==(s=s.getChildByName(y))||s.destroy();
            var m=this.deps.getCoreHp(e),S=null!=(o=null==m?void 0:m.hp)?o:0;
            if(!(((null==m?void 0:m.maxHp)||S)<=0))if(this.deps.getHeartSpriteFrame()){
                var v=new r(y),C=67.19999999999999,f=127.19999999999999;
                this.deps.ensureTransform(v,f,67.19999999999999);
                var B=("player"===e&&null!=(l=c.playerCoreCells)&&l.length?c.playerCoreCells:["player"===e?c.playerCoreCell:c.enemyCoreCell]).map((function(e){
                    return g.deps.getCellPosition(e)
                })),T=B.reduce((function(e,t){
                    return new i(e.x+t.x,e.y+t.y,0)
                }),i.ZERO);
                T.x/=B.length,T.y/=B.length,v.setPosition(new i(T.x,T.y+p.cellHeight/2+14,0));
                var w=this.createHeartNode(48);
                w.setPosition(new i(-30,0,0)),v.addChild(w),t&&this.playHeartIntro(w,0);
                var N=new r("HeartCountLabel");
                this.deps.ensureTransform(N,88,C),N.setPosition(new i(19.599999999999994,0,0));
                var L=N.addComponent(u);
                L.string="x"+Math.max(0,Math.floor(S)),L.fontSize=44,L.lineHeight=48,L.color=new a(255,249,226,255),L.horizontalAlign=u.HorizontalAlign.LEFT,L.verticalAlign=u.VerticalAlign.CENTER,L.enableOutline=!0,L.outlineColor=new a(0,0,0,255),L.outlineWidth=2,v.addChild(N);
                var b=null!=(d=this.deps.getBoardUiLayer())?d:h;
                b.addChild(v),this.setNodeLayerRecursive(v,b.layer)
            }else this.deps.ensureHeartSpriteFrame()
        }
    }
    bringDividerToTop() {
        var e=this.deps.getBoardRoot(),t=null==e?void 0:e.getChildByName("DividerPath");
        e&&t&&(this.deps.hasUnitsLayer()?this.deps.placeBoardNodeBelowUnits(t):t.setSiblingIndex(this.deps.getNodeChildCount(e)-1))
    }
    clearHuaguoshanDrumLayer() {
        var e;
        this.clearHuaguoshanDrumTick(),null==(e=this.deps.getBoardRoot())||null==(e=e.getChildByName(A))||e.destroy()
    }
    clearHuaguoshanDrumTick() {
        this.huaguoshanDrumTick&&(this.deps.unschedule(this.huaguoshanDrumTick),this.huaguoshanDrumTick=null)
    }
    createTangSengNode(e,t) {
        var n=this.deps.getLayout(),a=new r(e);
        this.deps.ensureTransform(a,89,122),a.getComponent(h).setAnchorPoint(.5,0);
        var s=this.deps.getCellPosition(t),l=s.y-n.cellHeight/2;
        a.setPosition(new i(s.x,l+5,0));
        var d=new r(C);
        this.deps.ensureTransform(d,89,122),d.setPosition(i.ZERO),a.addChild(d);
        var g=new r(f);
        this.deps.ensureTransform(g,89,122).setAnchorPoint(.5,0),g.setPosition(i.ZERO),d.addChild(g);
        var u=this.deps.getTangSengSpriteFrame();
        if(u){
            var p=g.addComponent(o);
            p.spriteFrame=u,p.sizeMode=o.SizeMode.CUSTOM;
            // 皮肤跑动帧(207x256)内容比原来的坐姿图大，按原显示大小归一（高度约与旧图一致）
            this.deps.ensureTransform(g,145,179)
        }return this.startTangSengBreathing(g),a
    }
    renderTextCoreLayer(e,t) {
        var n,s=this,o=this.deps.getBoardRoot(),l=this.deps.getLayout();
        if(o&&l&&0!==t.length){
            null==(n=o.getChildByName("TangSengLayer"))||n.destroy();
            var d=new r("TangSengLayer");
            this.deps.ensureTransform(d,l.computedBoardWidth,this.deps.getBoardHeight());
            var g=t.map((function(e){
                return s.deps.getCellPosition(e)
            })),h=g.reduce((function(e,t){
                return new i(e.x+t.x,e.y+t.y,0)
            }),i.ZERO);
            h.x/=g.length,h.y/=g.length;
            var p=new r("PlayerTangSeng");
            this.deps.ensureTransform(p,l.cellWidth*t.length,l.cellHeight),p.setPosition(h);
            var c=p.addComponent(u);
            c.string=e,c.fontSize=38,c.lineHeight=44,c.horizontalAlign=u.HorizontalAlign.CENTER,c.verticalAlign=u.VerticalAlign.CENTER,c.enableWrapText=!1,c.overflow=u.Overflow.SHRINK,c.color=new a(50,34,24,255),c.enableOutline=!0,c.outlineColor=new a(255,239,190,255),c.outlineWidth=2,d.addChild(p),o.addChild(d),this.deps.placeBoardNodeBelowUnits(d)
        }
    }
    renderSpriteCoreLayer(e,t) {
        var n,a=this,s=this.deps.getBoardRoot(),l=this.deps.getLayout();
        if(s&&l&&0!==t.length){
            null==(n=s.getChildByName("TangSengLayer"))||n.destroy();
            var d=new r("TangSengLayer");
            this.deps.ensureTransform(d,l.computedBoardWidth,this.deps.getBoardHeight());
            var g=t.map((function(e){
                return a.deps.getCellPosition(e)
            })),u=g.reduce((function(e,t){
                return new i(e.x+t.x,e.y+t.y,0)
            }),i.ZERO);
            u.x/=g.length,u.y/=g.length;
            var h=Math.min.apply(Math,t.map((function(e){
                return e.x
            }))),p=Math.max.apply(Math,t.map((function(e){
                return e.x
            }))),c=Math.min.apply(Math,t.map((function(e){
                return e.y
            }))),m=Math.max.apply(Math,t.map((function(e){
                return e.y
            }))),S=(p-h+1)*l.cellWidth,v=(m-c+1)*l.cellHeight,C=this.getSpriteFrameOriginalSize(e),f=new r("PlayerTangSeng");
            this.deps.ensureTransform(f,.8*(C.width||S),.8*(C.height||v)),f.setPosition(new i(u.x,u.y+20,0));
            var B=f.addComponent(o);
            y(B,e),d.addChild(f),s.addChild(d),this.deps.placeBoardNodeBelowUnits(d)
        }
    }
    getSpriteFrameOriginalSize(e) {
        var t=e.originalSize,n=e.rect;
        return{
            width:t.width||n.width||0,height:t.height||n.height||0
        }
    }
    setNodeLayerRecursive(e,n) {
        e.layer=n;
        for(var a,r=t(p(e)); !(a=r()).done;
        ){
            var i=a.value;
            this.setNodeLayerRecursive(i,n)
        }
    }
    getBoardUiOrRootChild(e) {
        var t,n,a,r;
        return null!=(t=null!=(n=null==(a=this.deps.getBoardUiLayer())?void 0:a.getChildByName(e))?n:null==(r=this.deps.getBoardRoot())?void 0:r.getChildByName(e))?t:null
    }
    attachNodeToBoardUiLayer(e) {
        var t,n=null!=(t=this.deps.getBoardUiLayer())?t:this.deps.getBoardRoot();
        return!(null==n||!n.isValid||null==e||!e.isValid)&&(e.parent?e.parent!==n&&e.setParent(n,!0):n.addChild(e),this.setNodeLayerRecursive(e,n.layer),e.setSiblingIndex(this.deps.getNodeChildCount(n)-1),!0)
    }
    destroyBoardFloatingNode(e,t) {
        for(var n,a=this.deps.getBoardRoot(),r=0,i=[a,this.deps.getBoardUiLayer(),null!=(n=null==a?void 0:a.getChildByName("TangSengLayer"))?n:null]; r<i.length;
        r++){
            var s,o=i[r];
            null!=o&&o.isValid&&o!==t&&(null==(s=o.getChildByName(e))||s.destroy())
        }
    }
    setTangSengShakeActive(e,t) {
        e&&this.tangSengShakeActive!==t&&(this.tangSengShakeActive=t,d.stopAllByTarget(e),e.setPosition(i.ZERO),t&&g(e).repeatForever(g().to(.045,{
            position:new i(2,0,0)
        }).to(.045,{
            position:new i(-2,2,0)
        }).to(.045,{
            position:new i(2,-2,0)
        }).to(.045,{
            position:i.ZERO
        })).start())
    }
    startTangSengBreathing(e) {
        d.stopAllByTarget(e);
        var t=new i(v,v,1);
        e.setScale(t),g(e).repeatForever(g().to(.86,{
            scale:new i(.627445,.6720349999999999,1)
        },{
            easing:"sineInOut"
        }).to(.78,{
            scale:new i(.659295,.58604,1)
        },{
            easing:"sineInOut"
        }).to(.56,{
            scale:t
        },{
            easing:"sineInOut"
        })).start()
    }
    createHeartNode(e) {
        var t=new r("HeartFull");
        this.deps.ensureTransform(t,e,e),t.setScale(new i(H,H,1));
        var n=this.deps.getHeartSpriteFrame();
        if(n){
            var a=t.addComponent(o);
            a.spriteFrame=n,a.sizeMode=o.SizeMode.CUSTOM
        }return t
    }
    playHeartIntro(e,t) {
        d.stopAllByTarget(e),e.setScale(new i(.16799999999999998,.16799999999999998,1)),g(e).delay(.08*t).to(.14,{
            scale:new i(1.7919999999999998,1.7919999999999998,1)
        },{
            easing:"backOut"
        }).to(.08,{
            scale:new i(1.26,1.54,1)
        },{
            easing:"quadInOut"
        }).to(.1,{
            scale:new i(H,H,1)
        },{
            easing:"backOut"
        }).start()
    }
}

const e = BattleBoardStaticLayersView;

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/HuaguoshanDefenseIntroPopupController.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose, createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy, _decorator, Color, Tween, Node, view, UITransform, Vec3, BlockInputEvents, UIOpacity, Sprite, Graphics, Label, Button, tween, Component } from 'cc';
import { AudioManager } from './AudioManager';
import { GlobalFontManager } from './GlobalFontManager';
import { HuaguoshanDefenseRecordService } from './HuaguoshanDefenseRecordService';
import { HuaguoshanDefenseRankingService } from './HuaguoshanDefenseRankingService';
import { ResourceLoadCache } from './ResourceLoadCache';
import { getNodeChildren, safeOff } from './NodeChildren';
import { PopupMask } from './PopupMask';
import { applySpriteFrameFullCanvas } from './SpriteFrameFit';
const { ccclass, property } = _decorator;

const t = inheritsLoose;
const n = createForOfIteratorHelperLoose;
const o = extendsHelper;
const a = _decorator;
const r = Color;
const l = Tween;
const s = Node;
const d = view;
const h = UITransform;
const u = Vec3;
const c = BlockInputEvents;
const p = UIOpacity;
const C = Sprite;
const g = Graphics;
const f = Label;
const v = Button;
const m = tween;
const S = Component;
const y = AudioManager;
const w = GlobalFontManager;
const R = HuaguoshanDefenseRecordService;
const b = HuaguoshanDefenseRankingService;
const k = ResourceLoadCache;
const T = getNodeChildren;
const B = safeOff;
const P = PopupMask;
const z = applySpriteFrameFullCanvas;

var M;
var F = a.ccclass;
var I = "ContentRoot";
var L = "HuaguoshanRankingSection";
var H = "CloseButton";
var E = "StartChallengeButton";
var x = ["textures/battle/board/tile_blue/spriteFrame","textures/battle/board/tile_yellow/spriteFrame","textures/battle/board/tile_purple/spriteFrame"];
var D = 662;
var W = 900;
var V = 542;
var A = new r(255,244,205,255);
var N = new r(255,220,119,255);
var O = new r(190,172,143,255);
var _ = new r(42,26,17,255);
var U = new r(255,244,205,235);
var K = new r(0,0,0,255);
var G = new r(42,26,17,255);
var Z = new r(255,206,86,255);
var j = new r(210,212,220,255);
var q = new r(210,129,59,255);

@ccclass('HuaguoshanDefenseIntroPopupController')
export class HuaguoshanDefenseIntroPopupController extends Component {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        super();
        const t = this;
        this.options=null,this.isStarting=!1,this.startButton=null,this.rankingRows=[],this.rankingSyncVersion=0,this.onCloseTap=function(){
            y.playClickSfx(),t.close()
        },this.onStartTap=function(){
            var e,n;
            if(!t.isStarting){
                y.playClickSfx(),t.isStarting=!0,t.startButton&&(t.startButton.interactable=!1);
                var o=null==(e=t.options)?void 0:e.onStartChallenge,i=null!=(n=t.startButton)&&n.node.isValid?t.startButton.node.getWorldPosition().clone():t.node.getWorldPosition().clone();
                t.close(!1),Promise.resolve(null==o?void 0:o(i)).catch((function(e){
                    console.error("[HuaguoshanDefenseIntroPopupController] Failed to start challenge.",e)
                }))
            }
        }
    }
    setup(e) {
        this.options=null!=e?e:null,this.isStarting=!1,this.rankingRows=[],this.node.name="HuaguoshanDefenseIntroPopup",this.ensureRootTransform(),this.rebuild(),this.refreshRankingWithAuthorization(),w.applyToCurrentScene().catch((function(e){
            console.error("[HuaguoshanDefenseIntroPopupController] Failed to apply custom font.",e)
        }))
    }
    onDestroy() {
        this.rankingSyncVersion+=1,this.unbindButtons(),l.stopAllByTarget(this.node)
    }
    rebuild() {
        this.unbindButtons();
        for(var e,t=n(T(this.node)); !(e=t()).done;
        ){
            var o=e.value;
            o.removeFromParent(),o.destroy()
        }var i=this.createContentRoot();
        this.node.addChild(i),this.createPanelBackground(i),this.createTitle(i),this.createInfoRows(i),this.createRankingSection(i),this.createStartButton(i),this.createCloseButton(i);
        var a=P.ensure(this.node);
        B(a,s.EventType.TOUCH_END,this.onCloseTap,this),a.on(s.EventType.TOUCH_END,this.onCloseTap,this),this.playAppear(i)
    }
    ensureRootTransform() {
        var e,t=d.getVisibleSize();
        (null!=(e=this.node.getComponent(h))?e:this.node.addComponent(h)).setContentSize(Math.max(720,t.width),Math.max(1280,t.height)),this.node.setPosition(u.ZERO)
    }
    createContentRoot() {
        var e=new s(I);
        e.layer=this.node.layer,e.addComponent(c),e.addComponent(p).opacity=255,e.addComponent(h).setContentSize(D,W),e.setPosition(0,-12,0);
        var t=d.getVisibleSize(),n=Math.min(1,Math.max(.72,.92*t.width/D),Math.max(.72,.86*t.height/W));
        return e.setScale(n,n,1),e
    }
    createPanelBackground(e) {
        var t=this,n=new s("HuaguoshanIntroPanelBg");
        n.layer=e.layer,n.addComponent(h).setContentSize(D,W);
        var o=n.addComponent(C);
        o.sizeMode=C.SizeMode.CUSTOM,o.type=C.Type.SLICED,e.addChild(n),n.setSiblingIndex(0),this.loadSpriteFrame("textures/ui/popups/bg_common_titleless/spriteFrame",(function(e){
            o.isValid&&t.applySlicedSpriteFrame(o,e,{
                top:50,bottom:50,left:45,right:45
            })
        }))
    }
    createTitle(e) {
        var t=new s("HuaguoshanIntroTitle");
        t.layer=e.layer,t.addComponent(h).setContentSize(520,134),t.setPosition(0,426,3),e.addChild(t);
        var n=new s("HuaguoshanIntroTitleDecor");
        n.layer=t.layer,n.addComponent(h).setContentSize(192,192),n.setPosition(0,68,0),n.addComponent(p).opacity=220;
        var o=n.addComponent(C);
        o.sizeMode=C.SizeMode.CUSTOM,t.addChild(n),this.loadSpriteFrame("textures/battle/board/enemy_exit2/spriteFrame",(function(e){
            o.isValid&&z(o,e)
        }));
        var i=this.createLabel("花果山擂台赛",52,N,{
            width:432,height:78,outlineWidth:4,bold:!0
        });
        i.node.setPosition(0,4,1),t.addChild(i.node)
    }
    createInfoRows(e) {
        for(var t=["手牌最高15级，英雄最高5级","可以合出唐僧","英雄文字可给组合英雄加经验","每日更新挑战波次排行"],n=0; n<t.length;
        n+=1)this.createInfoRow(e,n+1,t[n],320-77*n)
    }
    createInfoRow(e,t,n,o) {
        var i=new s("InfoBadge"+t);
        i.layer=e.layer,i.addComponent(h).setContentSize(48,48),i.setPosition(-242,o,3);
        var a=i.addComponent(g);
        this.drawCircle(a,24,U,K,3),e.addChild(i);
        var r=this.createLabel(""+t,30,G,{
            width:42,height:42,outlineWidth:0,bold:!0
        });
        r.node.setPosition(0,1,1),i.addChild(r.node);
        var l=this.createLabel(n,34,A,{
            width:446,height:54,align:f.HorizontalAlign.LEFT,outlineWidth:3,bold:!0
        });
        l.node.setPosition(22,o,3),e.addChild(l.node)
    }
    createRankingSection(e) {
        var t=new s(L);
        t.layer=e.layer,t.addComponent(h).setContentSize(D,W),e.addChild(t);
        var n=this.createLabel("今日擂台赛排行",39,N,{
            width:440,height:62,outlineWidth:4,bold:!0
        });
        n.node.setPosition(0,-20,3),t.addChild(n.node);
        for(var o=this.getRankingRows(),i=0; i<o.length;
        i+=1)this.createRankingRow(t,o[i],-92-82*i);
        this.createSelfBestRow(t)
    }
    refreshRankingWithAuthorization() {
        var e=this,t=this.rankingSyncVersion+1;
        this.rankingSyncVersion=t,b.getSyncedSnapshotWithAuthorization().then((function(n){
            e.node.isValid&&t===e.rankingSyncVersion&&(e.rankingRows=n.entries.map((function(e){
                return{
                    rank:e.rank,name:e.playerName,wave:e.wave
                }
            })),e.refreshRankingSection())
        })).catch((function(e){
            console.warn("[HuaguoshanDefenseIntroPopupController] Failed to load daily ranking.",e)
        }))
    }
    refreshRankingSection() {
        var e=this.node.getChildByName(I);
        if(null!=e&&e.isValid){
            var t=e.getChildByName(L);
            null!=t&&t.isValid&&(t.removeFromParent(),t.destroy()),this.createRankingSection(e)
        }
    }
    createRankingRow(e,t,n) {
        var o=new s("RankingRow"+t.rank);
        o.layer=e.layer,o.addComponent(h).setContentSize(V,74),o.setPosition(0,n,3),e.addChild(o),this.createRankingRowBackground(o,t.rank);
        var i=1===t.rank?Z:2===t.rank?j:q,a=new s("RankBadge");
        a.layer=e.layer,a.addComponent(h).setContentSize(96,48),a.setPosition(-206,0,1);
        var l=a.addComponent(g);
        this.drawRoundedRect(l,92,44,18,new r(i.r,i.g,i.b,235),new r(67,41,22,255),3),o.addChild(a);
        var d=this.createLabel("第"+t.rank+"名",29,new r(70,39,18,255),{
            width:88,height:42,outlineWidth:0,bold:!0
        });
        d.node.setPosition(0,1,2),a.addChild(d.node);
        var u=this.createLabel(t.name,31,null===t.wave?O:A,{
            width:238,height:46,align:f.HorizontalAlign.LEFT,outlineWidth:null===t.wave?0:3,bold:!0
        });
        u.node.setPosition(-24,0,2),o.addChild(u.node);
        var c=this.createLabel(null===t.wave?"--":t.wave+"波",34,null===t.wave?O:N,{
            width:126,height:48,outlineWidth:null===t.wave?0:3,bold:!0
        });
        c.node.setPosition(202,0,2),o.addChild(c.node)
    }
    createRankingRowBackground(e,t) {
        var n=this,o=x[Math.max(0,Math.min(x.length-1,t-1))],i=new s("RankingRowBackground");
        i.layer=e.layer,i.addComponent(h).setContentSize(V,74);
        var a=i.addComponent(C);
        a.sizeMode=C.SizeMode.CUSTOM,a.type=C.Type.SLICED,e.addChild(i),i.setSiblingIndex(0),this.loadSpriteFrame(o,(function(e){
            a.isValid&&n.applySlicedSpriteFrame(a,e)
        }))
    }
    createStartButton(e) {
        var t=new s(E);
        t.layer=e.layer,t.addComponent(h).setContentSize(300,120),t.setPosition(0,-430,4);
        var n=t.addComponent(C);
        n.sizeMode=C.SizeMode.CUSTOM,n.type=C.Type.SIMPLE;
        var o=t.addComponent(v);
        o.transition=v.Transition.SCALE,o.zoomScale=.96,t.on(v.EventType.CLICK,this.onStartTap,this),this.startButton=o,e.addChild(t),this.loadSpriteFrame("textures/ui/common/btn_enlist/spriteFrame",(function(e){
            n.isValid&&(z(n,e),n.type=C.Type.SIMPLE)
        }));
        var i=this.createLabel("开始挑战",46,new r(255,255,255,255),{
            width:256,height:78,outlineWidth:5,bold:!0
        });
        i.node.setPosition(0,4,2),t.addChild(i.node)
    }
    createCloseButton(e) {
        var t=new s(H);
        t.layer=e.layer,t.addComponent(h).setContentSize(72,78),t.setPosition(281,402,6);
        var n=t.addComponent(C);
        n.sizeMode=C.SizeMode.CUSTOM;
        var o=t.addComponent(v);
        o.transition=v.Transition.SCALE,o.zoomScale=.92,t.on(v.EventType.CLICK,this.onCloseTap,this),e.addChild(t),this.loadSpriteFrame("textures/ui/popups/close/spriteFrame",(function(e){
            n.isValid&&z(n,e)
        }))
    }
    getRankingRows() {
        for(var e=this.rankingRows.filter((function(e){
            return null!==e.wave&&e.wave>0
        })).slice(0,3).map((function(e,t){
            return o({

            },e,{
                rank:t+1
            })
        })); e.length<3;
        )e.push({
            rank:e.length+1,name:"虚位以待",wave:null
        });
        return e.slice(0,3)
    }
    createSelfBestRow(e) {
        var t=R.getTodayRecord(),n=new s("HuaguoshanTodaySelfBest");
        n.layer=e.layer,n.addComponent(h).setContentSize(V,54),n.setPosition(0,-335,3);
        var o=n.addComponent(g);
        this.drawRoundedRect(o,V,54,14,new r(55,39,30,210),new r(205,167,93,220),2),e.addChild(n);
        var i=t.bestWave>0?t.bestWave+"波":"--",a=this.createLabel("我的今日最佳    "+i,31,A,{
            width:512,height:48,outlineWidth:3,bold:!0
        });
        a.node.setPosition(0,1,1),n.addChild(a.node)
    }
    createLabel(e,t,n,o) {
        var i,a,r=new s("Label");
        r.layer=this.node.layer,r.addComponent(h).setContentSize(o.width,o.height);
        var l=r.addComponent(f);
        l.string=e,l.fontSize=t,l.lineHeight=Math.round(1.18*t),l.horizontalAlign=null!=(i=o.align)?i:f.HorizontalAlign.CENTER,l.verticalAlign=f.VerticalAlign.CENTER,l.enableWrapText=!1,l.overflow=f.Overflow.SHRINK,l.color=n,l.isBold=!0===o.bold;
        var d=null!=(a=o.outlineWidth)?a:0;
        return l.enableOutline=d>0,l.outlineColor=_,l.outlineWidth=d,w.applyToLabel(l),l
    }
    loadSpriteFrame(e,t) {
        var n=this;
        k.loadSpriteFrame(e,(function(o,i){
            n.node.isValid&&(!o&&i?t(i):console.warn("[HuaguoshanDefenseIntroPopupController] Failed to load sprite: "+e,o))
        }))
    }
    applySlicedSpriteFrame(e,t,n) {
        if(n){
            var o=t;
            o.insetTop=n.top,o.insetBottom=n.bottom,o.insetLeft=n.left,o.insetRight=n.right
        }e.spriteFrame=t,e.sizeMode=C.SizeMode.CUSTOM,e.type=C.Type.SLICED,e.trim=!1
    }
    drawRoundedRect(e,t,n,o,i,a,r) {
        e.clear(),e.fillColor=i,e.roundRect(-t/2,-n/2,t,n,o),e.fill(),r>0&&(e.strokeColor=a,e.lineWidth=r,e.roundRect(-t/2+r/2,-n/2+r/2,t-r,n-r,o),e.stroke())
    }
    drawCircle(e,t,n,o,i) {
        e.clear();
        var a=i>0?Math.max(1,t-i/2):t;
        e.fillColor=n,e.circle(0,0,a),e.fill(),i>0&&(e.strokeColor=o,e.lineWidth=i,e.circle(0,0,a),e.stroke())
    }
    playAppear(e) {
        var t,n=null!=(t=e.getComponent(p))?t:e.addComponent(p),o=e.scale.clone();
        e.setScale(.94*o.x,.94*o.y,o.z),n.opacity=0,m(e).to(.16,{
            scale:o
        },{
            easing:"backOut"
        }).start(),m(n).to(.12,{
            opacity:255
        }).start()
    }
    close(e) {
        if(void 0===e&&(e=!0),this.node.isValid){
            var t=this.options;
            this.options=null,e&&(null==t||null==t.onClose||t.onClose()),this.node.destroy()
        }
    }
    unbindButtons() {
        var e=this.node.getChildByName(P.nodeName);
        B(e,s.EventType.TOUCH_END,this.onCloseTap,this);
        var t=this.node.getChildByName(I);
        B(null==t?void 0:t.getChildByName(H),v.EventType.CLICK,this.onCloseTap,this),B(null==t?void 0:t.getChildByName(E),v.EventType.CLICK,this.onStartTap,this),this.startButton=null
    }
}

const i = HuaguoshanDefenseIntroPopupController;

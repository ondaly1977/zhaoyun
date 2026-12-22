// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleDeitySelectionView.ts（System.register 反编译，局部变量名已混淆）
import { asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, Color, tween, Node, Graphics, Vec3, UIOpacity, Sprite, Button, Label, UITransform, view, BlockInputEvents } from 'cc';
import { getNodeChildren } from './NodeChildren';
import { applySpriteFrameAspectFit } from './SpriteFrameFit';
import { AudioManager } from './AudioManager';
import { AdService } from './AdService';
import { ResourceLoadCache } from './ResourceLoadCache';
import { isDeityUpgradeSystemEnabled, isRewardedAdRewardsEnabled } from './ReleaseFeatureFlags';
import { GlobalFontManager } from './GlobalFontManager';
import { resolveBattleDeityUpgradeEffect } from './BattleDeityUpgradeData';
import { getBattleDeityRoleColor, getBattleDeityOptionsForTrial, canSelectAllBattleDeities, BATTLE_DEITY_OPTIONS, shouldShowBattleDeitySelection } from './BattleDeitySelectionData';

const t = asyncToGenerator;
const n = regeneratorRuntime;
const i = cclegacy;
const r = Color;
const a = tween;
const o = Node;
const s = Graphics;
const l = Vec3;
const u = UIOpacity;
const c = Sprite;
const d = Button;
const h = Label;
const p = UITransform;
const f = view;
const m = BlockInputEvents;
const C = getNodeChildren;
const g = applySpriteFrameAspectFit;
const w = AudioManager;
const v = AdService;
const y = ResourceLoadCache;
const S = isDeityUpgradeSystemEnabled;
const b = GlobalFontManager;
const L = resolveBattleDeityUpgradeEffect;
const B = getBattleDeityRoleColor;
const T = getBattleDeityOptionsForTrial;
const F = canSelectAllBattleDeities;

export { BATTLE_DEITY_OPTIONS, getBattleDeityRoleColor, shouldShowBattleDeitySelection };

var x = 204;
var D = 176;
var I = new r(255,255,255,255);
var O = new r(168,230,116,255);
var M = "DeityCard_";
var E = new r(170,170,170,255);
var z = "RefreshButton";
var V = -300;
var A = 274;
var R = "textures/ui/popups/btn01/spriteFrame";

export class BattleDeitySelectionView {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.selectedIndex=0,this.selectedFrame=null,this.normalFrame=null,this.cardSprites=[],this.getDeityLevel=function(){
            return 1
        }
    }
    show(_a0) {
        var e=t(n().mark((function e(t){
            var i,r,o,s,l,c=this;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(o=null!=(i=t.mode)?i:"normal",this.getDeityLevel=null!=(r=t.getDeityLevel)?r:function(){
                        return 1
                    },0!==(s=T(t.trialOrder,t.seed,o)).length){
                        e.next=5;
                        break
                    }return e.abrupt("return",[]);
                    case 5:return e.next=7,this.createView(t.root,s,t.trialOrder,o);
                    case 7:return l=e.sent,e.abrupt("return",new Promise((function(e){
                        var n=!1,i=s,r=0,d=function(t){
                            var i;
                            n||(n=!0,a(null!=(i=l.getComponent(u))?i:l.addComponent(u)).to(.12,{
                                opacity:0
                            },{
                                easing:"quadIn"
                            }).call((function(){
                                l.isValid&&l.destroy(),e(t)
                            })).start())
                        };
                        c.bindActions(l,(function(){
                            return i
                        }),t.trialOrder,d,t.onRewardedAdCompleted,(function(){
                            r+=1,i=c.refreshOptions(l,i,t.trialOrder,t.seed,o,r)
                        })),w.bindDefaultButtonClickSounds(l),t.autoConfirm&&c.autoConfirmSelection(l,i,(function(){
                            return n
                        }),d)
                    })));
                    case 9:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    autoConfirmSelection(e,t,n,i) {
        var r=this;
        a(e).delay(.28).call((function(){
            e.isValid&&!n()&&(w.playEvent("battle.deity.enter"),i([t[Math.min(r.selectedIndex,t.length-1)]]))
        })).start()
    }
    createView(_a0,_a1,_a2,_a3) {
        var e=t(n().mark((function e(t,i,a,s){
            var c,d,h,p,f=this;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return c=this.getScreenSize(t),d=new o("BattleDeitySelectionView"),this.ensureTransform(d,c.width,c.height),d.addComponent(m),d.addComponent(u).opacity=0,t.addChild(d),d.setSiblingIndex(this.getNodeChildCount(t)-1),this.createMask(d,c),e.next=11,this.loadSpriteFrame("textures/Immortal/bg_immortal/spriteFrame");
                    case 11:return this.selectedFrame=e.sent,e.next=14,this.loadSpriteFrame("textures/Immortal/bg_immortal2/spriteFrame");
                    case 14:if(this.normalFrame=e.sent,this.cardSprites=[],h=1===i.length?"天神下凡":"请神护经",this.createLabel(d,"Title",h,320,78,new r(255,235,190,255),c.width-80,100),p=1===i.length?0:-224,i.forEach((function(e,t){
                        f.createCard(d,e,t,p+224*t)
                    })),this.refreshSelection(),this.createLabel(d,"EffectScopeNote","(仅本局生效)",-112,24,E,320,34,30,new l(0,-112,0),0),!(i.length>1)){
                        e.next=25;
                        break
                    }return e.next=25,this.createRefreshButton(d);
                    case 25:return e.next=27,this.createButtons(d,i.length,a,s);
                    case 27:return this.playRootIntro(d),e.abrupt("return",d);
                    case 29:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    createMask(e,t) {
        var n=new o("Mask");
        this.ensureTransform(n,t.width,t.height);
        var i=n.addComponent(s);
        i.fillColor=new r(22,22,23,200),i.rect(-t.width/2,-t.height/2,t.width,t.height),i.fill(),e.addChild(n)
    }
    createCard(e,t,n,i) {
        var a=this,s=new o("DeityCard_"+n);
        this.ensureTransform(s,x,300),s.setPosition(new l(i,18,0)),s.setScale(new l(.94,.94,1));
        var h=s.addComponent(u);
        h.opacity=0;
        var p=s.addComponent(c);
        p.spriteFrame=n===this.selectedIndex?this.selectedFrame:this.normalFrame,p.sizeMode=c.SizeMode.CUSTOM,this.cardSprites.push(p),s.addComponent(d).transition=d.Transition.NONE,s.on(d.EventType.CLICK,(function(){
            a.selectedIndex=n,a.refreshSelection()
        })),e.addChild(s),this.createCardImage(s,t);
        var f=B(t.roleLabel);
        this.createLabel(s,"RoleLabel",t.roleLabel,127,35,new r(f.r,f.g,f.b,255),70,46,39,new l(69,127,0),3),this.createLabel(s,"Level","Lv."+this.getDeityLevel(t.id),30,50.7,I,144,51,55.7,new l(0,30,0),3),this.createLabel(s,"Name",t.name,-8,38,new r(255,255,255,255),180,50,44),this.createCardDescription(s,this.getCardDetailLines(t)),this.playCardIntro(s,h,n,i)
    }
    getCardDetailLines(e) {
        return S()?L(e.id,this.getDeityLevel(e.id)).detailLines:e.detailLines
    }
    createCardDescription(e,t) {
        var n,i=t.filter((function(e){
            return e.trim().length>0
        }));
        i.length<=1?this.createLabel(e,"DescLine1",null!=(n=i[0])?n:"",-82,29,O,170,38,34):(this.createLabel(e,"DescLine1",i[0],-62,29,O,170,38,34),this.createLabel(e,"DescLine2",i[1],-101,36,O,170,46,40))
    }
    playCardIntro(e,t,n,i) {
        var r=.12*n*1;
        a(t).delay(r).call((function(){
            return w.playDaojuSfx()
        })).to(.1,{
            opacity:255
        },{
            easing:"quadOut"
        }).start(),a(e).delay(r).to(.16,{
            position:new l(i,83,0),scale:new l(1.035,1.035,1)
        },{
            easing:"quadOut"
        }).to(.1,{
            position:new l(i,79,0),scale:new l(.992,.992,1)
        },{
            easing:"quadInOut"
        }).to(.08,{
            position:new l(i,80.5,0),scale:new l(1.006,1.006,1)
        },{
            easing:"quadOut"
        }).to(.08,{
            position:new l(i,80,0),scale:new l(1,1,1)
        },{
            easing:"sineInOut"
        }).start()
    }
    createCardImage(e,t) {
        var n=new o("Image");
        this.ensureTransform(n,D,D),n.setPosition(new l(0,112,0));
        var i=n.addComponent(c);
        i.sizeMode=c.SizeMode.CUSTOM,this.loadSpriteFrame(t.iconPath).then((function(e){
            n.isValid&&e&&g(i,e,D,D)
        })),e.addChild(n),this.startFloatingImageMotion(n)
    }
    startFloatingImageMotion(e) {
        var t=e.position.y,n=e.scale.clone();
        a(e).repeatForever(a().to(.72,{
            position:new l(e.position.x,t+7,e.position.z),scale:new l(1.035*n.x,1.035*n.y,n.z)
        },{
            easing:"sineInOut"
        }).to(.72,{
            position:new l(e.position.x,t-2,e.position.z),scale:n
        },{
            easing:"sineInOut"
        })).start()
    }
    createButtons(_a0,_a1,_a2,_a3) {
        var e=t(n().mark((function e(t,i,r,a){
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(F({
                        trialOrder:r,optionCount:i,mode:a
                    })){
                        e.next=4;
                        break
                    }return e.next=3,this.createButton(t,"ConfirmButton","请神助阵",0,V,R,!1);
                    case 3:return e.abrupt("return");
                    case 4:return e.next=6,this.createButton(t,"ConfirmButton","确定",-146,V,R,!1);
                    case 6:return e.next=8,this.createButton(t,"AllButton","三位全请",146,V,"textures/ui/popups/btn02/spriteFrame",!0);
                    case 8:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    createRefreshButton(_a0) {
        var e=t(n().mark((function e(t){
            var i,a,s;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return i=new o(z),this.ensureTransform(i,184,70),i.setPosition(new l(0,-186,0)),(a=i.addComponent(c)).type=c.Type.SLICED,a.sizeMode=c.SizeMode.CUSTOM,e.next=8,this.loadSpriteFrame(R);
                    case 8:return a.spriteFrame=e.sent,this.ensureTransform(i,184,70),a.sizeMode=c.SizeMode.CUSTOM,(s=i.addComponent(d)).transition=d.Transition.SCALE,s.zoomScale=.96,t.addChild(i),this.playButtonIntro(i),this.createLabel(i,"Label","刷新",0,34,new r(255,255,255,255),160,44,40),e.abrupt("return",i);
                    case 18:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    createButton(_a0,_a1,_a2,_a3,_a4,_a5,_a6) {
        var e=t(n().mark((function e(t,i,a,s,u,h,p){
            var f,m,C,g,w;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(p&&!isRewardedAdRewardsEnabled())return e.abrupt("return");return f=new o(i),this.ensureTransform(f,A,103.2),f.setPosition(new l(s,u,0)),(m=f.addComponent(c)).type=c.Type.SLICED,m.sizeMode=c.SizeMode.CUSTOM,e.next=8,this.loadSpriteFrame(h);
                    case 8:if(m.spriteFrame=e.sent,this.ensureTransform(f,A,103.2),m.sizeMode=c.SizeMode.CUSTOM,(C=f.addComponent(d)).transition=d.Transition.SCALE,C.zoomScale=.96,t.addChild(f),this.playButtonIntro(f,p?function(){
                        return v.reportRewardedPlacementVisible("deity_select_all")
                    }:void 0),!p){
                        e.next=29;
                        break
                    }return g=new o("AdIcon"),this.ensureTransform(g,46,36),g.setPosition(new l(-74,0,0)),w=g.addComponent(c),e.next=23,this.loadSpriteFrame("textures/ui/common/icon_ad/spriteFrame");
                    case 23:w.spriteFrame=e.sent,w.sizeMode=c.SizeMode.CUSTOM,f.addChild(g),this.createLabel(f,"Label",a,0,33,new r(255,255,255,255),204,48,38,new l(35,0,0)),e.next=30;
                    break;
                    case 29:this.createLabel(f,"Label",a,0,36,new r(255,255,255,255),250,48,42);
                    case 30:return e.abrupt("return",f);
                    case 31:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    playButtonIntro(e,t) {
        var n,i=null!=(n=e.getComponent(u))?n:e.addComponent(u);
        i.opacity=0,e.setScale(new l(.94,.94,1)),a(i).delay(.22).to(.18,{
            opacity:255
        },{
            easing:"quadOut"
        }).call((function(){
            e.isValid&&(null==t||t())
        })).start(),a(e).delay(.22).to(.26,{
            scale:new l(1,1,1)
        },{
            easing:"quadOut"
        }).start()
    }
    bindActions(e,t,n,i,r,a) {
        var o,s=this,l=e.getChildByName("ConfirmButton");
        w.skipDefaultButtonClickSound(l),null==l||l.on(d.EventType.CLICK,(function(){
            var e=t();
            w.playEvent("battle.deity.enter"),i([e[Math.min(s.selectedIndex,e.length-1)]])
        })),null==(o=e.getChildByName(z))||o.on(d.EventType.CLICK,(function(){
            null==a||a()
        }));
        var u=e.getChildByName("AllButton"),c=!1;
        null==u||u.on(d.EventType.CLICK,(function(){
            if(!c&&isRewardedAdRewardsEnabled()){
                c=!0;
                var e=u.getComponent(d);
                e&&(e.interactable=!1),v.showRewardedVideo("deity_select_all").then((function(n){
                    if(u.isValid){
                        if(n){
                            var a=t();
                            return w.playEvent("battle.deity.enter"),null==r||r("deity_select_all"),void i(a)
                        }c=!1,null!=e&&e.isValid&&(e.interactable=!0),console.warn("[BattleDeitySelectionView] Deity select-all rewarded video was not completed.")
                    }
                })).catch((function(t){
                    c=!1,null!=e&&e.isValid&&(e.interactable=!0),console.warn("[BattleDeitySelectionView] Failed to show deity select-all rewarded video.",t)
                }))
            }
        }))
    }
    refreshOptions(e,t,n,i,r,a) {
        for(var o=this.getOptionsSignature(t),s=t,l=0; l<8;
        l+=1){
            var u=T(n,i+9973*a+7919*l,r);
            if(u.length>0&&this.getOptionsSignature(u)!==o){
                s=u;
                break
            }
        }return this.rebuildCards(e,s),s
    }
    rebuildCards(e,t) {
        var n=this;
        C(e).filter((function(e){
            return e.name.startsWith(M)
        })).forEach((function(e){
            return e.destroy()
        })),this.selectedIndex=0,this.cardSprites=[];
        var i=1===t.length?0:-224;
        t.forEach((function(t,r){
            n.createCard(e,t,r,i+224*r)
        })),this.refreshSelection()
    }
    getOptionsSignature(e) {
        return e.map((function(e){
            return e.id
        })).join("|")
    }
    refreshSelection() {
        var e=this;
        this.cardSprites.forEach((function(t,n){
            var i=n===e.selectedIndex;
            t.spriteFrame=i?e.selectedFrame:e.normalFrame
        }))
    }
    playRootIntro(e) {
        var t,n=null!=(t=e.getComponent(u))?t:e.addComponent(u);
        a(n).to(.16,{
            opacity:255
        },{
            easing:"quadOut"
        }).start()
    }
    createLabel(e,t,n,i,a,s,u,c,d,p,f) {
        void 0===d&&(d=a+6),void 0===p&&(p=new l(0,i,0)),void 0===f&&(f=4);
        var m=new o(t);
        this.ensureTransform(m,u,c),m.setPosition(p);
        var C=m.addComponent(h);
        return C.string=n,C.fontSize=a,C.lineHeight=d,C.color=s,C.horizontalAlign=h.HorizontalAlign.CENTER,C.verticalAlign=h.VerticalAlign.CENTER,C.enableWrapText=!0,C.overflow=h.Overflow.SHRINK,C.enableOutline=!0,C.outlineColor=new r(0,0,0,255),C.outlineWidth=f,e.addChild(m),b.applyToLabel(C),C
    }
    ensureTransform(e,t,n) {
        var i,r=null!=(i=e.getComponent(p))?i:e.addComponent(p);
        return r.setContentSize(t,n),r
    }
    getScreenSize(e) {
        var t,n,i,r=f.getVisibleSize(),a=null==(t=e.getComponent(p))?void 0:t.contentSize;
        return{
            width:Math.max(null!=(n=null==a?void 0:a.width)?n:0,r.width||0,1200),height:Math.max(null!=(i=null==a?void 0:a.height)?i:0,r.height||0,1800)
        }
    }
    loadSpriteFrame(e) {
        return new Promise((function(t){
            y.loadSpriteFrame(e,(function(n,i){
                if(n||!i)return console.warn("[BattleDeitySelectionView] Failed to load sprite: "+e,n),void t(null);
                t(i)
            }))
        }))
    }
    getNodeChildCount(e) {
        return C(e).length
    }
}

const e = BattleDeitySelectionView;

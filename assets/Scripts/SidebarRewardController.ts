// @ts-nocheck
// 逆向生成自 chunks:///_virtual/SidebarRewardController.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, _decorator, Button, Node, UITransform, Sprite, view, BlockInputEvents, Graphics, Color, Label, Vec3, Component, tween } from 'cc';
import { ANALYTICS_EVENTS, ANALYTICS_PARAMS } from './AnalyticsKeys';
import { AnalyticsSDK } from './AnalyticsSDK';
import { DouyinThAnalytics } from './DouyinThAnalytics';
import { PlatformSDK } from './PlatformSDK';
import { CoinService } from './CoinService';
import { PlayerSaveService } from './PlayerSaveService';
import { ResourceLoadCache } from './ResourceLoadCache';
import { AudioManager } from './AudioManager';
import { safeOff } from './NodeChildren';
const { ccclass, property } = _decorator;

const t = inheritsLoose;
const n = asyncToGenerator;
const i = regeneratorRuntime;
const o = _decorator;
const r = Button;
const l = Node;
const s = UITransform;
const d = Sprite;
const u = view;
const c = BlockInputEvents;
const h = Graphics;
const C = Color;
const p = Label;
const m = Vec3;
const y = Component;
const S = tween;
const v = ANALYTICS_EVENTS;
const f = ANALYTICS_PARAMS;
const g = AnalyticsSDK;
const w = DouyinThAnalytics;
const b = PlatformSDK;
const A = CoinService;
const M = PlayerSaveService;
const T = ResourceLoadCache;
const E = AudioManager;
const R = safeOff;

var L;
var z = o.ccclass;
var x = v;
var N = f;
var P = "cdyyg_sidebar_reward_v1";
var D = "cdyyg_sidebar_visit_v1";

@ccclass('SidebarRewardController')
export class SidebarRewardController extends Component {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        super();
        const t = this;
        this.entry=null,this.modal=null,this.rewardCoinNode=null,this.claimLabel=null,this.statusLabel=null,this.isClaiming=!1,this.onEntryTap=function(){
            E.playClickSfx(),w.trackVisitFunction(w.FUNCTIONS.SIDEBAR_REWARD),t.openGuide()
        },this.onClaimTap=n(i().mark((function e(){
            var n,a;
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!t.isClaiming&&!M.readDaily(P,!1)){
                        e.next=2;
                        break
                    }return e.abrupt("return");
                    case 2:if(t.isClaiming=!0,E.playClickSfx(),e.prev=4,M.readDaily(D,!1)){
                        e.next=13;
                        break
                    }return t.claimLabel&&(t.claimLabel.string="跳转中"),t.statusLabel&&(t.statusLabel.string="请从侧边栏返回游戏"),e.next=10,b.current.navigateToSidebar();
                    case 10:return e.sent||t.refreshClaimState("跳转失败，请在抖音内重试"),e.abrupt("return");
                    case 13:return M.writeDaily(P,!0),A.add(30),g.track(x.SIDEBAR_REWARD_CLAIM,((n={

                    })[N.AMOUNT]=30,n)),E.playCoinsSfx(),e.next=19,t.playCoinFlyAnimation();
                    case 19:t.destroyModal(),null==(a=t.entry)||a.destroy(),t.entry=null;
                    case 22:return e.prev=22,t.isClaiming=!1,e.finish(22);
                    case 25:case"end":return e.stop()
                }
            }),e,null,[[4,22,25]])
        }))),this.onShadeTap=function(){
            return t.destroyModal()
        }
    }
    start() {
        "douyin"===b.current.name&&(M.readDaily(P,!1)||(this.captureSidebarVisit(),this.createEntry()))
    }
    update() {
        var e;
        null!=(e=this.modal)&&e.isValid&&!M.readDaily(D,!1)&&this.captureSidebarVisit()&&this.refreshClaimState()
    }
    onDestroy() {
        var e,t;
        this.destroyModal(),R(this.entry,null!=(e=null==(t=r.EventType)?void 0:t.CLICK)?e:"click",this.onEntryTap,this),this.entry=null
    }
    createEntry() {
        var e,t,n,i=new l("SidebarRewardEntry");
        i.layer=this.node.layer;
        var a=i.addComponent(s);
        a.setContentSize(73,73),a.setAnchorPoint(.5,.5);
        var o=i.addComponent(d);
        o.sizeMode=d.SizeMode.CUSTOM;
        var c=i.addComponent(r);
        c.transition=r.Transition.SCALE,c.zoomScale=.92,i.on(null!=(e=null==(t=r.EventType)?void 0:t.CLICK)?e:"click",this.onEntryTap,this),this.node.addChild(i);
        var h=u.getVisibleSize(),C=this.node.getComponent(s),p=Math.max(null!=(n=null==C?void 0:C.width)?n:0,h.width||720);
        i.setPosition(-p/2+88,138,30),this.entry=i,this.loadSprite("textures/ui/popups/celan_icon/spriteFrame",o)
    }
    openGuide() {
        var e,t,n;
        if(null==(e=this.modal)||!e.isValid){
            var i=new l("SidebarRewardGuide");
            i.layer=this.node.layer,i.addComponent(c);
            var a=u.getVisibleSize(),o=this.node.getComponent(s),r=Math.max(null!=(t=null==o?void 0:o.width)?t:0,a.width||720),p=Math.max(null!=(n=null==o?void 0:o.height)?n:0,a.height||1280);
            i.addComponent(s).setContentSize(r,p);
            var m=i.addComponent(h);
            m.fillColor=new C(0,0,0,185),m.rect(-r/2,-p/2,r,p),m.fill(),i.on(l.EventType.TOUCH_END,this.onShadeTap,this);
            var y=new l("GuidePanel");
            y.layer=this.node.layer;
            var S=y.addComponent(s),v=Math.min(680,r-32),f=1.5*v;
            S.setContentSize(v,f);
            var g=y.addComponent(d);
            g.sizeMode=d.SizeMode.CUSTOM,y.addComponent(c),i.addChild(y),this.loadSprite("textures/ui/popups/celan/spriteFrame",g),this.createRewardRow(y,v,f),this.node.addChild(i),i.setSiblingIndex(this.node.children.length-1),this.modal=i
        }
    }
    createRewardRow(e,t,n) {
        var i,a,o=t/720,u=new l("RewardCoin");
        u.layer=this.node.layer,u.addComponent(s).setContentSize(100*o,100*o);
        var c=u.addComponent(d);
        c.sizeMode=d.SizeMode.CUSTOM,u.setPosition(-210*o,-310*o,2),e.addChild(u),this.rewardCoinNode=u,this.loadSprite("textures/ui/common/coin/spriteFrame",c);
        var h=new l("RewardAmount");
        h.layer=this.node.layer,h.addComponent(s).setContentSize(150*o,80*o);
        var m=h.addComponent(p);
        m.string="x30",m.fontSize=Math.round(48*o),m.lineHeight=Math.round(60*o),m.color=C.WHITE,m.enableOutline=!0,m.outlineColor=C.BLACK,m.outlineWidth=Math.max(2,Math.round(3*o)),m.horizontalAlign=p.HorizontalAlign.CENTER,m.verticalAlign=p.VerticalAlign.CENTER,h.setPosition(-82*o,-310*o,2),e.addChild(h);
        var y=new l("ClaimButton");
        y.layer=this.node.layer,y.addComponent(s).setContentSize(205*o,92*o);
        var S=y.addComponent(d);
        S.sizeMode=d.SizeMode.CUSTOM;
        var v=y.addComponent(r);
        v.transition=r.Transition.SCALE,v.zoomScale=.94,y.setPosition(165*o,-310*o,2),y.on(null!=(i=null==(a=r.EventType)?void 0:a.CLICK)?i:"click",this.onClaimTap,this),e.addChild(y),this.loadSprite("textures/ui/popups/btn02/spriteFrame",S);
        var f=new l("Label");
        f.layer=this.node.layer,f.addComponent(s).setContentSize(170*o,70*o);
        var g=f.addComponent(p);
        g.string="领取",g.fontSize=Math.round(43*o),g.lineHeight=Math.round(54*o),g.color=C.WHITE,g.enableOutline=!0,g.outlineColor=C.BLACK,g.outlineWidth=Math.max(2,Math.round(3*o)),g.horizontalAlign=p.HorizontalAlign.CENTER,g.verticalAlign=p.VerticalAlign.CENTER,y.addChild(f),this.claimLabel=g;
        var w=new l("StatusLabel");
        w.layer=this.node.layer,w.addComponent(s).setContentSize(270*o,40*o);
        var b=w.addComponent(p);
        b.fontSize=Math.round(22*o),b.lineHeight=Math.round(28*o),b.color=new C(255,236,190,255),b.enableOutline=!0,b.outlineColor=C.BLACK,b.outlineWidth=Math.max(1,Math.round(2*o)),b.horizontalAlign=p.HorizontalAlign.CENTER,b.verticalAlign=p.VerticalAlign.CENTER,w.setPosition(165*o,-375*o,2),e.addChild(w),this.statusLabel=b,this.refreshClaimState()
    }
    captureSidebarVisit() {
        return!!b.current.isFromSidebar()&&(M.writeDaily(D,!0),!0)
    }
    refreshClaimState(e) {
        var t=M.readDaily(D,!1);
        this.claimLabel&&(this.claimLabel.string=t?"领取":"去完成"),this.statusLabel&&(this.statusLabel.string=null!=e?e:t?"侧边栏任务已完成":"先前往侧边栏，再返回领取")
    }
    playCoinFlyAnimation() {
        var e=n(i().mark((function e(){
            var t,n,a,o,r,u,c,h,C=this;
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(n=this.getPositionInRoot(this.rewardCoinNode),a=this.node.getChildByName("CoinRoot"),o=this.getPositionInRoot(a),(r=null==(t=this.rewardCoinNode)||null==(t=t.getComponent(d))?void 0:t.spriteFrame)&&a){
                        e.next=8;
                        break
                    }return e.next=7,this.wait(250);
                    case 7:return e.abrupt("return");
                    case 8:u=[],c=i().mark((function e(t){
                        return i().wrap((function(e){
                            for(; ;
                            )switch(e.prev=e.next){
                                case 0:u.push(new Promise((function(e){
                                    var i,a,u=new l("SidebarFlyCoin_"+t);
                                    u.layer=C.node.layer,u.addComponent(s).setContentSize(58,58);
                                    var c=u.addComponent(d);
                                    c.spriteFrame=r,c.sizeMode=d.SizeMode.CUSTOM,C.node.addChild(u),u.setSiblingIndex(C.node.children.length-1),u.setPosition(n);
                                    var h=null!=(i=[-76,-42,-12,28,68,46,2][t])?i:0,p=null!=(a=[24,72,96,82,42,-2,-28][t])?a:0,y=new m(n.x+h,n.y+p,40),v=new m(o.x-48,o.y,40);
                                    S(u).delay(.035*t).to(.18,{
                                        position:y,scale:new m(1.12,1.12,1)
                                    },{
                                        easing:"quadOut"
                                    }).to(.42,{
                                        position:v,scale:new m(.5,.5,1)
                                    },{
                                        easing:"quadIn"
                                    }).call((function(){
                                        u.destroy(),e()
                                    })).start()
                                })));
                                case 1:case"end":return e.stop()
                            }
                        }),e)
                    })),h=0;
                    case 11:if(!(h<7)){
                        e.next=16;
                        break
                    }return e.delegateYield(c(h),"t0",13);
                    case 13:h+=1,e.next=11;
                    break;
                    case 16:return e.next=18,Promise.all(u);
                    case 18:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    getPositionInRoot(e) {
        var t;
        if(!e)return m.ZERO.clone();
        var n=this.node.getComponent(s);
        return null!=(t=null==n?void 0:n.convertToNodeSpaceAR(e.getWorldPosition()))?t:m.ZERO.clone()
    }
    wait(e) {
        var t=this;
        return new Promise((function(n){
            return t.scheduleOnce(n,e/1e3)
        }))
    }
    destroyModal() {
        var e;
        null!=(e=this.modal)&&e.isValid?(R(this.modal,l.EventType.TOUCH_END,this.onShadeTap,this),this.modal.destroy(),this.modal=null,this.rewardCoinNode=null,this.claimLabel=null,this.statusLabel=null):this.modal=null
    }
    loadSprite(e,t) {
        T.loadSpriteFrame(e,(function(n,i){
            !n&&i&&t.node.isValid?t.spriteFrame=i:console.warn("[SidebarRewardController] Failed to load sprite: "+e,n)
        }))
    }
}

const a = SidebarRewardController;

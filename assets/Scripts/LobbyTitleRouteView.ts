// @ts-nocheck
// 逆向生成自 chunks:///_virtual/LobbyTitleRouteView.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Color, Tween, Node, UITransform, UIOpacity, Sprite, Label, tween, Vec3 } from 'cc';
import { GlobalFontManager } from './GlobalFontManager';
import { TitleService } from './TitleService';
import { EIGHTY_ONE_TRIAL_MAX_ORDER } from './BattleModeConstants';
import { PlayerRecordService } from './PlayerRecordService';
import { DailyRunService } from './DailyRunService';
import { ResourceLoadCache } from './ResourceLoadCache';
import { getPlaythroughTitleName } from './PlaythroughTitleConfig';

const t = cclegacy;
const i = Color;
const r = Tween;
const l = Node;
const n = UITransform;
const a = UIOpacity;
const o = Sprite;
const s = Label;
const u = tween;
const h = Vec3;
const d = GlobalFontManager;
const p = TitleService;
const c = EIGHTY_ONE_TRIAL_MAX_ORDER;
const g = PlayerRecordService;
const T = DailyRunService;
const b = ResourceLoadCache;
const m = getPlaythroughTitleName;

var y = "TitleRouteProgressRoot";
var f = "TitleRouteLineFill";
var L = "textures/ui/common/jindu/spriteFrame";
var C = "textures/ui/common/jindu2/spriteFrame";
var v = 600;
var R = 24*.7*.8;
var O = new i(0,0,0,255);
var S = new i(62,58,54,255);
var M = new i(231,118,36,255);
var F = [{name:"身世与启程",startOrder:1,endOrder:7},{name:"师徒齐聚",startOrder:8,endOrder:15},{name:"五庄白骨",startOrder:16,endOrder:23},{name:"红孩车迟",startOrder:24,endOrder:30},{name:"女国火焰",startOrder:31,endOrder:39},{name:"西路群妖",startOrder:40,endOrder:47},{name:"盘丝狮驼",startOrder:48,endOrder:55},{name:"西域终途",startOrder:56,endOrder:63},{name:"天竺灵山",startOrder:64,endOrder:72},{name:"取经归真",startOrder:73,endOrder:81}];
var N = ["一","二","三","四","五","六","七","八","九","十"];
var x = Math.max.apply(Math,F.map((function(e){return e.endOrder-e.startOrder+1})));

export class LobbyTitleRouteView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.root=null,this.dailyTrialLabel=null,this.dailyTitleLabel=null,this.previousLabel=null,this.nextLabel=null,this.chapterLabel=null,this.routeRoot=null,this.lineFill=null,this.marker=null,this.deps=e
    }
    setup(e) {
        this.root=e,this.dailyTrialLabel=this.ensureDailyTrialLabel(),this.dailyTitleLabel=this.ensureDailyTitleLabel(),this.ensureTitleRouteProgress(),this.refresh()
    }
    destroy() {
        var e;
        null!=(e=this.marker)&&e.isValid&&r.stopAllByTarget(this.marker),this.root=null,this.dailyTrialLabel=null,this.dailyTitleLabel=null,this.previousLabel=null,this.nextLabel=null,this.chapterLabel=null,this.routeRoot=null,this.lineFill=null,this.marker=null
    }
    refresh() {
        this.dailyTrialLabel&&(this.applyDailyLabelStyle(this.dailyTrialLabel,40),this.dailyTrialLabel.string=this.getTrialText()),this.dailyTitleLabel&&(this.applyDailyLabelStyle(this.dailyTitleLabel,42),this.dailyTitleLabel.string="· "+this.getTitleText()+" ·"),this.refreshTitleRouteProgress()
    }
    getTrialText() {
        var e,t,i=null==(e=(t=this.deps).getCurrentTrialOrder)?void 0:e.call(t);
        if(Number.isFinite(i))return"第"+Math.max(1,Math.min(c,Math.floor(Number(i))))+"难";
        if(this.getCurrentCycle()>1)return"第"+T.getCurrentTrialOrder(c)+"难";
        var r=g.getHighestTrialOrder();
        return"第"+Math.max(1,Math.min(c,r))+"难"
    }
    getTitleText() {
        var e=this.getCurrentCycle();
        return e>1?m(e):p.getCurrentTitleName()
    }
    getCurrentCycle() {
        var e,t,i;
        return Math.max(1,Math.floor(Number(null!=(e=null==(t=(i=this.deps).getCurrentCycle)?void 0:t.call(i))?e:T.getCurrentCycle())||1))
    }
    applyDailyLabelStyle(e,t) {
        e.fontSize=t,e.lineHeight=t+10,e.enableWrapText=!1
    }
    ensureTitleRouteProgress() {
        var e,t,i,r,s;
        if(null!=(e=this.root)&&e.isValid){
            var u=this.root.getChildByName(y);
            null!=(t=u)&&t.isValid||((u=new l(y)).layer=this.root.layer,this.root.addChild(u)),u.setPosition(0,-140,0),(null!=(i=u.getComponent(n))?i:u.addComponent(n)).setContentSize(640,92),this.routeRoot=u;
            var h=this.ensureSpriteNode(u,"TitleRouteLineBg",v,36,0,2);
            this.loadRouteSprite(h,L),(null!=(r=h.getComponent(a))?r:h.addComponent(a)).opacity=77,this.lineFill=this.ensureSpriteNode(u,f,v,36,0,2),this.loadRouteSprite(this.lineFill,L);
            var p=this.lineFill.getComponent(o);
            p&&(p.type=o.Type.FILLED,p.fillType=o.FillType.HORIZONTAL),this.marker=this.ensureSpriteNode(u,"TitleRouteMarker",34,34,0,-11),this.loadRouteSprite(this.marker,C),this.startMarkerBreath(this.marker),this.previousLabel=this.ensureRouteLabel(u,"TitleRoutePreviousLabel",-270,-46,28,S),this.nextLabel=this.ensureRouteLabel(u,"TitleRouteNextLabel",270,-46,28,S),this.chapterLabel=this.ensureRouteLabel(u,"TitleRouteChapterLabel",0,-46,24,S),null==(s=this.chapterLabel.node.getComponent(n))||s.setContentSize(480,38);
            var c=u.getChildByName("TitleRouteCurrentLabel");
            null!=c&&c.isValid&&(c.active=!1),d.applyToCurrentScene().catch((function(e){
                console.error("[LobbyTitleRouteView] Failed to apply custom font to title route progress.",e)
            }))
        }
    }
    ensureTitleRouteMilestones(e,t) {
        for(var i=0; i<t;
        i+=1){
            var r=v*(t<=1?0:i/(t-1))-300,l=this.ensureSpriteNode(e,"TitleRouteMilestone"+(i+1),R,R,r,-11);
            l.active=!0;
            var n=l.getComponent(o);
            n&&(n.color=O),this.loadRouteSprite(l,C)
        }for(var a=t; a<x;
        a+=1){
            var s=e.getChildByName("TitleRouteMilestone"+(a+1));
            null!=s&&s.isValid&&(s.active=!1)
        }
    }
    refreshTitleRouteProgress() {
        var e,t,i,r;
        if(null!=(e=this.routeRoot)&&e.isValid){
            var l=this.getCurrentTrialOrder(),a=this.getRouteChapter(l),o=a.chapter,s=a.chapterIndex,u=o.endOrder-o.startOrder+1;
            if(this.ensureTitleRouteMilestones(this.routeRoot,u),null!=(t=this.marker)&&t.isValid&&this.marker.setSiblingIndex(this.routeRoot.children.length-1),this.refreshRouteLabels(o,l),this.chapterLabel){
                var h,d=l-o.startOrder+1,p=null!=(h=N[s])?h:""+(s+1);
                this.chapterLabel.string="第"+p+"章·"+o.name+"  "+d+"/"+u
            }var c,g=this.getChapterProgress(o,l);
            if(null!=(i=this.lineFill)&&i.isValid)null==(c=this.lineFill.getComponent(n))||c.setContentSize(v,36),this.lineFill.setPosition(0,2,0),this.applyFillProgress(g);
            null!=(r=this.marker)&&r.isValid&&this.marker.setPosition(v*g-300,-11,0)
        }
    }
    refreshRouteLabels(e,t) {
        if(this.previousLabel&&this.nextLabel){
            if(t<=e.startOrder)return this.setRouteLabel(this.previousLabel,this.getTrialTitle(e.startOrder),!0),void this.setRouteLabel(this.nextLabel,this.getTrialTitle(Math.min(e.endOrder,e.startOrder+1)),!1);
            if(t>=e.endOrder)return this.setRouteLabel(this.previousLabel,this.getTrialTitle(Math.max(e.startOrder,e.endOrder-1)),!1),void this.setRouteLabel(this.nextLabel,this.getTrialTitle(e.endOrder),!0);
            this.setRouteLabel(this.previousLabel,this.getTrialTitle(t-1),!1),this.setRouteLabel(this.nextLabel,this.getTrialTitle(t+1),!1)
        }
    }
    setRouteLabel(e,t,i) {
        e.node.active=!0,e.string=t,e.fontSize=i?34:28,e.lineHeight=e.fontSize+8,e.color=i?M:S,e.enableOutline=!1,e.outlineWidth=0
    }
    getCurrentTrialOrder() {
        var e,t,i=null==(e=(t=this.deps).getCurrentTrialOrder)?void 0:e.call(t);
        return Number.isFinite(i)?Math.max(1,Math.min(c,Math.floor(Number(i)))):Math.max(1,Math.min(c,g.getHighestTrialOrder()))
    }
    getRouteChapter(e) {
        var t=F.findIndex((function(t){
            return e>=t.startOrder&&e<=t.endOrder
        })),i=t>=0?t:F.length-1;
        return{
            chapter:F[i],chapterIndex:i
        }
    }
    getTrialTitle(e) {
        var t,i;
        return(null==(t=(i=this.deps).getTrialTitle)||null==(t=t.call(i,e))?void 0:t.trim())||"第"+e+"难"
    }
    getChapterProgress(e,t) {
        var i=e.endOrder-e.startOrder;
        return i<=0?0:Math.max(0,Math.min(1,(t-e.startOrder)/i))
    }
    getProgress() {
        var e=this.getCurrentTrialOrder(),t=this.getRouteChapter(e).chapter;
        return this.getChapterProgress(t,e)
    }
    applyFillProgress(e) {
        var t,i=null==(t=this.lineFill)?void 0:t.getComponent(o);
        null!=i&&i.spriteFrame&&(i.type=o.Type.FILLED,i.fillType=o.FillType.HORIZONTAL,i.fillStart=0,i.fillRange=Math.max(0,Math.min(1,e)))
    }
    ensureSpriteNode(e,t,i,r,a,s) {
        var u,h,d,p=e.getChildByName(t);
        return null!=(u=p)&&u.isValid||((p=new l(t)).layer=e.layer,e.addChild(p)),p.setPosition(a,s,0),(null!=(h=p.getComponent(n))?h:p.addComponent(n)).setContentSize(i,r),(null!=(d=p.getComponent(o))?d:p.addComponent(o)).sizeMode=o.SizeMode.CUSTOM,p
    }
    loadRouteSprite(e,t) {
        var i=this,r=e.getComponent(o);
        r&&b.loadSpriteFrame(t,(function(l,n){
            !i.deps.isDestroyed()&&e.isValid&&r.isValid&&(!l&&n?(r.spriteFrame=n,r.sizeMode=o.SizeMode.CUSTOM,e.name===f&&i.applyFillProgress(i.getProgress())):console.error("[LobbyTitleRouteView] Failed to load title route sprite: "+t,l))
        }))
    }
    ensureRouteLabel(e,t,i,r,a,o) {
        var u,h,d,p=e.getChildByName(t);
        null!=(u=p)&&u.isValid||((p=new l(t)).layer=e.layer,e.addChild(p)),p.setPosition(i,r,0),(null!=(h=p.getComponent(n))?h:p.addComponent(n)).setContentSize(170,46);
        var c=null!=(d=p.getComponent(s))?d:p.addComponent(s);
        return c.fontSize=a,c.lineHeight=a+8,c.enableWrapText=!1,c.overflow=s.Overflow.SHRINK,c.horizontalAlign=s.HorizontalAlign.CENTER,c.verticalAlign=s.VerticalAlign.CENTER,c.color=o,c.enableOutline=!1,c.outlineWidth=0,c
    }
    startMarkerBreath(e) {
        r.stopAllByTarget(e),e.setScale(1,1,1),u(e).repeatForever(u().to(.62,{
            scale:new h(1.12,1.12,1)
        },{
            easing:"sineInOut"
        }).to(.62,{
            scale:h.ONE
        },{
            easing:"sineInOut"
        })).start()
    }
    ensureDailyTitleLabel() {
        return this.ensureDailyLabel("DailyTitleLabel",-98)
    }
    ensureDailyTrialLabel() {
        return this.ensureDailyLabel("DailyTrialLabel",78)
    }
    ensureDailyLabel(e,t) {
        var r,a,o,u,h=null==(r=this.root)?void 0:r.getChildByName("Logo");
        if(null==h||!h.isValid)return null;
        var p=h.getChildByName(e);
        null!=(a=p)&&a.isValid||((p=new l(e)).layer=h.layer,h.addChild(p)),p.setPosition(0,t,0),(null!=(o=p.getComponent(n))?o:p.addComponent(n)).setContentSize(360,58);
        var c=null!=(u=p.getComponent(s))?u:p.addComponent(s);
        return c.fontSize=42,c.lineHeight=52,c.enableWrapText=!1,c.overflow=s.Overflow.SHRINK,c.horizontalAlign=s.HorizontalAlign.CENTER,c.verticalAlign=s.VerticalAlign.CENTER,c.color=new i(255,244,218,255),c.enableOutline=!0,c.outlineColor=i.BLACK,c.outlineWidth=3,d.applyToCurrentScene().catch((function(e){
            console.error("[LobbyTitleRouteView] Failed to apply custom font to daily title label.",e)
        })),c
    }
}

const e = LobbyTitleRouteView;

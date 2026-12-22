// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BlessingWheelPopupController.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose, createForOfIteratorHelperLoose, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, _decorator, Color, Node, Tween, Label, Sprite, UITransform, Button, tween, Vec3, UIOpacity, Component } from 'cc';
import { AudioManager } from './AudioManager';
import { BattleItemTipsDataBuilder } from './BattleItemTipsData';
import { BattleItemTipsView } from './BattleItemTipsView';
import { BlessingWheelService } from './BlessingWheelService';
import { CoinService } from './CoinService';
import { AdService } from './AdService';
import { isRewardedAdRewardsEnabled } from './ReleaseFeatureFlags';
import { DouyinThAnalytics } from './DouyinThAnalytics';
import { ShopItemService } from './ShopItemService';
import { safeOff, getNodeChildren, getNodeChildCount } from './NodeChildren';
import { UIPrefabPaths } from './UIPrefabPaths';
import { ResourceLoadCache } from './ResourceLoadCache';
import { openConfirmDialog } from './ConfirmDialog';
const { ccclass, property } = _decorator;

const e = inheritsLoose;
const i = createForOfIteratorHelperLoose;
const n = asyncToGenerator;
const r = regeneratorRuntime;
const a = _decorator;
const s = Color;
const l = Node;
const d = Tween;
const h = Label;
const u = Sprite;
const c = UITransform;
const p = Button;
const f = tween;
const g = Vec3;
const m = UIOpacity;
const w = Component;
const v = AudioManager;
const C = BattleItemTipsDataBuilder;
const T = BattleItemTipsView;
const y = BlessingWheelService;
const S = CoinService;
const R = AdService;
const B = DouyinThAnalytics;
const b = ShopItemService;
const D = safeOff;
const I = getNodeChildren;
const F = getNodeChildCount;
const N = UIPrefabPaths;
const P = ResourceLoadCache;
const x = openConfirmDialog;

var O;
var _ = a.ccclass;
var V = 50;
var H = [0,1,2,3,5,7,11,10,9,8,6,4];
var A = [110,68,32];
var E = "TaijiSpin";
var k = "OwnedDeleteButton";
var M = new s(0,0,0,255);

@ccclass('BlessingWheelPopupController')
export class BlessingWheelPopupController extends Component {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        super();
        const e = this;
        this.options=null,this.rewards=[],this.rolling=!1,this.drawPending=!1,this.adIconFrame=null,this.drawButtonFreeFrame=null,this.drawButtonAdFrame=null,this.drawButtonFramePath="",this.hasReportedRewardedPlacementVisible=!1,this.pendingRewardedAdReward=!1,this.highlightTrail=[],this.itemTipsView=new T({
            getEffectRoot:function(){
                return e.node
            },getDismissCaptureRoot:function(){
                return e.node
            },ensureTransform:function(t,i,n){
                return e.ensureTransform(t,i,n)
            },getNodeChildCount:function(t){
                return F(t)
            },tipsPrefabPath:N.popups.battleItemTips,dismissOnAnyTouch:!0,passDismissTouchThrough:!0,onDismiss:function(){

            }
        }),this.onClose=function(){
            var t;
            e.rolling||(v.playClickSfx(),null==(t=e.options)||null==t.onClose||t.onClose(),e.node.destroy())
        },this.onDraw=function(){
            e.handleDraw()
        }
    }
    setup(t) {
        this.options=null!=t?t:null,this.bindButtons(),this.refreshDrawButtonState(),this.refreshRewards(),this.refreshOwnedItems(),this.hideToast(),this.clearHighlightGhosts(),this.startTaijiSpin()
    }
    onDestroy() {
        this.itemTipsView.dispose(),D(this.node.getChildByName("ScreenDim"),l.EventType.TOUCH_END,this.onClose,this),D(this.findNode("CloseButton"),l.EventType.TOUCH_END,this.onClose,this),D(this.findNode("DrawButton"),l.EventType.TOUCH_END,this.onDraw,this),d.stopAllByTarget(this.findNode("Highlight")),d.stopAllByTarget(this.findNode(E))
    }
    bindButtons() {
        var t,e,i;
        null==(t=this.node.getChildByName("ScreenDim"))||t.on(l.EventType.TOUCH_END,this.onClose,this),null==(e=this.findNode("CloseButton"))||e.on(l.EventType.TOUCH_END,this.onClose,this),null==(i=this.findNode("DrawButton"))||i.on(l.EventType.TOUCH_END,this.onDraw,this)
    }
    handleDraw() {
        var t=n(r().mark((function t(){
            var e;
            return r().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(!this.rolling&&!this.drawPending&&0!==this.rewards.length){
                        t.next=2;
                        break
                    }return t.abrupt("return");
                    case 2:if(v.playClickSfx(),B.trackVisitFunction(B.FUNCTIONS.WHEEL_LUCKY),!y.hasDailyFreeDraw()&&isRewardedAdRewardsEnabled()){
                        t.next=11;
                        break
                    }if(y.consumeDailyFreeDraw()){
                        t.next=8;
                        break
                    }return this.refreshDrawButtonState(),t.abrupt("return");
                    case 8:return this.startRewardDraw(),this.refreshDrawButtonState(),t.abrupt("return");
                    case 11:return this.drawPending=!0,this.refreshDrawButtonState(),t.next=15,R.showRewardedVideo("blessing_wheel");
                    case 15:if(e=t.sent,this.node.isValid){
                        t.next=18;
                        break
                    }return t.abrupt("return");
                    case 18:if(this.drawPending=!1,e){
                        t.next=23;
                        break
                    }return R.wasLastRewardedVideoLoadFailure()||this.showToast("看完广告后抽奖"),this.refreshDrawButtonState(),t.abrupt("return");
                    case 23:this.pendingRewardedAdReward=!0,this.startRewardDraw(),this.refreshDrawButtonState();
                    case 26:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    startRewardDraw() {
        var t=this,e=this.pickTargetRewardIndex();
        this.playRoll(e,(function(){
            t.grantReward(t.rewards[e]),t.pendingRewardedAdReward&&(t.pendingRewardedAdReward=!1,R.reportRewardedVideoRewardGranted("blessing_wheel")),t.refreshDrawButtonState()
        }))
    }
    refreshDrawButtonState() {
        var t,e,i=this,n=this.findNode("DrawAdIcon"),r=this.findNode("DrawButtonText"),o=null!=(t=null==r?void 0:r.getComponent(h))?t:null,a=y.hasDailyFreeDraw(),b=this.findNode("DrawButton"),g=isRewardedAdRewardsEnabled();
        (b&&(b.active=a||g),this.reportRewardedPlacementVisibleIfNeeded(g&&!a&&!this.drawPending&&!this.rolling),this.refreshDrawButtonSprite(a),null!=r&&r.isValid&&r.setPosition(0,a?0:-45,r.position.z),o&&(o.string=a?"免费抽取":"再次抽取",o.horizontalAlign=h.HorizontalAlign.CENTER,o.verticalAlign=h.VerticalAlign.CENTER,o.enableOutline=!0,o.outlineColor=M,o.outlineWidth=a?3:2),n)&&(n.active=!a&&g,a||(this.adIconFrame?(null!=(e=n.getComponent(u))?e:n.addComponent(u)).spriteFrame=this.adIconFrame:P.loadSpriteFrame("textures/ui/common/icon_ad/spriteFrame",(function(t,e){
            var r;
            !t&&e&&n.isValid&&(i.adIconFrame=e,(null!=(r=n.getComponent(u))?r:n.addComponent(u)).spriteFrame=e)
        }))))
    }
    reportRewardedPlacementVisibleIfNeeded(t) {
        t&&isRewardedAdRewardsEnabled()?this.hasReportedRewardedPlacementVisible||(this.hasReportedRewardedPlacementVisible=!0,R.reportRewardedPlacementVisible("blessing_wheel")):this.hasReportedRewardedPlacementVisible=!1
    }
    refreshDrawButtonSprite(t) {
        var e,i=this,n=this.findNode("DrawButton");
        if(n){
            var r=t?"textures/ui/popups/btn01/spriteFrame":"textures/ui/popups/btn02/spriteFrame";
            this.drawButtonFramePath=r;
            var o=null!=(e=n.getComponent(u))?e:n.addComponent(u);
            o.sizeMode=u.SizeMode.CUSTOM;
            var a=t?this.drawButtonFreeFrame:this.drawButtonAdFrame;
            a?o.spriteFrame=a:P.loadSpriteFrame(r,(function(e,a){
                !e&&a&&n.isValid&&o.isValid&&i.drawButtonFramePath===r&&(t?i.drawButtonFreeFrame=a:i.drawButtonAdFrame=a,o.spriteFrame=a)
            }))
        }
    }
    refreshRewards() {
        var t=this,e=C.getBattleItemIds().map((function(e){
            var i=C.fromBattleItemId(e);
            return{
                type:"battle_item",itemId:e,kind:t.getKindFromItemId(e),iconPath:i.iconPath,title:i.title
            }
        })),i=[{
            type:"free_shovel",count:1,iconPath:"textures/battle/tools/shove_normal/spriteFrame",title:"免费铲子"
        },{
            type:"coin",amount:50,iconPath:"textures/ui/common/coin/spriteFrame",title:"金币 x50"
        }];
        for(this.rewards=this.shuffle([].concat(e,i)).slice(0,12); this.rewards.length<12;
        )this.rewards.push(i[this.rewards.length%i.length]);
        for(var n=0; n<12;
        n+=1){
            var r=this.rewards[n];
            this.setSlotReward(n,r),this.bindRewardTips(n,r)
        }this.moveHighlightTo(0,!1),this.clearHighlightGhosts()
    }
    refreshOwnedItems() {
        var t=b.getEquipped();
        this.refreshOwnedRow("ActiveOwnedSlots",t.active,2),this.refreshOwnedRow("PassiveOwnedSlots",t.passive,6)
    }
    refreshOwnedRow(t,e,i) {
        for(var n=this,r=this.findNode(t),o=function(){
            var t,i,o=null==r?void 0:r.getChildByName("OwnedSlot_"+a),s=null==o?void 0:o.getChildByName("Icon"); if(!o||!s)return 1;
            var l=null!=(t=e[a])?t:"",d=n.ensureOwnedDeleteButton(o);
            s.active=!!l;
            var h=null!=(i=s.getComponent(u))?i:s.addComponent(u);
            if(h.sizeMode=u.SizeMode.CUSTOM,h.spriteFrame=null,d.active=!!l,l){
                var c=C.fromBattleItemId(l);
                n.bindOwnedRewardTips(o,l),n.bindClick(d,(function(){
                    return n.onOwnedDeleteTap(l)
                })),n.loadSprite(c.iconPath,(function(t){
                    h.isValid&&s.isValid&&(s.active=!0,h.spriteFrame=t)
                }))
            }else n.unbindClick(o),n.unbindClick(d)
        },a=0;
        a<i;
        a+=1)o()
    }
    ensureOwnedDeleteButton(t) {
        var e,i,n,r=t.getChildByName(k);
        if(r)return r;
        var o=new l(k);
        o.layer=t.layer,o.addComponent(c).setContentSize(36,39);
        var a=o.addComponent(u);
        a.sizeMode=u.SizeMode.CUSTOM;
        var s=o.addComponent(p);
        s.transition=p.Transition.SCALE,s.zoomScale=1.04,o.on(l.EventType.TOUCH_START,this.stopTouchPropagation,this),o.on(l.EventType.TOUCH_END,this.stopTouchPropagation,this),t.addChild(o);
        var d=null==(e=t.getComponent(c))?void 0:e.contentSize;
        return o.setPosition((null!=(i=null==d?void 0:d.width)?i:68)/2-5,(null!=(n=null==d?void 0:d.height)?n:68)/2-5,1),this.loadSprite("textures/ui/popups/deletepng/spriteFrame",(function(t){
            a.isValid&&(a.spriteFrame=t)
        })),o
    }
    onOwnedDeleteTap(t) {
        var e=this;
        if(!this.rolling&&t){
            v.playClickSfx();
            var i=C.fromBattleItemId(t).title;
            this.itemTipsView.hide(),x(this.node,{
                message:"确定删除"+i+"？",confirmText:"确定",cancelText:"取消",onConfirm:function(){
                    b.remove(t),e.refreshOwnedItems()
                }
            })
        }
    }
    setSlotReward(t,e) {
        var i,n,r=this.findNode("Slot_"+t.toString().padStart(2,"0")),o=null==r?void 0:r.getChildByName("Icon"),a=null==r||null==(i=r.getChildByName("AmountLabel"))?void 0:i.getComponent(h);
        if(r&&o){
            var s=null!=(n=o.getComponent(u))?n:o.addComponent(u);
            s.sizeMode=u.SizeMode.CUSTOM,o.active=!1,s.spriteFrame=null,a&&(a.string="coin"===e.type?""+e.amount:"free_shovel"===e.type?"x"+e.count:""),this.loadSprite(e.iconPath,(function(t){
                r.isValid&&o.isValid&&s.isValid&&(o.active=!0,s.spriteFrame=t)
            }))
        }
    }
    bindRewardTips(t,e) {
        var i=this,n=this.findNode("Slot_"+t.toString().padStart(2,"0"));
        n&&this.bindClick(n,(function(){
            return i.showRewardTips(e,n)
        }))
    }
    bindOwnedRewardTips(t,e) {
        var i=this;
        this.bindClick(t,(function(){
            if(!i.rolling){
                v.playClickSfx();
                var n=C.fromBattleItemId(e);
                i.itemTipsView.show(n,t.worldPosition)
            }
        }))
    }
    showRewardTips(t,e) {
        this.rolling||(v.playClickSfx(),this.itemTipsView.show(this.createRewardTipsData(t),e.worldPosition))
    }
    createRewardTipsData(t) {
        return"battle_item"===t.type?C.fromBattleItemId(t.itemId):"free_shovel"===t.type?{
            title:"免费铲子",subtitle:"抽奖奖励 · x"+t.count,iconPath:t.iconPath,quality:"blue",stats:[{
                label:"类型",value:"免费工具",tone:"white"
            },{
                label:"数量",value:"x"+t.count,tone:"blue"
            },{
                label:"用途",value:"清除棋盘格",tone:"green"
            }],description:"获得后会优先替换战斗界面右侧看广告铲子，用完后恢复为看广告铲子。"
        }:{
            title:"金币",subtitle:"抽奖奖励 · x"+t.amount,iconPath:t.iconPath,quality:"orange",stats:[{
                label:"类型",value:"货币",tone:"white"
            },{
                label:"数量",value:""+t.amount,tone:"orange"
            }],description:"可用于购买商店中的主动道具和被动道具。"
        }
    }
    playRoll(t,e) {
        var i=this;
        this.rolling=!0;
        var n=this.findNode("Highlight");
        if(!n)return this.rolling=!1,void e();
        d.stopAllByTarget(n);
        for(var r=36+Math.max(0,H.indexOf(t)),o=f(n),a=function(){
            var t,e=null!=(t=H[s%12])?t:0,n=s/Math.max(1,r),a=i.getRollStepDuration(n); o=o.call((function(){
                return i.moveHighlightTo(e,!1)
            })).delay(a)
        },s=0;
        s<=r;
        s+=1)a();
        o.call((function(){
            i.moveHighlightTo(t,!0),i.fadeHighlightGhosts(),i.rolling=!1,e()
        })).start()
    }
    getRollStepDuration(t) {
        var e=Math.max(0,Math.min(1,t)),i=2*Math.min(e,1-e),n=1-Math.max(0,Math.min(1,i));
        return.032+.128*n*n
    }
    moveHighlightTo(t,e) {
        var i=this.findNode("Highlight"),n=this.findNode("Slot_"+t.toString().padStart(2,"0"));
        i&&n&&(i.active=!0,this.rolling&&i.active&&this.pushHighlightTrail(i.position),i.setPosition(n.position),e&&(i.setScale(new g(1,1,1)),f(i).to(.08,{
            scale:new g(1.12,1.12,1)
        }).to(.1,{
            scale:g.ONE
        }).start()))
    }
    pushHighlightTrail(t) {
        this.highlightTrail.unshift(t.clone()),this.highlightTrail=this.highlightTrail.slice(0,3),this.refreshHighlightGhosts(!1)
    }
    refreshHighlightGhosts(t) {
        for(var e=0; e<3;
        e+=1){
            var i,n,r=this.findNode("HighlightGhost_"+e);
            if(r){
                var o=null!=(i=r.getComponent(m))?i:r.addComponent(m);
                d.stopAllByTarget(o);
                var a=this.highlightTrail[e];
                if(a){
                    r.active=!0,r.setPosition(a);
                    var s=null!=(n=A[e])?n:0;
                    t?f(o).to(.28+.06*e,{
                        opacity:0
                    }).start():o.opacity=s
                }else o.opacity=0
            }
        }
    }
    fadeHighlightGhosts() {
        this.refreshHighlightGhosts(!0),this.highlightTrail=[]
    }
    clearHighlightGhosts() {
        this.highlightTrail=[];
        for(var t=0; t<3;
        t+=1){
            var e=this.findNode("HighlightGhost_"+t),i=null==e?void 0:e.getComponent(m);
            i&&(d.stopAllByTarget(i),i.opacity=0)
        }
    }
    startTaijiSpin() {
        var t=this.findNode(E);
        t&&(t.active=!0,t.angle=0,d.stopAllByTarget(t),f(t).repeatForever(f().by(12,{
            angle:360
        },{
            easing:"linear"
        })).start())
    }
    pickTargetRewardIndex() {
        var t=this,e=this.rewards.map((function(t,e){
            return e
        })),i=new Set(y.getRecentRewardKeys().slice(0,4)),n=e.filter((function(e){
            return!i.has(t.getRewardKey(t.rewards[e]))
        }));
        return this.pickWeightedRewardIndex(n.length>0?n:e)
    }
    pickWeightedRewardIndex(t) {
        var e,i,n=this,r=t.map((function(t){
            return n.getRewardDrawWeight(n.rewards[t])
        })),o=r.reduce((function(t,e){
            return t+Math.max(0,e)
        }),0);
        if(o<=0)return null!=(i=t[Math.floor(Math.random()*t.length)])?i:0;
        for(var a=Math.random()*o,s=0; s<t.length;
        s+=1){
            var l,d;
            if((a-=Math.max(0,null!=(l=r[s])?l:0))<=0)return null!=(d=t[s])?d:0
        }return null!=(e=t[t.length-1])?e:0
    }
    getRewardDrawWeight(t) {
        return"battle_item"!==t.type?1:b.hasItem(t.itemId)?.2:b.canEquip(t.kind)?1:.45
    }
    grantReward(t) {
        return y.recordRecentReward(this.getRewardKey(t)),"coin"===t.type?(S.add(t.amount),void this.showToast("获得金币 x"+t.amount)):"free_shovel"===t.type?(y.addFreeShovels(t.count),void this.showToast("获得免费铲子 x"+t.count)):b.hasItem(t.itemId)?(S.add(V),void this.showToast("已有"+t.title+"，转化为 "+"50 金币")):b.canEquip(t.kind)?b.equip(t.itemId,t.kind)?(this.refreshOwnedItems(),void this.showToast("获得"+t.title)):(S.add(V),void this.showToast("转化为 50 金币")):(S.add(V),void this.showToast(("active"===t.kind?"主动":"被动")+"栏已满，转化为 "+"50 金币"))
    }
    showToast(t) {
        var e,i,n=this.findNode("Toast"),r=null==n||null==(e=n.getChildByName("ToastLabel"))?void 0:e.getComponent(h);
        if(n&&r){
            r.string=t,n.active=!0;
            var o=null!=(i=n.getComponent(m))?i:n.addComponent(m);
            d.stopAllByTarget(o),o.opacity=0,f(o).to(.12,{
                opacity:255
            }).delay(1.8).to(.16,{
                opacity:0
            }).call((function(){
                n.isValid&&(n.active=!1)
            })).start()
        }
    }
    hideToast() {
        var t=this.findNode("Toast");
        t&&(t.active=!1)
    }
    getKindFromItemId(t) {
        return t.startsWith("active_")?"active":"passive"
    }
    getRewardKey(t) {
        return"battle_item"===t.type?t.type+":"+t.itemId:"free_shovel"===t.type?t.type+":"+t.count:t.type+":"+t.amount
    }
    loadSprite(t,e) {
        var i=this;
        t&&P.loadSpriteFrame(t,(function(t,n){
            !t&&n&&i.node.isValid&&e(n)
        }))
    }
    bindClick(t,e) {
        var i,n=null!=(i=t.getComponent(p))?i:t.addComponent(p);
        D(n.node,p.EventType.CLICK),n.node.on(p.EventType.CLICK,e,this)
    }
    unbindClick(t) {
        var e;
        D(null==(e=t.getComponent(p))?void 0:e.node,p.EventType.CLICK)
    }
    stopTouchPropagation(t) {
        t.propagationStopped=!0
    }
    ensureTransform(t,e,i) {
        var n=t.getComponent(c);
        return n||(n=t.addComponent(c)),n.setContentSize(e,i),n
    }
    findNode(t) {
        return this.findChild(this.node,t)
    }
    findChild(t,e) {
        if(!t)return null;
        if(t.name===e)return t;
        for(var n,r=i(I(t)); !(n=r()).done;
        ){
            var o=n.value,a=this.findChild(o,e);
            if(a)return a
        }return null
    }
    shuffle(t) {
        for(var e=[].concat(t),i=e.length-1; i>0;
        i-=1){
            var n=Math.floor(Math.random()*(i+1)),r=[e[n],e[i]];
            e[i]=r[0],e[n]=r[1]
        }return e
    }
}

const o = BlessingWheelPopupController;

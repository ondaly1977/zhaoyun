// @ts-nocheck
// 逆向生成自 chunks:///_virtual/DouyinFollowController.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, _decorator, game, Game, Button, Node, UITransform, Sprite, view, Component } from 'cc';
import { AudioManager } from './AudioManager';
import { PlatformSDK } from './PlatformSDK';
import { ResourceLoadCache } from './ResourceLoadCache';
import { safeOff } from './NodeChildren';
import { ToastService } from './ToastService';
import { showLobbyRedPointNotice, hideLobbyRedPointNotice } from './LobbyRedPointNotice';
const { ccclass, property } = _decorator;

const t = inheritsLoose;
const n = asyncToGenerator;
const r = regeneratorRuntime;
const i = _decorator;
const s = game;
const a = Game;
const l = Button;
const u = Node;
const c = UITransform;
const h = Sprite;
const p = view;
const f = Component;
const d = AudioManager;
const y = PlatformSDK;
const m = ResourceLoadCache;
const g = safeOff;
const C = ToastService;
const w = showLobbyRedPointNotice;
const S = hideLobbyRedPointNotice;

var v;
var b = i.ccclass;
var E = "DouyinFollowEntry";
var F = "tt111111111111111111";
var P = "FollowRedPoint";

@ccclass('DouyinFollowController')
export class DouyinFollowController extends Component {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        super();
        const t = this;
        this.entry=null,this.isChecking=!1,this.isOpeningProfile=!1,this.shouldRefreshAfterResume=!1,this.onEntryTap=n(r().mark((function e(){
            var n,o;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!t.isOpeningProfile&&null!=(n=t.entry)&&n.isValid){
                        e.next=2;
                        break
                    }return e.abrupt("return");
                    case 2:return t.isOpeningProfile=!0,(o=t.entry.getComponent(l))&&(o.interactable=!1),d.playClickSfx(),t.shouldRefreshAfterResume=!0,e.next=9,y.openOfficialAccountProfile();
                    case 9:if(!e.sent){
                        e.next=12;
                        break
                    }return e.abrupt("return");
                    case 12:t.shouldRefreshAfterResume=!1,t.isOpeningProfile=!1,null!=o&&o.isValid&&(o.interactable=!0),C.show("暂时无法打开抖音号");
                    case 16:case"end":return e.stop()
                }
            }),e)
        }))),this.onGameShow=function(){
            t.shouldRefreshAfterResume&&(t.shouldRefreshAfterResume=!1,t.isOpeningProfile=!1,t.refreshFollowState())
        }
    }
    start() {
        var e=this.getFollowEntrySupport();
        (e.supported||this.shouldForceShowEntry(e))&&(this.entry=this.ensureEntry(),this.setEntryVisible(this.entry,!1),s.on(a.EVENT_SHOW,this.onGameShow,this),this.refreshFollowState())
    }
    onDestroy() {
        s.off(a.EVENT_SHOW,this.onGameShow,this),g(this.entry,l.EventType.CLICK,this.onEntryTap,this),this.entry=null
    }
    ensureEntry() {
        var e,t,n,r,o=this.node.getChildByName(E);
        null!=(e=o)&&e.isValid||((o=new u(E)).layer=this.node.layer,this.node.addChild(o));
        var i=null!=(t=o.getComponent(c))?t:o.addComponent(c);
        i.setContentSize(80,80),i.setAnchorPoint(.5,.5);
        var s=null!=(n=o.getComponent(h))?n:o.addComponent(h);
        s.sizeMode=h.SizeMode.CUSTOM,s.trim=!1;
        var a=null!=(r=o.getComponent(l))?r:o.addComponent(l);
        return a.transition=l.Transition.SCALE,a.zoomScale=.92,g(o,l.EventType.CLICK,this.onEntryTap,this),o.on(l.EventType.CLICK,this.onEntryTap,this),this.layoutEntry(o),o.setSiblingIndex(Math.max(0,this.node.children.length-1)),this.loadSprite(s),o
    }
    layoutEntry(e) {
        var t,n=p.getVisibleSize(),r=this.node.getComponent(c),o=Math.max(null!=(t=null==r?void 0:r.width)?t:0,n.width||720),i=this.node.getChildByName("MoneyTreeButton"),s=null!=i&&i.isValid?i.position.y+118:-66;
        e.setPosition(o/2-68,s,31)
    }
    refreshFollowState() {
        var e=n(r().mark((function e(){
            var t,n,o,i,s,a,u;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(t=this.getFollowEntrySupport(),n=this.shouldForceShowEntry(t),!this.isChecking){
                        e.next=4;
                        break
                    }return e.abrupt("return");
                    case 4:if(t.supported||n){
                        e.next=6;
                        break
                    }return e.abrupt("return");
                    case 6:if(null!=(o=this.entry)&&o.isValid){
                        e.next=9;
                        break
                    }return e.abrupt("return");
                    case 9:return this.isChecking=!0,this.setEntryVisible(o,n),e.prev=11,e.next=14,y.checkOfficialAccountFollowState();
                    case 14:if(i=e.sent,s=this.getFollowEntrySupport(),a=this.shouldForceShowEntry(s),o.isValid&&(s.supported||a)){
                        e.next=19;
                        break
                    }return e.abrupt("return");
                    case 19:this.setEntryVisible(o,a||i.supported&&!1===i.followed),(u=o.getComponent(l))&&(u.interactable=!this.isOpeningProfile),e.next=27;
                    break;
                    case 24:e.prev=24,e.t0=e.catch(11),this.setEntryVisible(o,n);
                    case 27:return e.prev=27,this.isChecking=!1,e.finish(27);
                    case 30:case"end":return e.stop()
                }
            }),e,this,[[11,24,27,30]])
        })));

        return e.apply(this,arguments)
    }
    loadSprite(e) {
        m.loadSpriteFrame("textures/ui/common/follow_us/spriteFrame",(function(t,n){
            !t&&n&&e.node.isValid&&(e.spriteFrame=n)
        }))
    }
    setEntryVisible(e,t) {
        e.active=t,t?w(e,{
            nodeName:P,spritePath:"textures/ui/common/redpoint/spriteFrame",size:24,x:30,y:30,warningContext:"DouyinFollowController"
        }):S(e,P)
    }
    getFollowEntrySupport() {
        var e=y.current.name;
        if("douyin"!==e)return{
            supported:!1,platform:e
        };
        var t=this.readPackageAppId();
        return{
            supported:(null!=t?t:F)===F,platform:e
        }
    }
    readPackageAppId() {
        try{
            var e=globalThis.__MGSDK_PACKAGE_APPID__;
            return"string"==typeof e&&e.length>0?e:null
        }catch(e){
            return null
        }
    }
    shouldForceShowEntry(e) {
        return false
    }
}

const o = DouyinFollowController;

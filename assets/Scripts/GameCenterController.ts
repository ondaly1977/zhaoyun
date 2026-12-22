// @ts-nocheck
// 逆向生成自 chunks:///_virtual/GameCenterController.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose } from './babelHelpers';
import { cclegacy, _decorator, Button, Node, UITransform, Sprite, view, Component } from 'cc';
import { AudioManager } from './AudioManager';
import { PlatformSDK } from './PlatformSDK';
import { ResourceLoadCache } from './ResourceLoadCache';
import { safeOff } from './NodeChildren';
const { ccclass, property } = _decorator;

const e = inheritsLoose;
const i = _decorator;
const o = Button;
const a = Node;
const r = UITransform;
const l = Sprite;
const s = view;
const h = Component;
const u = AudioManager;
const c = PlatformSDK;
const d = ResourceLoadCache;
const y = safeOff;

var f;
var p = i.ccclass;
var m = "GameCenterEntry";

@ccclass('GameCenterController')
export class GameCenterController extends Component {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        super();
        const e = this;
        this.entry=null,this.gameClubButton=null,this.platformStyleKey="",this.createFailedForStyleKey="",this.layoutSyncElapsed=0,this.lastTapFeedbackAt=0,this.onEntryTap=function(){
            e.playTapFeedback()
        },this.onPlatformTap=function(){
            e.playTapFeedback()
        }
    }
    start() {
        var t=this;
        this.shouldShowEntry()&&(this.createEntry(),this.syncPlatformButton(),this.scheduleOnce((function(){
            return t.syncPlatformButton()
        }),.1))
    }
    update(t) {
        var e;
        null!=(e=this.entry)&&e.isValid&&this.shouldShowEntry()&&(this.layoutSyncElapsed+=t,this.layoutSyncElapsed<.5||(this.layoutSyncElapsed=0,this.layoutEntry(this.entry),this.syncPlatformButton()))
    }
    onDestroy() {
        var t,e;
        this.destroyGameClubButton(),y(this.entry,null!=(t=null==(e=o.EventType)?void 0:e.CLICK)?t:"click",this.onEntryTap,this),this.entry=null
    }
    createEntry() {
        var t=this.node.getChildByName(m);
        if(null!=t&&t.isValid)return this.entry=t,this.layoutEntry(t),void this.bindEntry(t);
        var e=new a(m);
        e.layer=this.node.layer;
        var n=e.addComponent(r);
        n.setContentSize(73,73),n.setAnchorPoint(.5,.5);
        var i=e.addComponent(l);
        i.sizeMode=l.SizeMode.CUSTOM;
        var s=e.addComponent(o);
        s.transition=o.Transition.SCALE,s.zoomScale=.92,this.bindEntry(e),this.node.addChild(e),e.setSiblingIndex(this.node.children.length-1),this.layoutEntry(e),this.loadSprite("textures/ui/common/gamecenter/spriteFrame",i),this.entry=e
    }
    bindEntry(t) {
        var e,n,i=null!=(e=null==(n=o.EventType)?void 0:n.CLICK)?e:"click";
        y(t,i,this.onEntryTap,this),t.on(i,this.onEntryTap,this)
    }
    layoutEntry(t) {
        var e,n=s.getVisibleSize(),i=this.node.getComponent(r),o=Math.max(null!=(e=null==i?void 0:i.width)?e:0,n.width||720),a=this.node.getChildByName("DesktopShortcutEntry"),l=null!=a&&a.isValid&&a.active?a.position.y+86:138;
        t.setPosition(-o/2+88,l,32)
    }
    syncPlatformButton() {
        var t;
        if(null!=(t=this.entry)&&t.isValid&&this.shouldShowEntry()){
            var e=this.resolvePlatformStyle(this.entry);
            if(!e)return this.entry.active=!1,void this.destroyGameClubButton();
            var n=this.createStyleKey(e);
            if(this.gameClubButton&&n===this.platformStyleKey)this.entry.active=!0;
            else if(this.gameClubButton||n!==this.createFailedForStyleKey){
                this.destroyGameClubButton(),this.platformStyleKey=n;
                var i=c.createGameClubButton({
                    style:e,onTap:this.onPlatformTap
                });
                if(!i)return this.createFailedForStyleKey=n,void(this.entry.active=!1);
                this.gameClubButton=i,this.createFailedForStyleKey="",this.entry.active=!0
            }else this.entry.active=!1
        }else this.destroyGameClubButton()
    }
    resolvePlatformStyle(t) {
        var e=this.node.getComponent(r),n=t.getComponent(r),i=c.getWindowInfo();
        if(!e||!n||!this.isValidWindowInfo(i))return null;
        var o=s.getVisibleSize(),a=Math.max(e.width,o.width||720),l=Math.max(e.height,o.height||1280);
        if(a<=0||l<=0)return null;
        var h=n.width*Math.abs(t.scale.x||1),u=n.height*Math.abs(t.scale.y||1),d=-a*e.anchorX,y=l*(1-e.anchorY),f=t.position.x-h*n.anchorX,p=t.position.y+u*(1-n.anchorY);
        return{
            left:i.width*((f-d)/a),top:i.height*((y-p)/l),width:i.width*(h/a),height:i.height*(u/l)
        }
    }
    isValidWindowInfo(t) {
        return!!t&&t.width>0&&t.height>0
    }
    createStyleKey(t) {
        return[Math.round(t.left),Math.round(t.top),Math.round(t.width),Math.round(t.height)].join(":")
    }
    playTapFeedback() {
        var t=Date.now();
        t-this.lastTapFeedbackAt<250||(this.lastTapFeedbackAt=t,u.playClickSfx())
    }
    shouldShowEntry() {
        var t=c.current;
        return"wechat"===t.name&&t.capabilities.gameClub
    }
    destroyGameClubButton() {
        this.gameClubButton&&this.gameClubButton.destroy(),this.gameClubButton=null,this.platformStyleKey=""
    }
    loadSprite(t,e) {
        d.loadSpriteFrame(t,(function(n,i){
            !n&&i&&e.node.isValid?e.spriteFrame=i:console.warn("[GameCenterController] Failed to load sprite: "+t,n)
        }))
    }
}

const n = GameCenterController;

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/PlaythroughRankingEntryController.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose } from './babelHelpers';
import { cclegacy, _decorator, Button, Node, UITransform, Sprite, view, Vec3, Component } from 'cc';
import { AudioManager } from './AudioManager';
import { ResourceLoadCache } from './ResourceLoadCache';
import { safeOff } from './NodeChildren';
import { applySpriteFrameFullCanvas } from './SpriteFrameFit';
import { PopupService } from './PopupService';
import { PlatformAccountService } from './PlatformAccountService';
import { PlatformSDK } from './PlatformSDK';
import { PlaythroughRankingService } from './PlaythroughRankingService';
const { ccclass, property } = _decorator;

const t = inheritsLoose;
const e = _decorator;
const o = Button;
const r = Node;
const a = UITransform;
const l = Sprite;
const s = view;
const u = Vec3;
const c = Component;
const h = AudioManager;
const y = ResourceLoadCache;
const d = safeOff;
const p = applySpriteFrameFullCanvas;
const f = PopupService;
const g = PlatformAccountService;
const v = PlatformSDK;
const m = PlaythroughRankingService;

var C;
var P = e.ccclass;
var E = "PlaythroughRankingEntry";
var R = "textures/Playthrough/icon_ranking/spriteFrame";

@ccclass('PlaythroughRankingEntryController')
export class PlaythroughRankingEntryController extends Component {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        super();
        const t = this;
        this.entry=null,this.iconFrame=null,this.isRequestingRankingProfile=!1,this.refreshVisibility=function(){
            var n;
            null!=(n=t.entry)&&n.isValid&&(t.entry.active=!0,t.layoutEntry(t.entry))
        },this.onEntryTap=function(){
            h.playClickSfx(),m.isEditorWebPreviewEnabled()||g.getCachedRankingUserProfile()?t.openRankingPopup():t.isRequestingRankingProfile||(t.isRequestingRankingProfile=!0,g.requestRankingUserProfile().catch((function(){
                return g.createAnonymousProfile()
            })).then((function(){
                t.isRequestingRankingProfile=!1,t.node.isValid&&t.openRankingPopup()
            })))
        }
    }
    start() {
        v.isAppStoreRuntime()||"taptap"===g.getPlatformName()?this.removeEntry():(this.ensureEntry(),this.refreshVisibility())
    }
    onDestroy() {
        var n,t;
        d(this.entry,null!=(n=null==(t=o.EventType)?void 0:t.CLICK)?n:"click",this.onEntryTap,this),this.entry=null
    }
    removeEntry() {
        var n,t,i,e=null!=(n=this.entry)&&n.isValid?this.entry:this.node.getChildByName(E);
        null!=e&&e.isValid?(d(e,null!=(t=null==(i=o.EventType)?void 0:i.CLICK)?t:"click",this.onEntryTap,this),e.removeFromParent(),e.destroy(),this.entry=null):this.entry=null
    }
    ensureEntry() {
        var n=this.node.getChildByName(E);
        if(null!=n&&n.isValid)return this.entry=n,this.layoutEntry(n),void this.bindEntry(n);
        var t=new r(E);
        t.layer=this.node.layer;
        var i=t.addComponent(a);
        i.setContentSize(88,88),i.setAnchorPoint(.5,.5);
        var e=new r("Icon");
        e.layer=t.layer,e.addComponent(a).setContentSize(82,82);
        var s=e.addComponent(l);
        s.sizeMode=l.SizeMode.CUSTOM,t.addChild(e);
        var u=t.addComponent(o);
        u.transition=o.Transition.SCALE,u.zoomScale=.92,this.bindEntry(t),this.node.addChild(t),t.setSiblingIndex(this.node.children.length-1),this.layoutEntry(t),this.loadIcon(s),this.entry=t
    }
    bindEntry(n) {
        var t,i,e=null!=(t=null==(i=o.EventType)?void 0:i.CLICK)?t:"click";
        d(n,e,this.onEntryTap,this),n.on(e,this.onEntryTap,this)
    }
    layoutEntry(n) {
        var t,i=s.getVisibleSize(),e=this.node.getComponent(a),o=Math.max(null!=(t=null==e?void 0:e.width)?t:0,i.width||720),r=this.node.getChildByName("AnnouncementButton"),l=null!=r&&r.isValid?r.position.x:Math.min(292,o/2-44-12),c=null!=r&&r.isValid?r.position.y-100:-164;
        n.setPosition(new u(l,c,34))
    }
    loadIcon(n) {
        var t=this;
        this.iconFrame?p(n,this.iconFrame):y.loadSpriteFrame(R,(function(i,e){
            t.node.isValid&&n.isValid&&(!i&&e?(t.iconFrame=e,p(n,e)):console.warn("[PlaythroughRankingEntryController] Failed to load icon: "+R,i))
        }))
    }
    openRankingPopup() {
        f.openPlaythroughRankingPopup(this.node,{
            onClose:function(){

            }
        })
    }
}

const i = PlaythroughRankingEntryController;

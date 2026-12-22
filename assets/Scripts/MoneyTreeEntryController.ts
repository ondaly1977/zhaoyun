// @ts-nocheck
// 逆向生成自 chunks:///_virtual/MoneyTreeEntryController.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose } from './babelHelpers';
import { cclegacy, _decorator, Button, Node, UITransform, Sprite, Component } from 'cc';
import { AudioManager } from './AudioManager';
import { isLobbyExtraEntriesEnabled, isMoneyTreeEnabled } from './ReleaseFeatureFlags';
import { GlobalEventBus } from './EventBus';
import { MoneyTreeService, MONEY_TREE_CHANGED_EVENT } from './MoneyTreeService';
import { safeOff, getNodeChildCount } from './NodeChildren';
import { ResourceLoadCache } from './ResourceLoadCache';
import { isEditorPrefabEditing } from './EditorRuntimeGuard';
import { hideLobbyRedPointNotice, showLobbyRedPointNotice } from './LobbyRedPointNotice';
import { PopupService } from './PopupService';
const { ccclass, property } = _decorator;

const n = inheritsLoose;
const o = _decorator;
const i = Button;
const r = Node;
const s = UITransform;
const a = Sprite;
const l = Component;
const u = AudioManager;
const d = isMoneyTreeEnabled;
const c = GlobalEventBus;
const h = MoneyTreeService;
const y = MONEY_TREE_CHANGED_EVENT;
const p = safeOff;
const C = getNodeChildCount;
const f = ResourceLoadCache;
const E = isEditorPrefabEditing;
const m = hideLobbyRedPointNotice;
const T = showLobbyRedPointNotice;
const g = PopupService;

var v;
var N = o.ccclass;
var M = "MoneyTreeButton";
var b = "MoneyTreeIcon";
var S = "MoneyTreeRedPoint";

export const MONEY_TREE_BUTTON_NODE = "MoneyTreeButton";

@ccclass('MoneyTreeEntryController')
export class MoneyTreeEntryController extends Component {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        super();
        const n = this;
        this.buttonNode=null,this.moneyTreeChangedHandler=function(e){
            return n.refresh(e)
        },this.onTap=function(){
            d()?(u.playClickSfx(),g.openMoneyTreePopup(n.node,{
                onClose:function(){
                    return n.refresh(h.getSnapshot())
                }
            })):n.hideExistingEntry()
        }
    }
    start() {
        if(E())return;
        if(!isLobbyExtraEntriesEnabled()||!d())return void this.hideExistingEntry();
        h.init(),this.buttonNode=this.ensureEntry(),this.bindButton(),c.on(y,this.moneyTreeChangedHandler),this.refresh(h.getSnapshot())
    }
    onDestroy() {
        c.off(y,this.moneyTreeChangedHandler),p(this.buttonNode,i.EventType.CLICK,this.onTap,this),m(this.buttonNode,S)
    }
    ensureEntry() {
        var e,n,t,o,l,u,d=this.node.getChildByName(M);
        null!=(e=d)&&e.isValid||((d=new r(M)).layer=this.node.layer,this.node.addChild(d));
        var c=null!=(n=d.getComponent(s))?n:d.addComponent(s);
        c.setContentSize(100,100),c.setAnchorPoint(.5,.5);
        var h=null!=(t=d.getComponent(i))?t:d.addComponent(i);
        h.transition=i.Transition.SCALE,h.zoomScale=1.08;
        var y=d.getChildByName(b);
        null!=(o=y)&&o.isValid||((y=new r(b)).layer=d.layer,d.addChild(y)),(null!=(l=y.getComponent(s))?l:y.addComponent(s)).setContentSize(76,76);
        var p=null!=(u=y.getComponent(a))?u:y.addComponent(a);
        return p.sizeMode=a.SizeMode.CUSTOM,d.active=!0,d.setPosition(292,152,0),d.setSiblingIndex(Math.max(0,C(this.node)-1)),p.spriteFrame||f.loadSpriteFrame("textures/ui/common/yaoqianshu/spriteFrame",(function(e,n){
            var t;
            !e&&n&&null!=(t=y)&&t.isValid?p.spriteFrame=n:console.warn("[MoneyTreeEntryController] Failed to load icon.",e)
        })),d
    }
    hideExistingEntry() {
        var e=this.node.getChildByName(M);
        null!=e&&e.isValid&&(e.active=!1),this.buttonNode=null!=e?e:null
    }
    bindButton() {
        var e,n=null==(e=this.buttonNode)?void 0:e.getComponent(i);
        n&&(p(n.node,i.EventType.CLICK,this.onTap,this),n.node.on(i.EventType.CLICK,this.onTap,this))
    }
    refresh(e) {
        var n=this.buttonNode;
        null!=n&&n.isValid&&(e.eligible?T(n,{
            nodeName:S,spritePath:"textures/ui/common/redpoint/spriteFrame",size:28,x:30,y:30,warningContext:"MoneyTreeEntryController"
        }):m(n,S))
    }
}

const t = MoneyTreeEntryController;

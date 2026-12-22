// @ts-nocheck
// 逆向生成自 chunks:///_virtual/TitlelessPopupPanel.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Node, UITransform, Sprite } from 'cc';
import { ResourceLoadCache } from './ResourceLoadCache';
import { applySpriteFrameFullCanvas } from './SpriteFrameFit';

const t = cclegacy;
const n = Node;
const l = UITransform;
const o = Sprite;
const i = ResourceLoadCache;
const a = applySpriteFrameFullCanvas;

var s = "textures/ui/popups/bg_common_titleless/spriteFrame";

export class TitlelessPopupPanel {
    [key: string]: any;
    static [key: string]: any;
    static create(e,t) {
        var r,u,p,c,d=new n(null!=(r=t.name)?r:"TitlelessPopupPanel");
        d.layer=e.layer,d.addComponent(l).setContentSize(t.width,t.height),d.setPosition(null!=(u=t.x)?u:0,null!=(p=t.y)?p:0,null!=(c=t.z)?c:1);
        var f=d.addComponent(o);
        return f.sizeMode=o.SizeMode.CUSTOM,f.type=o.Type.SLICED,e.addChild(d),i.loadSpriteFrame(s,(function(e,t){
            d.isValid&&f.isValid&&!e&&t?(a(f,t),f.type=o.Type.SLICED):e&&console.warn("[TitlelessPopupPanel] Failed to load panel background: "+s,e)
        })),d
    }
}

const e = TitlelessPopupPanel;

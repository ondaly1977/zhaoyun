// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattlePlayerLevelBadgeView.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Tween, Node, Label, Color, Vec3, isValid } from 'cc';
import { parseHuaguoshanPlayerUnitConfigId, HUAGUOSHAN_PLAYER_UNIT_MAX_LEVEL } from './HuaguoshanPlayerUnitScaling';

const t = cclegacy;
const n = Tween;
const i = Node;
const l = Label;
const o = Color;
const s = Vec3;
const a = isValid;
const r = parseHuaguoshanPlayerUnitConfigId;
const d = HUAGUOSHAN_PLAYER_UNIT_MAX_LEVEL;

export class BattlePlayerLevelBadgeView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.nodes=new Map,this.deps=e
    }
    clear() {
        var e=Array.from(this.nodes.values());
        this.nodes.clear();
        for(var t=0,n=e; t<n.length;
        t++){
            var i=n[t];
            this.destroyNode(i)
        }
    }
    destroy(e) {
        var t,n=null!=(t=this.nodes.get(e))?t:null;
        this.nodes.delete(e),this.destroyNode(n)
    }
    reset(e) {
        var t=this.nodes.get(e.uid);
        null!=t&&t.isValid&&(n.stopAllByTarget(t),t.setPosition(this.getPosition(e)))
    }
    upsert(e) {
        var t,n,s=this.deps.getUnitNode(e.uid);
        if(null==s||!s.isValid||"player"!==e.side||e.level<=1)this.destroy(e.uid);
        else{
            var a=null!=(t=this.nodes.get(e.uid))?t:null;
            if(null!=(n=a)&&n.isValid)a.parent!==s&&a.setParent(s,!1);
            else{
                a=new i("LevelBadge"),this.deps.ensureTransform(a,40,38);
                var r=a.addComponent(l);
                r.fontSize=36,r.lineHeight=38,r.horizontalAlign=l.HorizontalAlign.CENTER,r.verticalAlign=l.VerticalAlign.CENTER,this.addLabelOutline(a,3,new o(0,0,0,255)),s.addChild(a),this.nodes.set(e.uid,a)
            }var d=a.getComponent(l);
            d.string=""+e.level,d.color=this.getColor(e),a.setPosition(this.getPosition(e)),a.setSiblingIndex(this.deps.getNodeChildCount(s)-1)
        }
    }
    getPosition(e) {
        var t,n=this.deps.getUnitCells(e);
        if(n.length<=1)return new s(24,24,0);
        var i=this.deps.getCellMetrics(),l=i.width+i.gapX,o=i.height+i.gapY,a=null!=(t=e.position)?t:e.cell,r=Math.max.apply(Math,n.map((function(e){
            return e.x
        }))),d=Math.min.apply(Math,n.map((function(e){
            return e.y
        })));
        return new s((r-a.x)*l+24,(a.y-d)*o+24,0)
    }
    getColor(e) {
        return e.level>=this.getMaxLevel(e)?new o(255,152,34,255):new o(255,255,255,255)
    }
    getMaxLevel(e) {
        return r(e.configId)?d:5
    }
    addLabelOutline(e,t,n) {
        var i=e.getComponent(l);
        i&&(i.enableOutline=!0,i.outlineColor=n,i.outlineWidth=t)
    }
    destroyNode(e) {
        a(e,!0)&&(n.stopAllByTarget(e),e.destroy())
    }
}

const e = BattlePlayerLevelBadgeView;

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardGuideView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Tween, Node, Vec3, Graphics, UIOpacity, Color, tween, Sprite, UITransform } from 'cc';
import { BattleGridRules } from './BattleGridRules';

const t = createForOfIteratorHelperLoose;
const a = cclegacy;
const i = Tween;
const s = Node;
const n = Vec3;
const o = Graphics;
const l = UIOpacity;
const r = Color;
const d = tween;
const u = Sprite;
const h = UITransform;
const c = BattleGridRules;

export class BattleBoardGuideView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.attackRangeGuide=null,this.rangeBuffGuide=null,this.lastAttackRange=null,this.lastPlacementKey=null,this.dropGuides=new Map,this.deps=e
    }
    reset() {
        this.attackRangeGuide=null,this.lastAttackRange=null,this.lastPlacementKey=null,this.dropGuides.clear()
    }
    destroy() {
        for(var e,a,s,n=t(this.dropGuides.values()); !(s=n()).done;
        ){
            var o=s.value;
            o.isValid&&this.stopPlacementPulse(o)
        }null!=(e=this.attackRangeGuide)&&e.isValid&&i.stopAllByTarget(this.attackRangeGuide),null!=(a=this.rangeBuffGuide)&&a.isValid&&i.stopAllByTarget(this.rangeBuffGuide),this.reset()
    }
    showRangeBuffAtLocalPositions(e) {
        var a,u,h=this.deps.getBoardRoot(),c=this.deps.getLayout();
        if(h&&c&&0!==e.length){
            null!=(a=this.rangeBuffGuide)&&a.isValid||(this.rangeBuffGuide=new s("RangeBuffGuide"),this.deps.ensureTransform(this.rangeBuffGuide,c.computedBoardWidth,this.deps.getBoardHeight()),this.rangeBuffGuide.setPosition(new n(0,0,0)),this.rangeBuffGuide.addComponent(o),this.rangeBuffGuide.addComponent(l),h.addChild(this.rangeBuffGuide));
            var p=this.rangeBuffGuide;
            p.active=!0,this.deps.placeBelowUnits(p);
            var g=null!=(u=p.getComponent(l))?u:p.addComponent(l);
            g.opacity=255;
            var f=p.getComponent(o);
            f.clear();
            for(var m,v=t(e); !(m=v()).done;
            ){
                var G=m.value,B=Math.max(c.cellWidth,c.cellHeight),R=B*Math.max(0,G.baseRange),k=B*Math.max(G.baseRange,G.baseRange+G.bonusRange);
                f.fillColor=new r(255,255,255,26),f.strokeColor=new r(0,0,0,51),f.lineWidth=6,f.circle(G.position.x,G.position.y,R),f.fill(),f.stroke(),f.fillColor=new r(255,214,64,24),f.strokeColor=new r(255,212,72,135),f.lineWidth=7,f.circle(G.position.x,G.position.y,k),f.stroke()
            }i.stopAllByTarget(g),d(g).repeatForever(d().to(.55,{
                opacity:145
            },{
                easing:"sineInOut"
            }).to(.55,{
                opacity:255
            },{
                easing:"sineInOut"
            })).start()
        }
    }
    hideRangeBuff() {
        var e,t;
        if(null!=(e=this.rangeBuffGuide)&&e.isValid){
            var a=this.rangeBuffGuide.getComponent(l);
            a&&i.stopAllByTarget(a),null==(t=this.rangeBuffGuide.getComponent(o))||t.clear(),this.rangeBuffGuide.active=!1
        }
    }
    showPlacementAtCell(e) {
        this.showPlacementAtCells([e])
    }
    showPlacementAtCells(e) {
        var a=this,i=this.deps.getBoardRoot(),s=this.deps.getLayout();
        if(i&&s){
            var n=e.map((function(e){
                return c.key(e)
            })).sort(),o=n.join("|");
            if(this.lastPlacementKey!==o||!n.every((function(e){
                var t;
                return null==(t=a.dropGuides.get(e))?void 0:t.active
            }))){
                this.lastPlacementKey=o;
                for(var l,r=new Set(n),d=t(this.dropGuides.entries()); !(l=d()).done;
                ){
                    var u=l.value,h=u[0],p=u[1];
                    r.has(h)||(this.stopPlacementPulse(p),p.active=!1)
                }this.deps.ensureAddTileSpriteFrame();
                for(var g,f=t(e); !(g=f()).done;
                ){
                    var m=g.value;
                    this.showPlacementGuide(i,s,m)
                }
            }
        }
    }
    hidePlacement() {
        this.lastPlacementKey=null;
        for(var e,a=t(this.dropGuides.values()); !(e=a()).done;
        ){
            var i=e.value;
            this.stopPlacementPulse(i),i.active=!1
        }
    }
    refreshPlacementSprites() {
        for(var e,a=t(this.dropGuides.values()); !(e=a()).done;
        ){
            var i=e.value,s=i.getComponent(u);
            s&&i.active&&(s.spriteFrame=this.deps.getAddTileSpriteFrame(),s.sizeMode=u.SizeMode.CUSTOM)
        }
    }
    showAttackRangeAtLocalPosition(e,t,a) {
        var i;
        void 0===a&&(a=0);
        var l=this.deps.getBoardRoot(),d=this.deps.getLayout();
        if(l&&d){
            null!=(i=this.attackRangeGuide)&&i.isValid||(this.attackRangeGuide=new s("AttackRangeGuide"),this.deps.ensureTransform(this.attackRangeGuide,d.computedBoardWidth,this.deps.getBoardHeight()),this.attackRangeGuide.setPosition(new n(0,0,0)),this.attackRangeGuide.addComponent(o),l.addChild(this.attackRangeGuide));
            var u=this.attackRangeGuide;
            this.stopPlacementPulse(u),u.active=!0,this.deps.placeBelowUnits(u);
            var h=u.getComponent(o),c=Math.max(d.cellWidth,d.cellHeight)*Math.max(0,t),p=Math.max(d.cellWidth,d.cellHeight)*Math.max(0,t+Math.max(0,a));
            this.lastAttackRange&&Math.abs(this.lastAttackRange.x-e.x)<.5&&Math.abs(this.lastAttackRange.y-e.y)<.5&&Math.abs(this.lastAttackRange.radius-c)<.5&&Math.abs(this.lastAttackRange.bonusRadius-p)<.5||(this.lastAttackRange={
                x:e.x,y:e.y,radius:c,bonusRadius:p
            },h.clear(),h.fillColor=new r(255,255,255,26),h.strokeColor=new r(0,0,0,51),h.lineWidth=6,h.circle(e.x,e.y,c),h.fill(),h.stroke(),a>0&&(h.strokeColor=new r(255,212,72,135),h.lineWidth=7,h.circle(e.x,e.y,p),h.stroke()))
        }
    }
    hideAttackRange() {
        var e,t;
        null!=(e=this.attackRangeGuide)&&e.isValid&&(null==(t=this.attackRangeGuide.getComponent(o))||t.clear(),this.attackRangeGuide.active=!1,this.lastAttackRange=null)
    }
    showPlacementGuide(e,t,a) {
        var i,n=c.key(a),o=this.dropGuides.get(n);
        null!=(i=o)&&i.isValid||(o=new s("BoardDropGuide_"+n),e.addChild(o),o.addComponent(h),o.addComponent(u),o.addComponent(l),this.dropGuides.set(n,o)),o.active=!0,o.setPosition(this.deps.getCellPosition(a)),this.deps.placeBelowUnits(o),o.getComponent(h).setContentSize(.56*(t.cellWidth+10),.56*(t.cellHeight+10));
        var r=o.getComponent(u);
        r.spriteFrame=this.deps.getAddTileSpriteFrame(),r.sizeMode=u.SizeMode.CUSTOM,o.getComponent(l).opacity=255
    }
    stopPlacementPulse(e) {
        if(e.isValid){
            i.stopAllByTarget(e),e.setScale(new n(1,1,1));
            var t=e.getComponent(l);
            t&&(i.stopAllByTarget(t),t.opacity=255)
        }
    }
}

const e = BattleBoardGuideView;

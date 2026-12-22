// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardTileLayerView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Node, Vec3, Sprite, UIOpacity } from 'cc';

const t = createForOfIteratorHelperLoose;
const r = cclegacy;
const i = Node;
const a = Vec3;
const o = Sprite;
const s = UIOpacity;

var l = "GroundDecorationLayer";

export class BattleBoardTileLayerView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.deps=e
    }
    renderGroundDecorationLayer(e) {
        var t=this.deps.getBoardRoot(),r=this.deps.getLayout(),o=this.deps.getMap(),s=this.deps.getGroundDecorationSpriteFrames();
        if(t&&r&&o&&0!==s.length){
            var d=t.getChildByName(l);
            null!=d&&d.isValid&&(d.removeFromParent(),d.destroy());
            var n=new i(l);
            t.isValid&&(n.layer=t.layer);
            var h=this.deps.getBoardVisualWidth()+400,p=this.deps.getBoardVisualHeight()+400;
            this.deps.ensureTransform(n,h,p),n.setPosition(new a(0,0,0));
            for(var u=this.deps.createSeededRandom(e),c=0; c<40;
            c+=1){
                var v=s[Math.floor(u()*s.length)];
                v&&n.addChild(this.createGroundDecorationNode(v,c,h,p,u))
            }t.addChild(n)
        }
    }
    renderCells() {
        var e=this.deps.getBoardRoot(),t=this.deps.getMap();
        if(e&&t)for(var r=0; r<t.height;
        r+=1)for(var i=0; i<t.width;
        i+=1){
            var a={
                x:i,y:r
            },o=this.createCellNode(a,this.deps.getCellVisualType(a));
            e.addChild(o)
        }
    }
    refreshCells(e) {
        var r=this.deps.getBoardRoot(),i=this.deps.getMap();
        if(null!=r&&r.isValid&&i&&0!==e.length)for(var a,o=new Set,s=t(e); !(a=s()).done;
        ){
            var l=a.value;
            if(!(l.x<0||l.x>=i.width||l.y<0||l.y>=i.height)){
                var d=l.x+","+l.y;
                if(!o.has(d)){
                    o.add(d);
                    var n=r.getChildByName("Cell_"+l.x+"_"+l.y);
                    null!=n&&n.isValid&&this.refreshCellOverlay(n,l)
                }
            }
        }
    }
    createTileSpriteNode(e,t) {
        var r=this.deps.getLayout();
        if(!r)throw new Error("[BattleBoardTileLayerView] Layout is required before creating tile sprites.");
        var a=new i(e);
        this.deps.ensureTransform(a,r.cellWidth,r.cellHeight);
        var s=a.addComponent(o);
        return s.spriteFrame=t,s.sizeMode=o.SizeMode.CUSTOM,a
    }
    createCellNode(e,t) {
        var r=this,a=this.deps.getLayout(),o=this.deps.getBaseTileSpriteFrame();
        if(!a||!o)throw new Error("[BattleBoardTileLayerView] Tile layer is not ready.");
        var s=new i("Cell_"+e.x+"_"+e.y);
        this.deps.ensureTransform(s,a.cellWidth,a.cellHeight),s.setPosition(this.deps.getCellPosition(e)),s.addChild(this.createTileSpriteNode("BaseTile",o));
        var l=this.deps.getOverlayTileSpriteFrame(e,t);
        return l&&s.addChild(this.createTileSpriteNode("OverlayTile",l)),s.on(i.EventType.TOUCH_START,(function(){
            return r.deps.hideAttackRangeGuide()
        })),s
    }
    refreshCellOverlay(e,t) {
        var r,i=this.deps.getLayout();
        if(i){
            var a=this.deps.getOverlayTileSpriteFrame(t,this.deps.getCellVisualType(t)),s=e.getChildByName("OverlayTile");
            if(a){
                var l=null!=s&&s.isValid?s:this.createTileSpriteNode("OverlayTile",a);
                this.deps.ensureTransform(l,i.cellWidth,i.cellHeight);
                var d=null!=(r=l.getComponent(o))?r:l.addComponent(o);
                d.spriteFrame=a,d.sizeMode=o.SizeMode.CUSTOM,l.layer=e.layer,l.parent||e.addChild(l)
            }else null!=s&&s.isValid&&(s.removeFromParent(),s.destroy())
        }
    }
    createGroundDecorationNode(e,t,r,a,l) {
        var d=new i("GroundDecoration_"+t),n=e.originalSize;
        this.deps.ensureTransform(d,n.width,n.height),d.setPosition(.5*-r+l()*r,.5*-a+l()*a,0),d.angle=18*l()*2-18;
        var h=.3+l()*(.58-.3);
        d.setScale(h,h,1),d.addComponent(s).opacity=Math.floor(180+65*l());
        var p=d.addComponent(o);
        return p.spriteFrame=e,p.sizeMode=o.SizeMode.CUSTOM,d
    }
}

const e = BattleBoardTileLayerView;

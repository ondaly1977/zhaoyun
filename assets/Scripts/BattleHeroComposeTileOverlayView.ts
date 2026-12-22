// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHeroComposeTileOverlayView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Sprite, isValid } from 'cc';
import { BattleGridRules } from './BattleGridRules';

const t = createForOfIteratorHelperLoose;
const r = cclegacy;
const i = Sprite;
const o = isValid;
const a = BattleGridRules;

export class BattleHeroComposeTileOverlayView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.tileFrames=new Map,this.deps=e
    }
    clear() {
        this.tileFrames.clear()
    }
    sync(e) {
        for(var r,i=new Map,o=t(e); !(r=o()).done;
        )for(var s,l=r.value,n=t(l.cells); !(s=n()).done;
        ){
            var d=s.value;
            i.set(a.key(d),l.frame)
        }for(var p,u=new Set,v=t(this.tileFrames.keys()); !(p=v()).done;
        ){
            var h=p.value;
            u.add(h)
        }for(var f,c=t(i.keys()); !(f=c()).done;
        ){
            var m=f.value;
            u.add(m)
        }this.tileFrames.clear();
        for(var y,C=t(i.entries()); !(y=C()).done;
        ){
            var g=y.value,F=g[0],S=g[1];
            this.tileFrames.set(F,S)
        }for(var T,B=t(u); !(T=B()).done;
        ){
            var M=T.value;
            this.refreshCell(a.parseKey(M),i.get(M))
        }
    }
    refreshCell(e,t) {
        var r,o,a=this;
        if(this.deps.hasBoardContext()){
            var s=null==(r=this.deps.getBoardRoot())?void 0:r.getChildByName("Cell_"+e.x+"_"+e.y);
            if(null!=s&&s.isValid){
                var l=t?this.deps.getHeroComposeFrameSpriteFrame(t):this.deps.getOverlayTileSpriteFrame(e,this.deps.getCellVisualType(e));
                if(l||!t){
                    var n=s.getChildByName("OverlayTile");
                    if(l){
                        if(!n){
                            var d,p=null!=(d=(n=this.deps.createTileSpriteNode("OverlayTile",l)).getComponent(i))?d:n.addComponent(i);
                            return p.type=i.Type.SLICED,p.sizeMode=i.SizeMode.CUSTOM,s.addChild(n),void n.setSiblingIndex(Math.min(1,this.deps.getNodeChildCount(s)-1))
                        }var u=null!=(o=n.getComponent(i))?o:n.addComponent(i);
                        u.spriteFrame=l,u.type=i.Type.SLICED,u.sizeMode=i.SizeMode.CUSTOM
                    }else this.destroyNode(n)
                }else this.deps.ensureHeroComposeFrameSpriteFrame(t,(function(){
                    return a.refreshCell(e,t)
                }))
            }
        }
    }
    destroyNode(e) {
        o(e,!0)&&e.destroy()
    }
}

const e = BattleHeroComposeTileOverlayView;

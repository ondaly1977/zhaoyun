// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleSpriteSheetFrameCache.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, SpriteFrame, Rect, Size } from 'cc';
import { ResourceLoadCache } from './ResourceLoadCache';

const t = createForOfIteratorHelperLoose;
const i = cclegacy;
const r = SpriteFrame;
const a = Rect;
const s = Size;
const n = ResourceLoadCache;

export class BattleSpriteSheetFrameCache {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.frames=[],this.sheetFrame=null,this.loading=!1,this.generation=0,this.waiters=[],this.options=e
    }
    preload() {
        this.load((function(){

        }))
    }
    load(e) {
        var i=this;
        if(e)if(this.sheetFrame)e({
            sheetFrame:this.sheetFrame,frames:this.frames
        });
        else if(this.loading)this.waiters.push(e);
        else{
            this.loading=!0,this.waiters.push(e);
            var r=this.generation;
            n.loadSpriteFrame(this.options.path,(function(e,a){
                var s;
                if(r===i.generation){
                    if(i.loading=!1,!a||e)return console.warn(i.options.warningLabel,e),void(i.waiters=[]);
                    i.sheetFrame=a,i.frames.length=0,(s=i.frames).push.apply(s,i.createGridFrames(a));
                    var n=[].concat(i.waiters);
                    i.waiters=[];
                    for(var o,h={
                        sheetFrame:a,frames:i.frames
                    },l=t(n); !(o=l()).done;
                    ){
                        (0,o.value)(h)
                    }
                }
            }))
        }
    }
    reset() {
        this.generation+=1,this.frames.length=0,this.sheetFrame=null,this.loading=!1,this.waiters=[]
    }
    createGridFrames(e) {
        var t,i,n,o,h=[],l=this.options,u=l.columns,c=l.rows;
        if(u<=0||c<=0)return h;
        for(var f="full"===this.options.sourceMode,p=e.rect,d=null!=(t=null==(i=e.texture)?void 0:i.width)?t:0,m=null!=(n=null==(o=e.texture)?void 0:o.height)?n:0,g=f&&(d||e.originalSize.width)||p.width,v=f&&(m||e.originalSize.height)||p.height,F=f?0:p.x,w=f?0:p.y,S=g/u,C=v/c,x=0; x<c;
        x+=1)for(var y=0; y<u;
        y+=1){
            var L=new r;
            L.texture=e.texture,L.rect=new a(F+y*S,w+x*C,S,C),L.originalSize=new s(S,C),L.packable=!1,h.push(L)
        }return h
    }
}

const e = BattleSpriteSheetFrameCache;

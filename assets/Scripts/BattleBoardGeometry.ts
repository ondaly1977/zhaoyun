// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardGeometry.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Vec3 } from 'cc';

const e = cclegacy;
const i = Vec3;

export class BattleBoardGeometry {
    [key: string]: any;
    static [key: string]: any;
    static getBoardPosition(t,e,r,h) {
        if(void 0===h&&(h=new i),!r)return console.warn("[BattleBoardGeometry] Missing grid position; using board origin fallback."),h.set(0,0,0);
        var n=t.computedBoardWidth,a=this.getBoardHeight(t,e),o=-n/2+t.cellWidth/2,l=a/2-t.cellHeight/2,d=o+r.x*(t.cellWidth+t.cellGapX),c=l-this.getRowOffset(t,r.y);
        return h.set(d,c,0)
    }
    static getCellFromLocalPosition(t,e,i) {
        var r=-t.computedBoardWidth/2,h=this.getBoardHeight(t,e)/2,n=i.x-r,a=t.cellWidth+t.cellGapX,o=Math.floor(n/a);
        if(n-o*a>t.cellWidth)return null;
        var l=h-i.y,d=t.cellHeight+t.cellGapY,c=Math.floor(l/d);
        return l-c*d>t.cellHeight||o<0||o>=e.width||c<0||c>=e.height?null:{
            x:o,y:c
        }
    }
    static getBoardHeight(t,e) {
        return e.height*t.cellHeight+Math.max(0,e.height-1)*t.cellGapY
    }
    static getBoardVisualWidth(t,e) {
        return t.computedBoardWidth+2*e
    }
    static getBoardVisualHeight(t,e,i) {
        return this.getBoardHeight(t,e)+2*i
    }
    static getBoardGridLineRects(t,e,i) {
        var r=-t.computedBoardWidth/2,h=this.getBoardHeight(t,e)/2,n=[];
        return this.appendGridLineRects(n,t,e,i,r,h,0,e.height),n
    }
    static getDividerSegments(t,e,i) {
        var r=e.dividerPath;
        if(!r||r.length<2)return[this.createHorizontalDividerSegment(t,e,i,0,e.width,Math.floor(e.height/2))];
        for(var h=[],n=0; n<r.length-1;
        n++){
            var a=r[n],o=r[n+1];
            a.y===o.y?h.push(this.createHorizontalDividerSegment(t,e,i,Math.min(a.x,o.x),Math.max(a.x,o.x),a.y)):a.x===o.x&&h.push(this.createVerticalDividerSegment(t,e,i,a.x,Math.min(a.y,o.y),Math.max(a.y,o.y)))
        }return h
    }
    static getDividerJointRects(t,e,i) {
        var r=e.dividerPath;
        if(!r||r.length<3)return[];
        for(var h=[],n=1; n<r.length-1;
        n++){
            var a=r[n-1],o=r[n],l=r[n+1];
            a.x!==l.x&&a.y!==l.y&&h.push(this.createDividerJointRect(t,e,i,o.x,o.y))
        }return h
    }
    static getGridLineY(t,e,i) {
        return this.getBoardHeight(t,e)/2-this.getRowOffset(t,i)+t.cellGapY/2
    }
    static appendGridLineRects(t,e,i,r,h,n,a,o) {
        if(!(o<=0)){
            for(var l=n-this.getRowOffset(e,a),d=o*e.cellHeight+Math.max(0,o-1)*e.cellGapY,c=l-d,g=0; g<=i.width;
            g++){
                var u=h+g*(e.cellWidth+e.cellGapX)-r/2;
                t.push({
                    x:u,y:c-r/2,width:r,height:d+r
                })
            }for(var s=0; s<=o;
            s++){
                var f=l-s*(e.cellHeight+e.cellGapY)-r/2;
                t.push({
                    x:h-r/2,y:f,width:e.computedBoardWidth+r,height:r
                })
            }
        }
    }
    static getRowOffset(t,e) {
        return e*(t.cellHeight+t.cellGapY)
    }
    static createDividerJointRect(t,e,i,r,h) {
        var n=i;
        return{
            x:-t.computedBoardWidth/2+r*(t.cellWidth+t.cellGapX)-n/2,y:this.getGridLineY(t,e,h)-n/2,width:n,height:n
        }
    }
    static createHorizontalDividerSegment(t,e,i,r,h,n) {
        var a=-t.computedBoardWidth/2+r*(t.cellWidth+t.cellGapX)-i/2,o=(h-r)*t.cellWidth+Math.max(0,h-r-1)*t.cellGapX+i;
        return{
            x:a,y:this.getGridLineY(t,e,n)-i/2,width:o,height:i
        }
    }
    static createVerticalDividerSegment(t,e,i,r,h,n) {
        var a=-t.computedBoardWidth/2+r*(t.cellWidth+t.cellGapX)-i/2,o=this.getGridLineY(t,e,h),l=this.getGridLineY(t,e,n);
        return{
            x:a,y:l-i/2,width:i,height:o-l+i
        }
    }
}

const t = BattleBoardGeometry;

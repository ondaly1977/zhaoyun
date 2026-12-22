// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleDirectPlayPreviewWukongPlacer.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { BattleGridRules } from './BattleGridRules';

const t = extendsHelper;
const n = createForOfIteratorHelperLoose;
const l = cclegacy;
const r = BattleGridRules;

export class BattleDirectPlayPreviewWukongPlacer {
    [key: string]: any;
    static [key: string]: any;
    static pick(e) {
        var t=this.collect(e,!1);
        if(t.length>0)return this.toPlacement(t[0]);
        var n=this.collect(e,!0);
        return n.length>0?this.toPlacement(n[0]):null
    }
    static toPlacement(e) {
        return{
            wu:t({

            },e.wu),kong:t({

            },e.kong),shouldUnlock:e.shouldUnlock
        }
    }
    static collect(e,t) {
        for(var n=this.collectOpenCells(e),l=this.collectRouteCells(e.map),a=new Set(l.map((function(e){
            return r.key(e)
        }))),o=[],u=0; u<e.map.height;
        u+=1)for(var c=0; c<e.map.width-1;
        c+=1){
            var s={
                x:c,y:u
            },i={
                x:c+1,y:u
            };
            if(this.canUseCell(e,s,a,t)&&this.canUseCell(e,i,a,t)){
                var h=(e.canPlacePlayerUnit(s)?0:1)+(e.canPlacePlayerUnit(i)?0:1);
                if(!(!t&&h>0||t&&0===h)){
                    var f=h>0;
                    o.push({
                        wu:s,kong:i,shouldUnlock:f,closedCount:h,score:this.score(e.map,s,i,f,n,l)
                    })
                }
            }
        }return o.sort((function(e,t){
            return t.closedCount-e.closedCount||e.score-t.score||e.wu.y-t.wu.y||e.wu.x-t.wu.x
        }))
    }
    static collectOpenCells(e) {
        for(var t=[],n=0; n<e.map.height;
        n+=1)for(var l=0; l<e.map.width;
        l+=1){
            var r={
                x:l,y:n
            };
            e.canPlacePlayerUnit(r)&&t.push(r)
        }return t
    }
    static collectRouteCells(e) {
        for(var l,a=new Map,o=function(e){
            a.set(r.key(e),t({

            },e))
        },u=n(null!=(c=e.guaranteedRoute)?c:[]); !(l=u()).done;
        ){
            var c;
            o(l.value)
        }for(var s,i=n(null!=(h=e.enemyRoutePaths)?h:[]); !(s=i()).done;
        )for(var h,f,m=s.value,v=n(null!=(y=m.cells)?y:[]); !(f=v()).done;
        ){
            var y;
            o(f.value)
        }if(0===a.size){
            for(var C,d=n(e.enemySpawnCells); !(C=d()).done;
            ){
                o(C.value)
            }o(e.playerCoreCell)
        }return Array.from(a.values())
    }
    static canUseCell(e,t,n,l) {
        var a,o=e.map;
        if(!r.isInside(o,t))return!1;
        var u=r.key(t);
        return!(n.has(u)||e.tutorialReservedCells.some((function(e){
            return r.sameCell(e,t)
        }))||r.sameCell(o.playerCoreCell,t)||!0===(null==(a=o.playerCoreCells)?void 0:a.some((function(e){
            return r.sameCell(e,t)
        })))||r.sameCell(o.enemyCoreCell,t)||o.playerSpawnCells.some((function(e){
            return r.sameCell(e,t)
        }))||o.enemySpawnCells.some((function(e){
            return r.sameCell(e,t)
        }))||!l&&o.blockedCells.some((function(e){
            return r.sameCell(e,t)
        }))||e.hasPlayerUnit(t))
    }
    static score(e,t,n,l,r,a) {
        var o=this,u=[t,n],c=Math.min(this.getMinDistance(t,r),this.getMinDistance(n,r)),s=a.length>0?Math.min(this.getMinDistance(t,a),this.getMinDistance(n,a)):0,i=(t.x+n.x)/2,h=(t.y+n.y)/2,f=Math.abs(i-(e.width-1)/2)+Math.abs(h-(e.height-1)/2);
        return 18*c+6*(a.length>0?Math.abs(s-1):0)+(c>1?12*(c-1):0)+.2*f+(r.some((function(e){
            return u.some((function(t){
                return o.areAdjacent(t,e)
            }))
        }))?-4:0)+(l?.5:0)
    }
    static areAdjacent(e,t) {
        return Math.abs(e.x-t.x)+Math.abs(e.y-t.y)===1
    }
    static getMinDistance(e,t) {
        return 0===t.length?0:t.reduce((function(t,n){
            return Math.min(t,r.distance(e,n))
        }),Number.POSITIVE_INFINITY)
    }
}

const e = BattleDirectPlayPreviewWukongPlacer;

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleFirstTutorialLayoutPlanner.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { BattleGridRules } from './BattleGridRules';

const t = createForOfIteratorHelperLoose;
const n = extendsHelper;
const l = cclegacy;
const r = BattleGridRules;

var a = [{x:1,y:0},{x:0,y:1}];

export class BattleFirstTutorialLayoutPlanner {
    [key: string]: any;
    static [key: string]: any;
    static pick(e) {
        var l=this.collectOpenCells(e);
        if(l.length<3||0===e.clearableGrassCells.length)return null;
        for(var o,u=new Map(l.map((function(e){
            return[r.key(e),e]
        }))),s=this.collectRouteCells(e.map),i=[],c=t(l); !(o=c()).done;
        )for(var f=o.value,h=0,v=a; h<v.length;
        h++){
            var y=v[h],m=u.get(r.key({
                x:f.x+y.x,y:f.y+y.y
            }));
            if(m)for(var p,C=t(l); !(p=C()).done;
            ){
                var g=p.value;
                if(!r.sameCell(g,f)&&!r.sameCell(g,m)){
                    var d=[g,f,m],w=this.pickShovelCell(e,d,s);
                    w&&i.push({
                        bow:n({

                        },g),wu:n({

                        },f),kong:n({

                        },m),shovel:w,score:this.score(e.map,g,f,m,w,s)
                    })
                }
            }
        }i.sort((function(e,t){
            return e.score-t.score||e.wu.y-t.wu.y||e.wu.x-t.wu.x||e.bow.y-t.bow.y||e.bow.x-t.bow.x
        }));
        var M=i[0];
        return M?this.cloneLayout(M):null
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
            a.set(r.key(e),n({

            },e))
        },u=t(null!=(s=e.guaranteedRoute)?s:[]); !(l=u()).done;
        ){
            var s;
            o(l.value)
        }for(var i,c=t(null!=(f=e.enemyRoutePaths)?f:[]); !(i=c()).done;
        )for(var f,h,v=i.value,y=t(null!=(m=v.cells)?m:[]); !(h=y()).done;
        ){
            var m;
            o(h.value)
        }if(0===a.size){
            for(var p,C=t(e.enemySpawnCells); !(p=C()).done;
            ){
                o(p.value)
            }o(e.playerCoreCell)
        }return Array.from(a.values())
    }
    static pickShovelCell(e,t,l) {
        var a=this,o=e.clearableGrassCells.filter((function(t){
            return r.isInside(e.map,t)
        })).filter((function(t){
            return!a.isStructuralReservedCell(e.map,t,l)
        })).filter((function(e){
            return!t.some((function(t){
                return r.sameCell(t,e)
            }))
        })).map((function(e){
            var n=a.getMinDistance(e,t),r=a.getMinDistance(e,l);
            return{
                cell:e,score:(1===n?-12:8*n)+2*Math.abs(r-1)
            }
        })).sort((function(e,t){
            return e.score-t.score||e.cell.y-t.cell.y||e.cell.x-t.cell.x
        }));
        return o[0]?n({

        },o[0].cell):null
    }
    static isStructuralReservedCell(e,t,n) {
        var l;
        return r.sameCell(e.playerCoreCell,t)||!0===(null==(l=e.playerCoreCells)?void 0:l.some((function(e){
            return r.sameCell(e,t)
        })))||r.sameCell(e.enemyCoreCell,t)||e.playerSpawnCells.some((function(e){
            return r.sameCell(e,t)
        }))||e.enemySpawnCells.some((function(e){
            return r.sameCell(e,t)
        }))||n.some((function(e){
            return r.sameCell(e,t)
        }))
    }
    static score(e,t,n,l,r,a) {
        var o=[n,l],u=Math.min(this.getMinDistance(n,a),this.getMinDistance(l,a)),s=this.getMinDistance(t,a),i=this.getMinDistance(t,o),c=this.getMinDistance(r,[t].concat(o)),f=(n.x+l.x)/2,h=(n.y+l.y)/2,v=Math.abs(f-(e.width-1)/2)+Math.abs(h-(e.height-1)/2);
        return 10*Math.abs(u-1)+4*Math.abs(s-2)+5*Math.max(0,i-1)+8*Math.max(0,c-1)+.25*v
    }
    static getMinDistance(e,t) {
        return 0===t.length?0:t.reduce((function(t,n){
            return Math.min(t,r.distance(e,n))
        }),Number.POSITIVE_INFINITY)
    }
    static cloneLayout(e) {
        return{
            bow:n({

            },e.bow),wu:n({

            },e.wu),kong:n({

            },e.kong),shovel:n({

            },e.shovel)
        }
    }
}

const e = BattleFirstTutorialLayoutPlanner;

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleRoutePathfinder.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { GRID_DIRECTIONS } from './BattleConstants';
import { BattleGridRules } from './BattleGridRules';

const t = extendsHelper;
const n = createForOfIteratorHelperLoose;
const r = cclegacy;
const a = GRID_DIRECTIONS;
const l = BattleGridRules;

export class BattleRoutePathfinder {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.deps=e
    }
    findRoutePath(e,r) {
        var u,i,s=this.deps.getMap(),o=null==(u=s.enemyRoutePaths)?void 0:u.find((function(t){
            return l.sameCell(t.spawnCell,e)
        }));
        if(null!=o&&o.cells.length)return o.cells.map((function(e){
            return t({

            },e)
        }));
        var f=new Set((null!=(i=s.guaranteedRoute)?i:[]).map((function(e){
            return l.key(e)
        })));
        f.add(l.key(e)),f.add(l.key(r));
        var c=[t({

        },e)],h=new Map;
        for(h.set(l.key(e),null); c.length>0;
        ){
            var d=c.shift();
            if(l.sameCell(d,r))break;
            for(var y,p=n(a); !(y=p()).done;
            ){
                var v=y.value,x={
                    x:d.x+v.x,y:d.y+v.y
                },m=l.key(x);
                l.isInside(s,x)&&f.has(m)&&!h.has(m)&&(h.set(m,l.key(d)),c.push(x))
            }
        }var k=l.key(r);
        if(!h.has(k))return[t({

        },e)];
        for(var B=[],R=k; R;
        ){
            var g;
            B.push(l.parseKey(R)),R=null!=(g=h.get(R))?g:null
        }return B.reverse()
    }
    findWallJumpTarget(e,n,r,a) {
        for(var u,i=Math.min(n.length-1,Math.max(1,Math.floor(a))),s=Number.POSITIVE_INFINITY,o=1; o<=i;
        o+=1){
            var f=n[o];
            if(!this.isBlocked(f)&&!(l.sameCell(f,r)||l.distance(f,r)<=1)){
                var c=l.distance(e,f);
                c<=1||c>a||f.x!==e.x&&f.y!==e.y||this.hasWallBetween(e,f)&&c<s&&(s=c,u=t({

                },f))
            }
        }return u
    }
    hasWallBetween(e,t) {
        if(e.x===t.x){
            for(var n=Math.min(e.y,t.y),r=Math.max(e.y,t.y),a=n+1; a<r;
            a+=1)if(this.isBlocked({
                x:e.x,y:a
            }))return!0;
            return!1
        }if(e.y===t.y){
            for(var l=Math.min(e.x,t.x),u=Math.max(e.x,t.x),i=l+1; i<u;
            i+=1)if(this.isBlocked({
                x:i,y:e.y
            }))return!0;
            return!1
        }return!1
    }
    isBlocked(e) {
        return this.deps.getMap().blockedCells.some((function(t){
            return t.x===e.x&&t.y===e.y
        }))
    }
}

const e = BattleRoutePathfinder;

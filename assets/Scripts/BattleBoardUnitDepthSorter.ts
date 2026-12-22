// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardUnitDepthSorter.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Vec3 } from 'cc';
import { getNodeChildrenInto } from './NodeChildren';

const e = cclegacy;
const i = Vec3;
const n = getNodeChildrenInto;

var r = "Unit_";

export const UNIT_NODE_PREFIX = "Unit_";

export class BattleBoardUnitDepthSorter {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        this.entries=[],this.childrenScratch=[],this.depthPositionScratch=new i,this.deps=t
    }
    normalize(e) {
        if(null!=e&&e.isValid){
            for(var i=n(e,this.childrenScratch),r=0,s=0; s<i.length;
            s+=1){
                var h,d=i[s];
                if(null!=d&&d.isValid){
                    var o=t.getUnitUidFromNode(d),l=null!==o?this.deps.getRuntimeUnit(o):null,a=l?this.deps.getBoardPosition(null!=(h=l.position)?h:l.cell,this.depthPositionScratch):d.position,u=this.entries[r];
                    u?(u.node=d,u.index=s,u.unitUid=o,u.depthX=a.x,u.depthY=a.y):this.entries.push({
                        node:d,index:s,unitUid:o,depthX:a.x,depthY:a.y
                    }),r+=1
                }
            }this.entries.length=r;
            for(var c=!0,p=1; p<this.entries.length;
            p+=1)if(t.compareEntries(this.entries[p-1],this.entries[p])>0){
                c=!1;
                break
            }if(!c){
                this.entries.sort(t.compareEntries);
                for(var f=0; f<this.entries.length;
                f+=1){
                    var g=this.entries[f].node;
                    null!=g&&g.isValid&&g.parent===e&&g.getSiblingIndex()!==f&&g.setSiblingIndex(f)
                }
            }
        }
    }
    static compareEntries(t,e) {
        var i=null!==t.unitUid,n=null!==e.unitUid;
        return i!==n?i?-1:1:i&&n?Math.abs(t.depthY-e.depthY)>.001?e.depthY-t.depthY:Math.abs(t.depthX-e.depthX)>.001?t.depthX-e.depthX:t.unitUid-e.unitUid:t.index-e.index
    }
    static getUnitUidFromNode(t) {
        var e=null==t?void 0:t.name;
        if("string"!=typeof e||!e.startsWith(r))return null;
        var i=Number(e.slice(r.length));
        return Number.isFinite(i)?i:null
    }
}

const t = BattleBoardUnitDepthSorter;

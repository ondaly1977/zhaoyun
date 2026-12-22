// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleAttackGeometry.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Vec3 } from 'cc';

const n = cclegacy;
const e = Vec3;

export class BattleAttackGeometry {
    [key: string]: any;
    static [key: string]: any;
    static getAngleFromPoints(t,n) {
        var e=n.x-t.x,a=n.y-t.y;
        return 180*Math.atan2(a,e)/Math.PI-90
    }
    static getOffset(t,n) {
        var a=(t+90)*Math.PI/180;
        return new e(Math.cos(a)*n,Math.sin(a)*n,0)
    }
    static add(t,n) {
        return new e(t.x+n.x,t.y+n.y,t.z+n.z)
    }
    static getHorizontalDirection(t,n) {
        return n&&n.x>=t.x?-1:1
    }
    static getMeleeDashPosition(t,n,a,r,c) {
        var o=n.x-t.x,i=n.y-t.y,u=Math.hypot(o,i);
        if(u<=0)return t;
        var y=Math.min(r,Math.max(a,u-c)),h=Math.min(y,u);
        return new e(t.x+o/u*h,t.y+i/u*h,t.z)
    }
    static getArcPeak(t,n,a,r,c) {
        var o=Math.hypot(n.x-t.x,n.y-t.y),i=Math.min(r,Math.max(a,o*c));
        return new e((t.x+n.x)/2,(t.y+n.y)/2+i,0)
    }
}

const t = BattleAttackGeometry;

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleSlowZoneController.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';

const e = createForOfIteratorHelperLoose;
const n = extendsHelper;
const i = cclegacy;

export class BattleSlowZoneController {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.zones=[]
    }
    reset() {
        this.zones.length=0
    }
    addAreaEffects(t) {
        if(t&&0!==t.length)for(var i,o=e(t); !(i=o()).done;
        ){
            var r=i.value;
            this.isValidSlowZone(r)&&this.zones.push(n({

            },r,{
                remainingSeconds:r.durationSeconds
            }))
        }
    }
    update(t) {
        for(var e=0,n=0; n<this.zones.length;
        n+=1){
            var i=this.zones[n];
            i.remainingSeconds-=t,i.remainingSeconds>0&&(this.zones[e]=i,e+=1)
        }this.zones.length=e
    }
    getSpeedMultiplier(t,e) {
        for(var n=1,i=0; i<this.zones.length;
        i+=1){
            var o=this.zones[i];
            this.containsPoint(t,e,o)&&(n=Math.min(n,o.speedMultiplier))
        }return Math.max(.15,n)
    }
    isValidSlowZone(t) {
        return"slowZone"===t.areaType&&t.durationSeconds>0&&Number.isFinite(t.startX)&&Number.isFinite(t.startY)&&Number.isFinite(t.endX)&&Number.isFinite(t.endY)&&t.width>0&&t.speedMultiplier>0
    }
    containsPoint(t,e,n) {
        var i=n.endX-n.startX,o=n.endY-n.startY,r=t-n.startX,s=e-n.startY,a=i*i+o*o,l=n.width/2;
        if(a<=1e-6)return r*r+s*s<=l*l;
        var u=(r*i+s*o)/a;
        u=Math.max(0,Math.min(1,u));
        var c=t-(n.startX+i*u),d=e-(n.startY+o*u);
        return c*c+d*d<=l*l
    }
}

const t = BattleSlowZoneController;

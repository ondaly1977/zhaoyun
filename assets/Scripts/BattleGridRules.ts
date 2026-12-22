// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleGridRules.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const n = cclegacy;

export class BattleGridRules {
    [key: string]: any;
    static [key: string]: any;
    static isInside(t,n) {
        return n.x>=0&&n.x<t.width&&n.y>=0&&n.y<t.height
    }
    static sameCell(t,n) {
        return t.x===n.x&&t.y===n.y
    }
    static distance(t,n) {
        return Math.abs(t.x-n.x)+Math.abs(t.y-n.y)
    }
    static positionDistance(t,n) {
        var e=t.x-n.x,r=t.y-n.y;
        return Math.sqrt(e*e+r*r)
    }
    static isPlayerSideCell(t,n) {
        return this.isInside(t,n)
    }
    static isEnemySideCell(t,n) {
        return!1
    }
    static getDividerYAtCellColumn(t,n) {
        var e;
        return null!=(e=this.getDividerYAtColumn(t.dividerPath,n))?e:Math.floor(t.height/2)
    }
    static getDividerYAtColumn(t,n) {
        if(!t||t.length<2)return null;
        for(var e=n+.5,r=0; r<t.length-1;
        r++){
            var i=t[r],u=t[r+1];
            if(i.y===u.y){
                var l=Math.min(i.x,u.x),o=Math.max(i.x,u.x);
                if(e>=l&&e<=o)return i.y
            }
        }return null
    }
    static key(t) {
        return t.x+","+t.y
    }
    static parseKey(t) {
        if(t&&"object"==typeof t)return{
            x:Number(t.x)||0,y:Number(t.y)||0
        };
        if("string"!=typeof t)return console.warn("[BattleGridRules] Invalid grid key; using origin fallback.",t),{
            x:0,y:0
        };
        var n=t.split(",").map((function(t){
            return Number(t)
        }));
        return{
            x:n[0],y:n[1]
        }
    }
    static mirrorCell(t,n) {
        return{
            x:t.width-1-n.x,y:t.height-1-n.y
        }
    }
}

const t = BattleGridRules;

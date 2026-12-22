// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHeroComposeSystem.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';

const r = createForOfIteratorHelperLoose;
const t = extendsHelper;
const n = cclegacy;

export class BattleHeroComposeSystem {
    [key: string]: any;
    static [key: string]: any;
    static compose(e,n) {
        for(var i,o=this,u=e.filter((function(e){
            return"player"===e.side&&"hero_char"===e.unitClass
        })),c=new Map,s=r(u); !(i=s()).done;
        ){
            var a=i.value;
            c.set(this.cellKey(a.cell.x,a.cell.y),a)
        }for(var l,f=n.filter((function(e){
            return o.isValidRecipe(e)
        })).sort((function(e,r){
            var t,n; return(null!=(t=r.priority)?t:0)-(null!=(n=e.priority)?n:0)
        })),d=new Set,p=[],h=function(){
            var e=l.value;
            if(d.has(e.uid))return 0;
            var n=f.find((function(r){
                return r.charIds[0]===e.type&&o.findRecipeUnits(e,r,c,d)
            }));
            if(!n)return 0;
            var i=o.findRecipeUnits(e,n,c,d);
            if(!i)return 0;
            for(var u,s=r(i); !(u=s()).done;
            ){
                var a=u.value;
                d.add(a.uid)
            }var h=i.map((function(e){
                return t({

                },e.cell)
            }));
            p.push({
                groupId:o.groupKey(n,i),recipe:n,unitUids:i.map((function(e){
                    return e.uid
                })),cells:h
            })
        },y=r(u);
        !(l=y()).done;
        )h();
        return p
    }
    static findRecipeUnits(e,t,n,i) {
        for(var o,u=r(this.getDirectionSteps(t.direction)); !(o=u()).done;
        ){
            for(var c=o.value,s=[],a=!0,l=0; l<t.charIds.length;
            l++){
                var f=n.get(this.cellKey(e.cell.x+c.x*l,e.cell.y+c.y*l));
                if(!f||i.has(f.uid)||f.type!==t.charIds[l]){
                    a=!1;
                    break
                }s.push(f)
            }if(a)return s
        }return null
    }
    static isValidRecipe(e) {
        return!!e&&"string"==typeof e.heroUnitId&&Array.isArray(e.charIds)&&e.charIds.length>=2
    }
    static getDirectionSteps(e) {
        switch(e){
            case"left_to_right":return[{
                x:1,y:0
            }];
            case"top_to_bottom":return[{
                x:0,y:1
            }];
            default:return[]
        }
    }
    static cellKey(e,r) {
        return e+","+r
    }
    static groupKey(e,r) {
        var t=r.map((function(e){
            return e.uid
        })).sort((function(e,r){
            return e-r
        })).join("|");
        return e.heroUnitId+":uids:"+t
    }
}

const e = BattleHeroComposeSystem;

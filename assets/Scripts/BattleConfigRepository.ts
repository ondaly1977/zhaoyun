// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleConfigRepository.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';

const r = createForOfIteratorHelperLoose;
const t = cclegacy;

export class BattleConfigRepository {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.maps=new Map,this.units=new Map,this.heroChars=new Map,this.heroRecipes=new Map,this.handDrawPools=null,this.testHandDrawPools=null,this.monsters=new Map,this.bosses=new Map,this.bossesByTrialOrder=new Map,this.bossesByOrder=new Map,this.monsterSkills=new Map,this.dynamicWaves=null,this.huaguoshanDefense=null,this.layout=null
    }
    load(e) {
        var t,s,n,o;
        this.maps.clear(),this.units.clear(),this.heroChars.clear(),this.heroRecipes.clear(),this.handDrawPools=null!=(t=e.handDrawPools)?t:null,this.testHandDrawPools=null!=(s=e.testHandDrawPools)?s:null,this.monsters.clear(),this.bosses.clear(),this.bossesByTrialOrder.clear(),this.bossesByOrder.clear(),this.monsterSkills.clear(),this.dynamicWaves=null!=(n=e.dynamicWaves)?n:null,this.huaguoshanDefense=null!=(o=e.huaguoshanDefense)?o:null,this.layout=e.layout;
        for(var a,i=r(e.maps); !(a=i()).done;
        ){
            var l=a.value;
            this.maps.set(l.id,l)
        }for(var u,h=r(e.units); !(u=h()).done;
        ){
            var f=u.value;
            this.units.set(f.id,f)
        }for(var c,d=r(null!=(v=e.heroChars)?v:[]); !(c=d()).done;
        ){
            var v,g=c.value;
            this.heroChars.set(g.charId,g)
        }for(var p,y=r(this.normalizeHeroRecipes(e.heroRecipes)); !(p=y()).done;
        ){
            var w=p.value;
            this.heroRecipes.set(w.recipeId,w)
        }for(var m,B=r(null!=(b=e.monsters)?b:[]); !(m=B()).done;
        ){
            var b,D=m.value;
            this.monsters.set(D.id,D)
        }for(var H,M=r(null!=(O=e.bosses)?O:[]); !(H=M()).done;
        ){
            var O,R=H.value;
            this.bosses.set(R.id,R),this.bossesByOrder.set(R.bossOrder,R),"number"==typeof R.trialOrder&&this.bossesByTrialOrder.set(R.trialOrder,R)
        }for(var C,P=r(null!=(E=e.monsterSkills)?E:[]); !(C=P()).done;
        ){
            var E,k=C.value;
            this.monsterSkills.set(k.id,k)
        }
    }
    normalizeHeroRecipes(e) {
        var t=[];
        return function e(s){
            if(Array.isArray(s))for(var n,o=r(s); !(n=o()).done;
            ){
                e(n.value)
            }else s&&"object"==typeof s&&"string"==typeof s.recipeId&&t.push(s)
        }(e),t
    }
    getMap(e) {
        var r=this.maps.get(e);
        if(!r)throw new Error("Battle map config not found: "+e);
        return r
    }
    getMaps() {
        return Array.from(this.maps.values())
    }
    getUnit(e) {
        var r=this.units.get(e);
        if(!r)throw new Error("Battle unit config not found: "+e);
        return r
    }
    getHeroChar(e) {
        var r=this.heroChars.get(e);
        if(!r)throw new Error("Battle hero char config not found: "+e);
        return r
    }
    getHeroChars() {
        return Array.from(this.heroChars.values())
    }
    getHeroRecipes() {
        return Array.from(this.heroRecipes.values())
    }
    getHandDrawPools() {
        return this.handDrawPools
    }
    getTestHandDrawPools() {
        return this.testHandDrawPools
    }
    getMonster(e) {
        var r=this.monsters.get(e);
        if(!r)throw new Error("Battle monster config not found: "+e);
        return r
    }
    getBossByTrialOrder(e) {
        var r;
        return"number"!=typeof e?null:null!=(r=this.bossesByTrialOrder.get(e))?r:null
    }
    getBossByOrder(e) {
        var r;
        return null!=(r=this.bossesByOrder.get(e))?r:null
    }
    getBoss(e) {
        var r;
        return null!=(r=this.bosses.get(e))?r:null
    }
    getBosses() {
        return Array.from(this.bosses.values())
    }
    getMonsterSkill(e) {
        var r=this.monsterSkills.get(e);
        if(!r)throw new Error("Battle monster skill config not found: "+e);
        return r
    }
    getDynamicWaves() {
        if(!this.dynamicWaves)throw new Error("Battle dynamic wave config not loaded");
        return this.dynamicWaves
    }
    getHuaguoshanDefense() {
        if(!this.huaguoshanDefense)throw new Error("Huaguoshan defense config not loaded");
        return this.huaguoshanDefense
    }
    getLayout() {
        if(!this.layout)throw new Error("Battle layout config not loaded");
        return this.layout
    }
}

const e = BattleConfigRepository;

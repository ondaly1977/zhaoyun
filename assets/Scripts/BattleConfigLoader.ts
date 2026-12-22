// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleConfigLoader.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy } from 'cc';
import { JsonConfigLoader } from './JsonConfigLoader';

const t = createForOfIteratorHelperLoose;
const o = asyncToGenerator;
const a = regeneratorRuntime;
const n = cclegacy;
const s = JsonConfigLoader;

export class BattleConfigLoader {
    [key: string]: any;
    static [key: string]: any;
    static loadAll() {
        var e=o(a().mark((function e(){
            var t,o,n,r,l,i,c,u,f,d,b,g,p;
            return a().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.next=2,Promise.all([s.load("configs/battle/battle_maps"),s.load("configs/battle/battle_units"),s.load("configs/battle/battle_hero_chars"),s.load("configs/battle/battle_hero_recipes"),s.load("configs/battle/battle_hand_draw_pools"),s.load("configs/battle/battle_test_hand_draw_pools"),s.load("configs/battle/battle_monsters"),s.load("configs/battle/battle_bosses"),s.load("configs/battle/battle_monster_skills"),s.load("configs/battle/battle_dynamic_waves"),s.load("configs/battle/battle_layout"),s.load("configs/battle/huaguoshan_defense")]);
                    case 2:return t=e.sent,o=t[0],n=t[1],r=t[2],l=t[3],i=t[4],c=t[5],u=t[6],f=t[7],d=t[8],b=t[9],g=t[10],p=t[11],e.abrupt("return",{
                        maps:o,units:n,heroChars:r,heroRecipes:this.normalizeHeroRecipes(l),handDrawPools:i,testHandDrawPools:c,monsters:u,bosses:f,monsterSkills:d,dynamicWaves:b,layout:g,huaguoshanDefense:p
                    });
                    case 16:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static normalizeHeroRecipes(e) {
        var o=[];
        return function e(a){
            if(Array.isArray(a))for(var n,s=t(a); !(n=s()).done;
            ){
                e(n.value)
            }else a&&"object"==typeof a&&"string"==typeof a.recipeId&&o.push(a)
        }(e),o
    }
}

const e = BattleConfigLoader;

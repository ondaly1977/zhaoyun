// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleMapGenerator.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';

const l = extendsHelper;
const t = createForOfIteratorHelperLoose;
const n = cclegacy;

export class BattleMapGenerator {
    [key: string]: any;
    static [key: string]: any;
    static generate(e) {
        return this.cloneFixedMap(e)
    }
    static generateVariants(e) {
        return[this.cloneFixedMap(e)]
    }
    static generateRandomFromPool(e,l,t) {
        var n;
        void 0===t&&(t=!1);
        var r=e.filter((function(e){
            return"string"==typeof(null==e?void 0:e.id)&&e.id.startsWith("map_black_wind_")
        })).sort((function(e,l){
            return e.id.localeCompare(l.id)
        })),a=r.length>0?r:[l],o=Math.floor(Math.random()*a.length),s=this.cloneFixedMap(null!=(n=a[o])?n:l);
        return t?this.withGrassCellsCleared(s):s
    }
    static cloneFixedMap(e) {
        var t,n,r,a,o=this;
        return l({

        },e,{
            randomizeOnStart:!1,playerSpawnCells:this.cloneCells(e.playerSpawnCells),enemySpawnCells:this.cloneCells(e.enemySpawnCells),playerCoreCells:this.cloneCells(null!=(t=e.playerCoreCells)?t:[]),blockedCells:this.cloneCells(e.blockedCells),guaranteedRoute:this.cloneCells(null!=(n=e.guaranteedRoute)?n:[]),startingEmptyCells:this.cloneCells(null!=(r=e.startingEmptyCells)?r:[]),enemyRoutePaths:null==(a=e.enemyRoutePaths)?void 0:a.map((function(e){
                return{
                    spawnCell:l({

                    },e.spawnCell),targetCell:l({

                    },e.targetCell),cells:o.cloneCells(e.cells)
                }
            })),dividerPath:void 0
        })
    }
    static cloneCells(e) {
        return e.map((function(e){
            return l({

            },e)
        }))
    }
    static withGrassCellsCleared(e) {
        for(var n,r,a,o=this,s=new Set([].concat(e.playerSpawnCells.map((function(e){
            return o.cellKey(e)
        })),e.enemySpawnCells.map((function(e){
            return o.cellKey(e)
        })),(null!=(n=e.guaranteedRoute)?n:[]).map((function(e){
            return o.cellKey(e)
        })),[this.cellKey(e.playerCoreCell)],(null!=(r=e.playerCoreCells)?r:[]).map((function(e){
            return o.cellKey(e)
        })),[this.cellKey(e.enemyCoreCell)])),i=new Map,u=t(null!=(c=e.startingEmptyCells)?c:[]); !(a=u()).done;
        ){
            var c,p=a.value;
            i.set(this.cellKey(p),l({

            },p))
        }for(var C=0; C<e.height;
        C+=1)for(var h=0; h<e.width;
        h+=1){
            var y={
                x:h,y:C
            },d=this.cellKey(y);
            s.has(d)||i.set(d,y)
        }return l({

        },e,{
            blockedCells:e.blockedCells.filter((function(e){
                return s.has(o.cellKey(e))
            })),startingEmptyCells:Array.from(i.values())
        })
    }
    static cellKey(e) {
        return e.x+","+e.y
    }
}

const e = BattleMapGenerator;

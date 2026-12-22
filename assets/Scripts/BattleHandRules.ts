// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHandRules.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { resolveHandUnitVisualByTypeAndLevel, createBasicSoldierHandUnit } from './BattleHandTypes';
import { isShovelToolType, SHOVEL_TOOL_RULES } from './ShovelToolCard';
import { parseHuaguoshanPlayerUnitConfigId, createHuaguoshanBasicSoldierHandUnitFromRuntime, createHuaguoshanBasicSoldierHandUnit } from './HuaguoshanPlayerUnitScaling';

const n = extendsHelper;
const t = cclegacy;
const i = resolveHandUnitVisualByTypeAndLevel;
const r = createBasicSoldierHandUnit;
const o = isShovelToolType;
const a = SHOVEL_TOOL_RULES;
const s = parseHuaguoshanPlayerUnitConfigId;
const u = createHuaguoshanBasicSoldierHandUnitFromRuntime;
const l = createHuaguoshanBasicSoldierHandUnit;

var c = new Set(["blade","spear","bow","hammer"]);
var h = {wu:"悟",kong:"空",hgs_tangseng_1:"唐",hgs_tangseng_2:"鱼"};

export class BattleHandRules {
    [key: string]: any;
    static [key: string]: any;
    static isBasicWeaponType(e) {
        return c.has(e)
    }
    static shouldShowUnitShadow(n) {
        return(void 0===n.unitClass||"soldier"===n.unitClass)&&e.isBasicWeaponType(n.type)
    }
    static isCombatUnit(n) {
        return"tool"!==n.unitClass&&!e.isShoveUnit(n)
    }
    static isHeroCharUnit(e) {
        return"hero_char"===e.unitClass
    }
    static isShoveUnit(e) {
        return o(e.type)
    }
    static isGoldShoveUnit(n) {
        return e.isShoveUnit(n)&&"gold"===n.shovelVariant
    }
    static isToolUnit(n) {
        return"tool"===n.unitClass||e.isShoveUnit(n)
    }
    static canUpgrade(n) {
        return e.isShoveUnit(n)?a.canUpgrade:e.isCombatUnit(n)&&!e.isHeroCharUnit(n)
    }
    static canMerge(n,t) {
        return!(e.isToolUnit(n)||e.isToolUnit(t)||e.isHeroCharUnit(n)||e.isHeroCharUnit(t)||n.type!==t.type||n.level!==t.level)
    }
    static createFromRuntime(e) {
        if(s(e.configId)){
            var t=u(e);
            if(t)return t
        }var r=i(e.type,e.level);
        return r?n({
            id:e.configId,unitClass:"hero_char"===e.unitClass?"hero_char":"soldier",runtimeUid:"hero_char"===e.unitClass?e.uid:void 0,charId:"hero_char"===e.unitClass?e.type:void 0,charText:"hero_char"===e.unitClass?h[e.type]:void 0,level:e.level
        },r):{
            id:e.configId,unitClass:"hero_char"===e.unitClass?"hero_char":"soldier",runtimeUid:"hero_char"===e.unitClass?e.uid:void 0,charId:"hero_char"===e.unitClass?e.type:void 0,charText:"hero_char"===e.unitClass?h[e.type]:void 0,level:e.level,type:e.type,spritePath:"",sourceWidth:80,sourceHeight:80
        }
    }
    static getMergedUnit(n,t,i) {
        if(!e.canMerge(t,i))return null;
        if(s(t.id)||s(i.id))return l(t.type,t.level+1);
        var o=n.getUnit(t.id);
        if(!o.mergeTo)return null;
        var a=n.getUnit(o.mergeTo);
        return r(a.id,a.type,a.level)
    }
}

const e = BattleHandRules;

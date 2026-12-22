// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHandDrawSystem.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { BASIC_HAND_UNITS } from './BattleHandTypes';
import { SHOVEL_TOOL_CARD_ID } from './ShovelToolCard';

const e = createForOfIteratorHelperLoose;
const t = cclegacy;
const n = BASIC_HAND_UNITS;
const i = SHOVEL_TOOL_CARD_ID;

var a = {categoryWeights:[{category:"soldier",weight:60},{category:"coreHeroChar",weight:15},{category:"tool",weight:5}],pools:{soldier:[{unitId:"blade_lv1",weight:25},{unitId:"spear_lv1",weight:25},{unitId:"bow_lv1",weight:25},{unitId:"hammer_lv1",weight:25}],coreHeroChar:[{tag:"hero_char",weight:100}],tool:[{unitId:i,weight:100}]}};
var o = "tool";
var s = "coreHeroChar";
var u = [["bow_lv1","bow_lv1","hero_char_wu","hero_char_kong",i],["blade_lv1","spear_lv1","bow_lv1","hammer_lv1","blade_lv1"]];
var h = [["wu","kong"],["di_bajie_ba","di_bajie_jie"],["di_lijing_li","di_lijing_jing"],["di_shaseng_sha","di_shaseng_seng"],["di_weizheng_wei","di_weizheng_zheng"],["tian_yangjian_yang","tian_yangjian_jian"],["tian_nezha_ne","tian_nezha_zha"],["tian_change_chang","tian_change_e"],["youming_yanwang_yan","youming_yanwang_wang"],["youming_mengpo_meng","youming_mengpo_po"],["youming_niutou_niu","youming_niutou_tou"],["youming_mamian_ma","youming_mamian_mian"],["youming_yanwang_wang","youming_mengpo_po"],["hgs_tangseng_1","hgs_tangseng_2"]];
var l = ["hero_char_hgs_tangseng_1","hero_char_hgs_tangseng_2"];
var d = {wu:"hero_wukong",kong:"hero_wukong",di_bajie_ba:"hero_di_bajie",di_bajie_jie:"hero_di_bajie",di_lijing_li:"hero_di_lijing",di_lijing_jing:"hero_di_lijing",di_shaseng_sha:"hero_di_shaseng",di_shaseng_seng:"hero_di_shaseng",di_weizheng_wei:"hero_di_weizheng",di_weizheng_zheng:"hero_di_weizheng",tian_yangjian_yang:"hero_tian_yangjian",tian_yangjian_jian:"hero_tian_yangjian",tian_nezha_ne:"hero_tian_nezha",tian_nezha_zha:"hero_tian_nezha",tian_change_chang:"hero_tian_change",tian_change_e:"hero_tian_change",youming_yanwang_yan:"hero_youming_yanwang",youming_yanwang_wang:"hero_youming_yanwang",youming_mengpo_meng:"hero_youming_mengpo",youming_mengpo_po:"hero_youming_mengpo",youming_niutou_niu:"hero_youming_niutou",youming_niutou_tou:"hero_youming_niutou",youming_mamian_ma:"hero_youming_mamian",youming_mamian_mian:"hero_youming_mamian",hgs_tangseng_1:"hero_hgs_tangseng",hgs_tangseng_2:"hero_hgs_tangseng"};
var c = {hero_wukong:"di",hero_di_bajie:"di",hero_di_shaseng:"di",hero_di_weizheng:"di",hero_di_lijing:"tian",hero_tian_change:"tian",hero_tian_nezha:"tian",hero_tian_yangjian:"tian",hero_youming_yanwang:"youming",hero_youming_mengpo:"youming",hero_youming_niutou:"youming",hero_youming_mamian:"youming",hero_hgs_tangseng:"di"};
var g = {categoryWeights:[{category:"heroChar",weight:100}],pools:{heroChar:[{tag:"hero_char",weight:100}]}};

export class BattleHandDrawSystem {
    [key: string]: any;
    static [key: string]: any;
    static resetBattleState() {
        this.consecutiveHandsWithoutTool=0,this.consecutiveHandsWithoutHeroChar=0,this.consecutiveHandsWithoutHeroPairProgress=0,this.recentHeroCharIds.length=0
    }
    static getRealmDrawProbabilities(r,e) {
        var t,i,o,u,h,l,d,c,BattleHandDrawSystem;
        void 0===e&&(e={

        });
        var m,v,_=this.createEmptyRealmProbabilities(),y=null!=(t=e.random)?t:function(){
            return.5
        };
        if(e.useTestPools)return this.getStaticRealmDrawProbabilitiesFromPools(null!=(m=r.getTestHandDrawPools())?m:g,null==(v=e.boardContext)?void 0:v.allowedHeroRealms);
        var H=null!=(i=e.runTrialOrder)?i:1,C=this.getDifficultyFactor(H),p=null!=(o=e.boardContext)?o:{

        },P=this.applyPityToPools(null!=(u=r.getHandDrawPools())?u:a,C,null!=(h=e.dynamicAssist)?h:null,p.heroCategoryWeightMultiplier,this.isHeroCharPityEnabled(p),p.toolCategoryWeightMultiplier,this.isShovelCategoryPityEnabled(p));
        if(!this.canDrawMoreHeroChars(null!=(l=e.currentHand)?l:[],p))return _;
        var w=this.getCategoryProbability(P.categoryWeights,s);
        if(w<=0)return _;
        for(var M=null!=(d=P.pools.coreHeroChar)?d:[],b=this.resolveHeroCategoryUnits(M,p),x=this.getDynamicHeroCharRealmShares(b.length>0?b:n,{
            trialOrder:H,currentHand:null!=(c=e.currentHand)?c:[],boardContext:p,dynamicAssist:null!=(BattleHandDrawSystem=e.dynamicAssist)?BattleHandDrawSystem:null,heroPairVariance:this.createHeroPairVariance(H,y),random:y
        }),F=0,S=Object.keys(_); F<S.length;
        F++){
            var I=S[F];
            _[I]=w*x[I]
        }return _
    }
    static draw(r,e,t,n,i,o) {
        var s;
        void 0===e&&(e=1),void 0===t&&(t=[]),void 0===n&&(n={

        }),void 0===i&&(i=Math.random),void 0===o&&(o=null);
        var u=null!=(s=r.getHandDrawPools())?s:a,h=this.getDifficultyFactor(e),l=this.applyPityToPools(u,h,o,n.heroCategoryWeightMultiplier,this.isHeroCharPityEnabled(n),n.toolCategoryWeightMultiplier,this.isShovelCategoryPityEnabled(n));
        return this.drawFromPoolsWithContext(l,{
            trialOrder:e,currentHand:t,boardContext:n,dynamicAssist:o,heroPairVariance:this.createHeroPairVariance(e,i),random:i
        })
    }
    static drawHeroWeaponActionTest(r,e) {
        var t;
        void 0===e&&(e=Math.random);
        var n=null!=(t=r.getTestHandDrawPools())?t:g;
        return this.drawFromPools(n,e)
    }
    static drawFirstTrialTutorialHand(r,e,t,n,i,a,o) {
        if(void 0===t&&(t=1),void 0===n&&(n=1),void 0===i&&(i=0),void 0===a&&(a={

        }),void 0===o&&(o=Math.random),1!==Math.floor(t)||1!==Math.max(1,Math.floor(n)))return null;
        var s=Math.max(0,Math.floor(i)),h=u[s];
        if(h){
            var l=this.createHandFromUnitIds(h,e,o);
            return this.updatePityCounters(l,a),l
        }if(2===s){
            var d=this.createFirstTrialThirdTutorialHand(r,e,t,a,o);
            return this.updatePityCounters(d,a),d
        }return null
    }
    static drawFromPools(r,e) {
        var t,i=this.pickWeighted(r.categoryWeights,e),a=null!=(t=r.pools[i])?t:[],o=this.expandEntries(a);
        return this.drawFromUnits(o.length>0?o:n,e)
    }
    static drawHand(r,e,t,n,i,u,h,l) {
        var d,c,g;
        void 0===t&&(t=0),void 0===n&&(n=1),void 0===i&&(i=!1),void 0===u&&(u={

        }),void 0===h&&(h=Math.random),void 0===l&&(l=null);
        var BattleHandDrawSystem=this.getDifficultyFactor(n),m=[],v=null!=(d=r.getHandDrawPools())?d:a,_=this.applyPityToPools(v,BattleHandDrawSystem,l,u.heroCategoryWeightMultiplier,this.isHeroCharPityEnabled(u),u.toolCategoryWeightMultiplier,this.isShovelCategoryPityEnabled(u)),y=this.getForcedGuarantees(BattleHandDrawSystem,l,this.isShovelCategoryPityEnabled(u));
        this.isHeroCharPityEnabled(u)||(y.needHeroCharGuarantee=!1);
        for(var H=new Set,C=this.createHeroPairVariance(n,h),p=0; p<e;
        p+=1)m.push(this.drawFromPoolsWithContext(_,{
            trialOrder:n,currentHand:m,boardContext:u,dynamicAssist:l,heroPairVariance:C,random:h
        }));
        if(y.needHeroCharGuarantee){
            var P=this.ensureCategoryInHand(m,v,s,t,n,u,C,h);
            null!==P&&H.add(P)
        }if(y.needToolGuarantee){
            var w=this.ensureCategoryInHand(m,v,o,t,n,u,C,h);
            null!==w&&H.add(w)
        }if(i&&this.shouldForceStarterHero(n)){
            var M=this.ensureCategoryInHand(m,v,s,t,n,u,C,h);
            null!==M&&H.add(M)
        }if(i&&this.shouldForceStarterTool(n)&&this.isToolPityEnabled(u)){
            var b=this.ensureCategoryInHand(m,v,o,t,n,u,C,h);
            null!==b&&H.add(b)
        }if(i&&!0===(null==(c=l)?void 0:c.forceOpeningHeroChar)&&this.isHeroCharPityEnabled(u)){
            var x=this.ensureCategoryInHand(m,v,s,t,n,u,C,h);
            null!==x&&H.add(x)
        }if(i&&!0===(null==(g=l)?void 0:g.forceOpeningShovel)&&this.isToolPityEnabled(u)){
            var F=this.ensureCategoryInHand(m,v,o,t,n,u,C,h);
            null!==F&&H.add(F)
        }for(var S=m.filter((function(r){
            return"soldier"===r.unitClass
        })).length,I=0; I<m.length&&S<t;
        I+=1)H.has(I)||"soldier"!==m[I].unitClass&&(m[I]=this.drawSoldier(r,h),S+=1);
        if(S<t)for(var W=0; W<m.length&&S<t;
        W+=1)"soldier"!==m[W].unitClass&&(m[W]=this.drawSoldier(r,h),S+=1);
        return this.enforceHeroCharLimit(m,u,r,h),this.applyHeroComboProgressTarget(m,v,t,n,u,C,h),this.completeHuaguoshanTangSengPair(m,t),this.updatePityCounters(m,u),m
    }
    static drawHeroWeaponActionTestHand(r,e,t) {
        void 0===t&&(t=Math.random);
        for(var n=[]; n.length<e;
        )n.push(this.drawHeroWeaponActionTest(r,t));
        return n
    }
    static drawSoldier(r,e) {
        var t,i;
        void 0===e&&(e=Math.random);
        var o=null!=(i=(null!=(t=r.getHandDrawPools())?t:a).pools.soldier)?i:[],s=this.expandEntries(o).filter((function(r){
            return"soldier"===r.unitClass
        }));
        return this.drawFromUnits(s.length>0?s:n.filter((function(r){
            return"soldier"===r.unitClass
        })),e)
    }
    static drawSoldierFromDefaultPool(r) {
        var e,t=null!=(e=a.pools.soldier)?e:[],i=this.expandEntries(t).filter((function(r){
            return"soldier"===r.unitClass
        }));
        return this.drawFromUnits(i.length>0?i:n.filter((function(r){
            return"soldier"===r.unitClass
        })),r)
    }
    static createHandFromUnitIds(r,e,t) {
        for(var n=this,i=r.slice(0,Math.max(0,Math.floor(e))).map((function(r){
            return n.resolveBasicHandUnit(r)
        })); i.length<e;
        )i.push(this.drawSoldierFromDefaultPool(t));
        return i
    }
    static createFirstTrialThirdTutorialHand(r,e,t,n,i) {
        var a=Math.max(0,Math.floor(e));
        if(a<=0)return[];
        for(var o=[],s=a,u=0; o.length<s&&u<12*s;
        ){
            u+=1;
            var h=this.draw(r,t,o,n,i);
            this.isShovelUnit(h)||o.push(h)
        }for(; o.length<s;
        )o.push(this.drawSoldier(r,i));
        return o
    }
    static resolveBasicHandUnit(r) {
        var e;
        return null!=(e=n.find((function(e){
            return e.id===r
        })))?e:n[0]
    }
    static expandEntries(r) {
        for(var t,n=[],i=e(r); !(t=i()).done;
        )for(var a=t.value,o=this.resolveEntryUnits(a),s=Math.max(0,Math.floor(a.weight)),u=0; u<s;
        u++)n.push.apply(n,o);
        return n
    }
    static applyPityToPools(r,e,t,n,i,a,o) {
        var s=this;
        void 0===e&&(e=0),void 0===t&&(t=null),void 0===n&&(n=1),void 0===i&&(i=!0),void 0===a&&(a=1),void 0===o&&(o=!0);
        var u=r;
        return{
            categoryWeights:u.categoryWeights.map((function(r){
                return{
                    category:r.category,weight:s.applyCategoryPityBoost(r.category,r.weight,e,t,n,i,a,o)
                }
            })),pools:u.pools
        }
    }
    static applyCategoryPityBoost(r,e,t,n,i,a,u,h) {
        var l=this.applyDifficultyWeightScale(e,r,t);
        if(r===o){
            var d=l*Math.max(0,u);
            return h&&this.consecutiveHandsWithoutTool>=this.getShovelBoostThreshold(t)?(d+this.getScaledBoost(4,.15,t))*this.getAssistCategoryWeightMultiplier(r,n):d*this.getAssistCategoryWeightMultiplier(r,n)
        }if(r===s){
            var c=l;
            return a&&this.consecutiveHandsWithoutHeroChar>=this.getHeroBoostThreshold(t)&&(c+=this.getScaledBoost(5,0,t)),a&&(c+=this.getHeroPairProgressCategoryBoost(t)),.4*c*Math.max(0,i)*this.getAssistCategoryWeightMultiplier(r,n)
        }return l*this.getAssistCategoryWeightMultiplier(r,n)
    }
    static getAssistCategoryWeightMultiplier(r,e) {
        return null!=e&&e.enabled?r===o?Math.max(.1,e.shovelWeightMultiplier):r===s?Math.max(.1,e.heroWeightMultiplier):1:1
    }
    static getForcedGuarantees(r,e,t) {
        return void 0===r&&(r=0),void 0===e&&(e=null),void 0===t&&(t=!0),{
            needHeroCharGuarantee:this.consecutiveHandsWithoutHeroChar>=this.getHeroGuaranteeThreshold(r,e),needToolGuarantee:t&&this.consecutiveHandsWithoutTool>=this.getToolGuaranteeThreshold(r,e)
        }
    }
    static ensureCategoryInHand(r,e,t,n,i,a,o,u) {
        if(this.hasCategory(r,t))return null;
        if(t===s&&!this.canDrawMoreHeroChars(r,a))return null;
        var h=this.drawFromPoolsByCategory(e,t,i,r,a,o,u);
        if(!h)return null;
        var l=this.pickReplacementIndex(r,t,n);
        return null===l?null:(r[l]=h,l)
    }
    static pickReplacementIndex(r,e,t) {
        for(var n=0; n<r.length;
        n+=1)if(this.isReplacementSafeForMinSoldiers(r,n,t)&&!this.isCategoryCategory(r[n],e))return n;
        return null
    }
    static hasCategory(r,e) {
        var t=this;
        return r.some((function(r){
            return t.isCategoryCategory(r,e)
        }))
    }
    static isCategoryCategory(r,e) {
        return e===o?this.isShovelUnit(r):"hero_char"===r.unitClass
    }
    static isShovelUnit(r) {
        return"tool"===r.unitClass&&r.id===i
    }
    static isReplacementSafeForMinSoldiers(r,e,t) {
        return t<=0||("soldier"!==r[e].unitClass||r.filter((function(r){
            return"soldier"===r.unitClass
        })).length>t)
    }
    static drawFromPoolsByCategory(r,e,t,n,i,a,u) {
        var h,l=this;
        if(e===s&&!this.canDrawMoreHeroChars(n,i))return null;
        var d=null!=(h=r.pools[e])?h:[],c=(e===s?this.resolveHeroCategoryUnits(d,i):this.expandEntries(d)).filter((function(r){
            return e===o?l.isShovelUnit(r):"hero_char"===r.unitClass
        }));
        return 0===c.length?null:e===s?this.drawDynamicHeroChar(c,{
            trialOrder:t,currentHand:n,boardContext:i,heroPairVariance:a,random:u
        }):this.drawFromUnits(c,u)
    }
    static updatePityCounters(r,t) {
        var n=this,i=r.some((function(r){
            return n.isShovelUnit(r)
        })),a=r.some((function(r){
            return"hero_char"===r.unitClass
        })),o=this.hasHeroPairProgress(r,t);
        i?this.consecutiveHandsWithoutTool=0:this.consecutiveHandsWithoutTool+=1,a?this.consecutiveHandsWithoutHeroChar=0:this.consecutiveHandsWithoutHeroChar+=1,o?this.consecutiveHandsWithoutHeroPairProgress=0:this.consecutiveHandsWithoutHeroPairProgress+=1;
        for(var s,u=e(r); !(s=u()).done;
        ){
            var h=s.value;
            "hero_char"===h.unitClass&&this.recentHeroCharIds.unshift(h.id)
        }this.recentHeroCharIds.splice(6)
    }
    static resolveEntryUnits(r) {
        var e;
        if(r.unitId){
            var t=n.find((function(e){
                return e.id===r.unitId
            }));
            return t?[t]:[]
        }if(!r.tag)return[];
        var i=new Set(null!=(e=r.excludeUnitIds)?e:[]);
        return n.filter((function(e){
            var t;
            return!i.has(e.id)&&(e.unitClass===r.tag||e.id.includes(r.tag)||(null==(t=e.charId)?void 0:t.includes(r.tag)))
        }))
    }
    static resolveHeroCategoryUnits(r,e) {
        var t=this.expandEntries(r),n=e.extraHeroCharEntries;
        return n&&0!==n.length?[].concat(t,this.expandEntries(n)):t
    }
    static getDifficultyFactor(r) {
        var e=Math.max(1,Math.floor(r));
        return e<=10?0:e>=81?1:(e-10)/Math.max(1,71)
    }
    static applyDifficultyWeightScale(r,e,t) {
        return e===o?r*(1+.15*t):e===s?r*(1+1.25*t):r
    }
    static getScaledBoost(r,e,t) {
        return r*(1-e*t)
    }
    static getShovelBoostThreshold(r) {
        return 2+Math.min(1,Math.round(r))
    }
    static shouldForceStarterHero(r) {
        return Math.floor(r)<=2
    }
    static shouldForceStarterTool(r) {
        return Math.floor(r)<=10
    }
    static getHeroBoostThreshold(r) {
        return Math.max(1,3-Math.min(1,Math.round(r)))
    }
    static getToolGuaranteeThreshold(r,e) {
        var t,n;
        void 0===e&&(e=null);
        var i=3+Math.min(1,Math.round(r));
        return Math.max(1,i-Math.max(0,Math.floor(null!=(t=null==(n=e)?void 0:n.shovelGuaranteeThresholdReduction)?t:0)))
    }
    static getHeroGuaranteeThreshold(r,e) {
        var t,n;
        void 0===e&&(e=null);
        var i=Math.max(2,4-Math.min(1,Math.round(r)));
        return Math.max(1,i-Math.max(0,Math.floor(null!=(t=null==(n=e)?void 0:n.heroGuaranteeThresholdReduction)?t:0)))
    }
    static getHeroPairProgressCategoryBoost(r) {
        if(this.consecutiveHandsWithoutHeroPairProgress<2)return 0;
        var e=this.consecutiveHandsWithoutHeroPairProgress-2+1,t=this.lerp(4,2.5,r);
        return Math.min(t,1.25*e)
    }
    static createHeroPairVariance(r,e) {
        var t=this.getDifficultyFactor(r),n=this.lerp(.6,.8,t),i=this.lerp(1.45,1.2,t);
        return n+e()*Math.max(0,i-n)
    }
    static drawFromPoolsWithContext(r,e) {
        var t,i=this.pickWeighted(r.categoryWeights,e.random),a=null!=(t=r.pools[i])?t:[];
        if(i===s){
            if(!this.canDrawMoreHeroChars(e.currentHand,e.boardContext))return this.drawSoldierFromDefaultPool(e.random);
            var o=this.resolveHeroCategoryUnits(a,e.boardContext);
            return this.drawDynamicHeroChar(o.length>0?o:n,e)
        }var u=this.expandEntries(a);
        return this.drawFromUnits(u.length>0?u:n,e.random)
    }
    static enforceHeroCharLimit(r,e,t,n) {
        var i=this.normalizeMaxHeroCharsPerHand(e.maxHeroCharsPerHand);
        if(null!==i)for(var a=0,o=0; o<r.length;
        o+=1)"hero_char"===r[o].unitClass&&(a+=1)>i&&(r[o]=this.drawSoldier(t,n))
    }
    static canDrawMoreHeroChars(r,e) {
        var t=this.normalizeMaxHeroCharsPerHand(e.maxHeroCharsPerHand);
        return null===t||r.filter((function(r){
            return"hero_char"===r.unitClass
        })).length<t
    }
    static applyHeroComboProgressTarget(r,e,t,n,i,a,o) {
        var u,h,l=i.heroComboProgressRates;
        if(l&&0!==l.length){
            var d=Math.max(0,Math.floor(null!=(u=i.activeHeroComboCount)?u:0)),c=Math.max(0,Math.min(1,null!=(h=l[d])?h:0));
            if(!(c<=0||o()>=c)){
                var g=this.drawHeroComboProgressUnit(e,{
                    trialOrder:n,currentHand:r,boardContext:i,heroPairVariance:a,random:o
                });
                if(g){
                    var BattleHandDrawSystem=r.findIndex((function(r){
                        return"hero_char"===r.unitClass
                    })),m=BattleHandDrawSystem>=0?BattleHandDrawSystem:this.pickReplacementIndex(r,s,t);
                    null!==m&&(r[m]=g)
                }
            }
        }
    }
    static completeHuaguoshanTangSengPair(r,e) {
        var t=l[0],i=l[1],a=r.some((function(r){
            return r.id===t
        }));
        if(a!==r.some((function(r){
            return r.id===i
        }))){
            var o=a?t:i,s=a?i:t,u=n.find((function(r){
                return r.id===s
            }));
            if(u){
                var h=this.pickHuaguoshanTangSengPairReplacementIndex(r,o,e);
                null!==h&&(r[h]=u)
            }
        }
    }
    static pickHuaguoshanTangSengPairReplacementIndex(r,e,t) {
        var n=this,i=r.findIndex((function(r){
            return r.id===e
        })),a=r.findIndex((function(r,t){
            return r.id===e&&t!==i
        }));
        if(a>=0)return a;
        var o=r.findIndex((function(r){
            return"tool"===r.unitClass&&!n.isHuaguoshanTangSengPairUnit(r)
        }));
        if(o>=0)return o;
        var s=r.findIndex((function(e,i){
            return"soldier"===e.unitClass&&!n.isHuaguoshanTangSengPairUnit(e)&&n.isReplacementSafeForMinSoldiers(r,i,t)
        }));
        if(s>=0)return s;
        var u=r.findIndex((function(r){
            return"hero_char"===r.unitClass&&!n.isHuaguoshanTangSengPairUnit(r)
        }));
        if(u>=0)return u;
        var h=r.findIndex((function(r){
            return!n.isHuaguoshanTangSengPairUnit(r)
        }));
        return h>=0?h:null
    }
    static isHuaguoshanTangSengPairUnit(r) {
        return l.some((function(e){
            return r.id===e
        }))
    }
    static drawHeroComboProgressUnit(r,e) {
        var t,n=this,i=null!=(t=r.pools.coreHeroChar)?t:[],a=this.filterHeroCharCandidatesByAllowedRealms(this.resolveHeroCategoryUnits(i,e.boardContext).filter((function(r){
            return"hero_char"===r.unitClass
        })),e.boardContext).filter((function(r){
            var t;
            return!n.isCharFromFormedHero(r,null!=(t=e.boardContext.activeHeroUnitIds)?t:[])
        }));
        if(0===a.length)return null;
        var o=a.filter((function(r){
            var t;
            return n.isRelatedHeroCharForBoard(r,null!=(t=e.boardContext.boardHeroCharIds)?t:[])
        })),s=o.length>0?o:a.filter((function(r){
            var t;
            return!n.isDuplicateHeroCharForBoard(r,null!=(t=e.boardContext.boardHeroCharIds)?t:[])
        })),u=s.length>0?s:a,h=u.map((function(r){
            return n.getDynamicHeroCharWeight(r,e)
        }));
        return this.pickWeightedUnits(u,h,e.random)
    }
    static normalizeMaxHeroCharsPerHand(r) {
        return"number"==typeof r&&Number.isFinite(r)?Math.max(0,Math.floor(r)):null
    }
    static isHeroCharPityEnabled(r) {
        return!1!==r.enableHeroCharPity
    }
    static isToolPityEnabled(r) {
        return!1!==r.enableToolPity
    }
    static isShovelPitySuppressedByEmptySpace(r) {
        var e=r.placeableEmptyCellCount;
        return"number"==typeof e&&Number.isFinite(e)&&e>=4
    }
    static isShovelCategoryPityEnabled(r) {
        return this.isToolPityEnabled(r)&&!this.isShovelPitySuppressedByEmptySpace(r)
    }
    static drawDynamicHeroChar(r,e) {
        var t=this,n=this.filterHeroCharCandidatesByAllowedRealms(r.filter((function(r){
            return"hero_char"===r.unitClass
        })),e.boardContext);
        if(0===n.length)return this.drawSoldierFromDefaultPool(e.random);
        var i=n.filter((function(r){
            var n;
            return!t.isCharFromFormedHero(r,null!=(n=e.boardContext.activeHeroUnitIds)?n:[])
        }));
        if(0===i.length)return this.drawSoldierFromDefaultPool(e.random);
        var a=i.map((function(r){
            return t.getDynamicHeroCharWeight(r,e)
        }));
        return this.pickWeightedUnits(i,a,e.random)
    }
    static getDynamicHeroCharRealmShares(r,e) {
        var t=this,n=this.createEmptyRealmProbabilities(),i=this.filterHeroCharCandidatesByAllowedRealms(r.filter((function(r){
            return"hero_char"===r.unitClass
        })),e.boardContext);
        if(0===i.length)return n;
        var a=i.filter((function(r){
            var n;
            return!t.isCharFromFormedHero(r,null!=(n=e.boardContext.activeHeroUnitIds)?n:[])
        }));
        if(0===a.length)return n;
        var o=a.map((function(r){
            return t.getDynamicHeroCharWeight(r,e)
        })),s=o.reduce((function(r,e){
            return r+Math.max(0,e)
        }),0);
        return s<=0||a.forEach((function(r,e){
            var i,a=t.getHeroRealmForChar(r);
            a&&(n[a]+=Math.max(0,null!=(i=o[e])?i:0)/s)
        })),n
    }
    static getDynamicHeroCharWeight(r,e) {
        var t,n,i,a,o;
        if(this.isCharFromFormedHero(r,null!=(t=e.boardContext.activeHeroUnitIds)?t:[]))return 0;
        var s=1,u=this.getDifficultyFactor(e.trialOrder),h=1+Math.min(.95,.24*this.consecutiveHandsWithoutHeroPairProgress),l=null!=(n=e.dynamicAssist)&&n.enabled?Math.max(.1,e.dynamicAssist.heroPairWeightMultiplier):1,d=null!=(i=e.dynamicAssist)&&i.enabled?Math.max(.1,e.dynamicAssist.heroDuplicateWeightMultiplier):1,c=this.lerp(2.8,1.55,u);
        return this.isRelatedHeroCharForCurrentHand(r,e.currentHand)&&(s*=this.lerp(1.45,1.15,u)*h*e.heroPairVariance*l),this.isRelatedHeroCharForBoard(r,null!=(a=e.boardContext.boardHeroCharIds)?a:[])&&(s*=c*h*e.heroPairVariance*l),(this.recentHeroCharIds.includes(r.id)||e.currentHand.some((function(e){
            return e.id===r.id
        })))&&(s*=this.lerp(.35,.75,u)),this.isDuplicateHeroCharForBoard(r,null!=(o=e.boardContext.boardHeroCharIds)?o:[])&&(s*=this.lerp(.22,.65,u)*d),s*=this.getActiveRealmHeroWeight(r,e.boardContext,u),Math.max(.01,s)
    }
    static isRelatedHeroCharForCurrentHand(r,e) {
        var t=this.getHeroPairs(r.charId);
        return!(0===t.length||!r.charId)&&(!e.some((function(e){
            return e.charId===r.charId
        }))&&t.some((function(t){
            return t.some((function(t){
                return t!==r.charId&&e.some((function(r){
                    return r.charId===t
                }))
            }))
        })))
    }
    static isRelatedHeroCharForBoard(r,e) {
        if(!r.charId||e.includes(r.charId))return!1;
        var t=this.getHeroPairs(r.charId);
        return 0!==t.length&&t.some((function(t){
            return t.some((function(t){
                return t!==r.charId&&e.includes(t)
            }))
        }))
    }
    static isDuplicateHeroCharForBoard(r,e) {
        return!!r.charId&&e.includes(r.charId)
    }
    static isCharFromFormedHero(r,e) {
        if(!r.charId||0===e.length)return!1;
        var t=d[r.charId];
        return!!t&&e.includes(t)
    }
    static isCharFromActiveRealm(r,e) {
        if(0===e.length)return!1;
        var t=this.getHeroRealmForChar(r);
        return!!t&&e.includes(t)
    }
    static getActiveRealmHeroWeight(r,e,t) {
        var n,i,a,o=this.getHeroRealmForChar(r);
        if(!o)return 1;
        var s=Math.max(0,Math.floor(null!=(n=null==(i=e.activeRealmHeroCounts)?void 0:i[o])?n:null!=(a=e.activeRealms)&&a.includes(o)?1:0));
        return s>=3?this.lerp(1.15,2.15,t):s>=2?this.lerp(1.08,1.55,t):s>=1?this.lerp(1.02,1.2,t):1
    }
    static getHeroRealmForChar(r) {
        var e;
        if(!r.charId)return null;
        var t=d[r.charId];
        return t&&null!=(e=c[t])?e:null
    }
    static filterHeroCharCandidatesByAllowedRealms(r,e) {
        var t=this,n=e.allowedHeroRealms;
        if(!n||0===n.length)return r;
        var i=new Set(n);
        return r.filter((function(r){
            var e=t.getHeroRealmForChar(r);
            return!!e&&i.has(e)
        }))
    }
    static hasHeroPairProgress(r,t) {
        var n=this,i=r.filter((function(r){
            return"hero_char"===r.unitClass
        }));
        if(0===i.length)return!1;
        for(var a,o,s=i.map((function(r){
            return r.charId
        })).filter((function(r){
            return"string"==typeof r&&r.length>0
        })),u=function(){
            var r,e=o.value; return n.getHeroPairs(e.charId).some((function(r){
                return r.some((function(r){
                    return r!==e.charId&&s.includes(r)
                }))
            }))||n.isRelatedHeroCharForBoard(e,null!=(r=t.boardHeroCharIds)?r:[])?{
                v:!0
            }:void 0
        },h=e(i);
        !(o=h()).done;
        )if(a=u())return a.v;
        return!1
    }
    static getHeroPairs(r) {
        return r?h.filter((function(e){
            return e.includes(r)
        })):[]
    }
    static pickWeightedUnits(r,e,t) {
        var i,a=e.reduce((function(r,e){
            return r+Math.max(0,e)
        }),0);
        if(a<=0)return this.drawFromUnits(r,t);
        for(var o=t()*a,s=0; s<r.length;
        s+=1){
            var u;
            if((o-=Math.max(0,null!=(u=e[s])?u:0))<=0)return r[s]
        }return null!=(i=r[r.length-1])?i:n[0]
    }
    static lerp(r,e,t) {
        return r+(e-r)*Math.max(0,Math.min(1,t))
    }
    static drawFromUnits(r,e) {
        var t,i=r.length>0?r:n;
        return null!=(t=i[Math.floor(e()*i.length)])?t:n[0]
    }
    static pickWeighted(r,t) {
        var n,i,a,o,s=r.reduce((function(r,e){
            return r+Math.max(0,e.weight)
        }),0);
        if(s<=0)return null!=(a=null==(o=r[0])?void 0:o.category)?a:"soldier";
        for(var u,h=t()*s,l=e(r); !(u=l()).done;
        ){
            var d=u.value;
            if((h-=Math.max(0,d.weight))<=0)return d.category
        }return null!=(n=null==(i=r[r.length-1])?void 0:i.category)?n:"soldier"
    }
    static getCategoryProbability(r,e) {
        var t,n=r.reduce((function(r,e){
            return r+Math.max(0,e.weight)
        }),0);
        return n<=0?(null==(t=r[0])?void 0:t.category)===e?1:0:r.filter((function(r){
            return r.category===e
        })).reduce((function(r,e){
            return r+Math.max(0,e.weight)
        }),0)/n
    }
    static getStaticRealmDrawProbabilitiesFromPools(r,t) {
        for(var i,a=this.createEmptyRealmProbabilities(),o=null!=t&&t.length?new Set(t):null,s=r.categoryWeights.reduce((function(r,e){
            return r+Math.max(0,e.weight)
        }),0),u=e(r.categoryWeights); !(i=u()).done;
        ){
            var h,l,d=i.value,c=s>0?Math.max(0,d.weight)/s:(null==(h=r.categoryWeights[0])?void 0:h.category)===d.category?1:0;
            if(!(c<=0)){
                var g=null!=(l=r.pools[d.category])?l:[],BattleHandDrawSystem=this.expandEntries(g),m=BattleHandDrawSystem.length>0?BattleHandDrawSystem:n;
                if(0!==m.length)for(var v,_=c/m.length,y=e(m); !(v=y()).done;
                ){
                    var H=v.value;
                    if("hero_char"===H.unitClass){
                        var C=this.getHeroRealmForChar(H);
                        if(C){
                            if(o&&!o.has(C))continue;
                            a[C]+=_
                        }
                    }
                }
            }
        }return a
    }
    static createEmptyRealmProbabilities() {
        return{
            di:0,tian:0,youming:0
        }
    }
}

const r = BattleHandDrawSystem;

BattleHandDrawSystem.consecutiveHandsWithoutTool=0,BattleHandDrawSystem.consecutiveHandsWithoutHeroChar=0,BattleHandDrawSystem.consecutiveHandsWithoutHeroPairProgress=0,BattleHandDrawSystem.recentHeroCharIds=[]

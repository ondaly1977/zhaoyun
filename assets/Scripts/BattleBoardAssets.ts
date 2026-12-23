// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardAssets.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose, createClass } from './babelHelpers';
import { cclegacy, SpriteFrame, Rect, Size } from 'cc';
import { BattleAssetPaths } from './BattleAssetPaths';
import { BattleAttackEffectAssets } from './BattleAttackEffectAssets';
import { BattleBoardTileAssets } from './BattleBoardTileAssets';
import { getUnitLevel5SpritePath, getUnitLevel5SpriteKey } from './BattleUnitLevelVisuals';
import { BattleHeroDefaultWeaponAssets } from './BattleHeroDefaultWeaponAssets';
import { ResourceLoadCache } from './ResourceLoadCache';
import { HUAGUOSHAN_MONSTER_LABEL_PREFIX } from './BattleModeConstants';
import { getHuaguoshanPlayerUnitSpritePath } from './HuaguoshanPlayerUnitScaling';
import { AvatarService } from './AvatarService';

const t = extendsHelper;
const r = createForOfIteratorHelperLoose;
const a = createClass;
const s = cclegacy;
const i = SpriteFrame;
const n = Rect;
const o = Size;
const u = BattleAssetPaths;
const l = BattleAttackEffectAssets;
const p = BattleBoardTileAssets;
const h = getUnitLevel5SpritePath;
const m = getUnitLevel5SpriteKey;
const d = BattleHeroDefaultWeaponAssets;
const f = ResourceLoadCache;
const c = HUAGUOSHAN_MONSTER_LABEL_PREFIX;
const g = getHuaguoshanPlayerUnitSpritePath;

var S;
var F = "textures/ui/common/hp_black01/spriteFrame";
var b = "textures/ui/common/hp_red01/spriteFrame";
var k = "textures/ui/common/hp_red02/spriteFrame";
var _ = "textures/ui/common/hp_white01/spriteFrame";
var y = {enemy_00:"textures/battle/units/enemy_00/spriteFrame",enemy_04:"textures/battle/units/enemy_04/spriteFrame","怪":"textures/battle/units/enemy_01/spriteFrame","精":"textures/battle/units/enemy_02/spriteFrame","妖":"textures/battle/units/enemy_03/spriteFrame","鬼":"textures/battle/units/enemy_04/spriteFrame","魈":"textures/battle/units/enemy_00/spriteFrame"};
var L = ((S={})[c+"虫"]="textures/battle/units_hgs/xg_03/spriteFrame",S[c+"蚁"]="textures/battle/units_hgs/xg_12/spriteFrame",S[c+"蛛"]="textures/battle/units_hgs/xg_06/spriteFrame",S[c+"蝎"]="textures/battle/units_hgs/xg_19/spriteFrame",S[c+"猪"]="textures/battle/units_hgs/xg_07/spriteFrame",S[c+"狼"]="textures/battle/units_hgs/xg_21/spriteFrame",S[c+"虎"]="textures/battle/units_hgs/xg_23/spriteFrame",S[c+"熊"]="textures/battle/units_hgs/xg_09/spriteFrame",S[c+"贼"]="textures/battle/units_hgs/xg_08/spriteFrame",S[c+"猎"]="textures/battle/units_hgs/xg_20/spriteFrame",S[c+"兵"]="textures/battle/units_hgs/xg_04/spriteFrame",S[c+"将"]="textures/battle/units_hgs/xg_22/spriteFrame",S[c+"尸"]="textures/battle/units_hgs/xg_14/spriteFrame",S[c+"鬼"]="textures/battle/units_hgs/xg_01/spriteFrame",S[c+"魅"]="textures/battle/units_hgs/xg_18/spriteFrame",S[c+"魍"]="textures/battle/units_hgs/xg_05/spriteFrame",S[c+"魂"]="textures/battle/units_hgs/xg_25/spriteFrame",S[c+"魄"]="textures/battle/units_hgs/xg_26/spriteFrame",S[c+"魔"]="textures/battle/units_hgs/xg_27/spriteFrame",S[c+"魇"]="textures/battle/units_hgs/xg_28/spriteFrame",S[c+"狐"]="textures/battle/units_hgs/xg_24/spriteFrame",S[c+"蛇"]="textures/battle/units_hgs/xg_17/spriteFrame",S[c+"狮"]="textures/battle/units_hgs/xg_13/spriteFrame",S[c+"象"]="textures/battle/units_hgs/xg_11/spriteFrame",S[c+"星"]="textures/battle/units_hgs/xg_10/spriteFrame",S[c+"斗"]="textures/battle/units_hgs/xg_02/spriteFrame",S[c+"神"]="textures/battle/units_hgs/xg_16/spriteFrame",S[c+"圣"]="textures/battle/units_hgs/xg_15/spriteFrame",S);
var x = t({},y,L);
var B = Object.keys(L);
var C = ["001","002","003"];
var A = "textures/battle/board/enemy_exit/spriteFrame";
var w = "textures/ui/common/ts_run/spriteFrame";
var E = "textures/battle/units_hgs/houzi_run/spriteFrame";
var v = "textures/battle/units_hgs/qiaogu/spriteFrame";
var H = [];
var D = "textures/battle/effects/effect_smoke/spriteFrame";
var T = "textures/battle/effects/smoke/spriteFrame";
var W = "textures/battle/effects/boss_skill/spriteFrame";
var P = "textures/battle/effects/effect_blood_black/spriteFrame";
var j = "textures/battle/effects/effect_shenfeng/spriteFrame";
var z = "textures/battle/effects/effect_lightning/spriteFrame";
var R = "textures/battle/effects/fire/spriteFrame";
var U = "textures/battle/effects/effect_zhf/spriteFrame";
var M = "textures/battle/effects/hecheng/spriteFrame";
var q = u.effects.handMergeArrow;
var G = {boss_hgs_001:"textures/battle/units_hgs/boss/xiezijing",boss_hgs_002:"textures/battle/units_hgs/boss/qiongqi",boss_hgs_004:"textures/battle/units_hgs/boss/yecha",boss_hgs_005:"textures/battle/units_hgs/boss/yanluo",boss_hgs_006:"textures/battle/units_hgs/boss/niumowang",boss_hgs_007:"textures/battle/units_hgs/boss/erlangshen"};
var O = {blade:{path:"textures/battle/units/units_knife/spriteFrame"},blade_lv6:{path:"textures/battle/units/units_knife_6/spriteFrame"},spear:{path:"textures/battle/units/units_spear/spriteFrame"},spear_lv6:{path:"textures/battle/units/units_spear_6/spriteFrame"},bow:{path:"textures/battle/units/units_bow/spriteFrame"},bow_lv6:{path:"textures/battle/units/units_bow_6/spriteFrame"},hammer:{path:"textures/battle/units/units_hammer/spriteFrame"},hammer_lv6:{path:"textures/battle/units/units_hammer_6/spriteFrame"},wu:{path:"textures/battle/units/tian_wukong_wu/spriteFrame"},kong:{path:"textures/battle/units/tian_wukong_kong/spriteFrame"},di_bajie_ba:{path:"textures/battle/units/di_bajie_ba/spriteFrame"},di_bajie_jie:{path:"textures/battle/units/di_bajie_jie/spriteFrame"},di_lijing_jing:{path:"textures/battle/units/di_lijing_jing/spriteFrame"},di_lijing_li:{path:"textures/battle/units/di_lijing_li/spriteFrame"},di_shaseng_seng:{path:"textures/battle/units/di_shaseng_seng/spriteFrame"},di_shaseng_sha:{path:"textures/battle/units/di_shaseng_sha/spriteFrame"},di_weizheng_wei:{path:"textures/battle/units/di_weizheng_wei/spriteFrame"},di_weizheng_zheng:{path:"textures/battle/units/di_weizheng_zheng/spriteFrame"},tian_change_chang:{path:"textures/battle/units/tian_change_chang/spriteFrame"},tian_change_e:{path:"textures/battle/units/tian_change_e/spriteFrame"},tian_nezha_ne:{path:"textures/battle/units/tian_nezha_ne/spriteFrame"},tian_nezha_zha:{path:"textures/battle/units/tian_nezha_zha/spriteFrame"},tian_yangjian_jian:{path:"textures/battle/units/tian_yangjian_jian/spriteFrame"},tian_yangjian_yang:{path:"textures/battle/units/tian_yangjian_yang/spriteFrame"},youming_mamian_ma:{path:"textures/battle/units/youming_mamian_ma/spriteFrame"},youming_mamian_mian:{path:"textures/battle/units/youming_mamian_mian/spriteFrame"},youming_mengpo_meng:{path:"textures/battle/units/youming_mengpo_meng/spriteFrame"},youming_mengpo_po:{path:"textures/battle/units/youming_mengpo_po/spriteFrame"},youming_niutou_niu:{path:"textures/battle/units/youming_niutou_niu/spriteFrame"},youming_niutou_tou:{path:"textures/battle/units/youming_niutou_tou/spriteFrame"},youming_yanwang_wang:{path:"textures/battle/units/youming_yanwang_wang/spriteFrame"},youming_yanwang_yan:{path:"textures/battle/units/youming_yanwang_yan/spriteFrame"},hgs_tangseng_1:{path:"textures/battle/units_hgs/tangseng01/spriteFrame"},hgs_tangseng_2:{path:"textures/battle/units_hgs/tangseng02/spriteFrame"}};
var N = {hgs_tangseng_1:{columns:2,rows:1},hgs_tangseng_2:{columns:2,rows:1}};
var K = ["blade","spear","bow","hammer"];

export class BattleBoardAssets {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.heartSpriteFrame=null,this.enemyHpBlackSpriteFrame=null,this.enemyHpRedSpriteFrame=null,this.enemyHpShieldSpriteFrame=null,this.enemyHpWhiteSpriteFrame=null,this.enemyHpBarPrefab=null,this.enemySpriteFrames=new Map,this.enemyAnimationFrames=new Map,this.bossCharSpriteFrames=new Map,this.huaguoshanBossSkeletonData=new Map,this.enemyExitSpriteFrame=null,this.coreSpriteFrame=null,this.enemySpawnArrowSpriteFrame=null,this.groundDecorationSpriteFrames=[],this.tangsengSpriteFrame=null,this.tangsengAlertSpriteFrame=null,this.tangsengAttackSpriteFrame=null,this.tangsengRunSpriteFrame=null,this.tangsengRunFrames=[],this.dangerousTextSpriteFrame=null,this.enemySpawnBubbleTextSpriteFrame=null,this.tangsengWarningBubbleTextSpriteFrame=null,this.unitShadowSpriteFrame=null,this.bowArrowSpriteFrame=null,this.sleepZSpriteFrame=null,this.enemyDeathSmokeSpriteFrame=null,this.enemyDeathSmokeFrames=[],this.bossCellCoverSmokeSpriteFrame=null,this.bossCellCoverSmokeFrames=[],this.bossSkillEffectSpriteFrame=null,this.bossSkillEffectFrames=[],this.huaguoshanEnemyDeathBlackSpriteFrame=null,this.enemyHitBloodSpriteFrame=null,this.enemyHitBloodFrames=[],this.impactHitFrames=[],this.hammerHitSpriteFrame=null,this.bowHitSpriteFrame=null,this.qiangHitSpriteFrame=null,this.heroHammerShockwaveSpriteFrame=null,this.criticalHitSpriteFrame=null,this.leafDebrisSpriteFrame=null,this.knifeHitSpriteFrame=null,this.dizzyEffectSpriteFrame=null,this.kunxianEffectSpriteFrame=null,this.shenfengEffectFrames=[],this.thunderStrikeEffectFrames=[],this.burningEffectFrames=[],this.zhaohunBannerEffectFrames=[],this.levelUpArrowSpriteFrame=null,this.heroComposeEffectSpriteFrame=null,this.heroComposeEffectFrames=[],this.levelUpComposeEffectFrames=[],this.heroComposeTextSpriteFrame=null,this.bossStatusDebuffBubbleSpriteFrame=null,this.bossStatusBuffBubbleSpriteFrame=null,this.callOutBossAngerBubbleSpriteFrame=null,this.pantaoSpriteFrame=null,this.huaguoshanDrumSpriteFrame=null,this.huaguoshanDrumFrames=[],this.playerUnitSpriteFrames=new Map,this.playerUnitAnimationFrames=new Map,this.heartSpriteLoading=!1,this.enemyHpSpritesLoading=!1,this.enemySpritesLoading=new Set,this.enemySpriteLoadFailures=new Set,this.bossCharSpritesLoading=new Set,this.huaguoshanBossSkeletonDataLoading=new Set,this.enemyExitSpriteLoading=!1,this.enemyExitSpritePath=A,this.coreSpriteLoading=!1,this.coreSpritePath="",this.enemySpawnArrowSpriteLoading=!1,this.groundDecorationSpritesLoading=!1,this.tangsengSpriteLoading=!1,this.tangsengAlertSpriteLoading=!1,this.tangsengAttackSpriteLoading=!1,this.tangsengRunSpriteLoading=!1,this.tangsengRunSpritePath=w,this.tangsengRunSpriteVersion=0,this.tangsengSkinFrames=[],this.tangsengSkinFramesLoading=!1,this.dangerousTextSpriteLoading=!1,this.enemySpawnBubbleTextSpriteLoading=!1,this.tangsengWarningBubbleTextSpriteLoading=!1,this.unitShadowSpriteLoading=!1,this.bowArrowSpriteLoading=!1,this.sleepZSpriteLoading=!1,this.enemyDeathSmokeLoading=!1,this.bossCellCoverSmokeLoading=!1,this.bossSkillEffectLoading=!1,this.huaguoshanEnemyDeathBlackLoading=!1,this.enemyHitBloodLoading=!1,this.impactHitLoading=!1,this.hammerHitLoading=!1,this.bowHitLoading=!1,this.qiangHitLoading=!1,this.heroHammerShockwaveLoading=!1,this.criticalHitSpriteLoading=!1,this.leafDebrisLoading=!1,this.knifeHitLoading=!1,this.dizzyEffectLoading=!1,this.kunxianEffectLoading=!1,this.shenfengEffectLoading=!1,this.thunderStrikeEffectLoading=!1,this.burningEffectLoading=!1,this.zhaohunBannerEffectLoading=!1,this.levelUpArrowLoading=!1,this.heroComposeEffectLoading=!1,this.levelUpComposeEffectLoading=!1,this.heroComposeTextLoading=!1,this.bossStatusDebuffBubbleLoading=!1,this.bossStatusBuffBubbleLoading=!1,this.callOutBossAngerBubbleLoading=!1,this.pantaoSpriteLoading=!1,this.huaguoshanDrumLoading=!1,this.playerUnitSpritesLoading=new Set,this.boardTileAssets=new p,this.attackEffectAssets=new l,this.heroDefaultWeaponAssets=new d,this.spriteLoadedCallbacks=new Map,this.disposed=!1
    }
    chooseRandomBoardTileVariant() {
        this.boardTileAssets.chooseRandomBoardTileVariant()
    }
    useHuaguoshanBoardTile() {
        this.boardTileAssets.useHuaguoshanBoardTile()
    }
    useDefaultTangSengRunSprite() {
        this.setTangSengRunSpritePath(AvatarService.getSelectedSkinRunSheetPath() || w)
    }
    useHuaguoshanRunSprite() {
        this.setTangSengRunSpritePath(E)
    }
    dispose() {
        this.disposed=!0,this.boardTileAssets.dispose(),this.attackEffectAssets.dispose(),this.heroDefaultWeaponAssets.dispose(),this.spriteLoadedCallbacks.clear(),this.enemySpritesLoading.clear(),this.enemySpriteLoadFailures.clear(),this.playerUnitSpritesLoading.clear(),this.huaguoshanBossSkeletonDataLoading.clear()
    }
    getEnemySpriteFrame(e) {
        var t,r,a;
        return void 0===e&&(e="怪"),e.startsWith(c)?null!=(a=this.enemySpriteFrames.get(e))?a:null:null!=(t=null!=(r=this.enemySpriteFrames.get(e))?r:this.enemySpriteFrames.get("怪"))?t:null
    }
    getEnemyAnimationFrames(e) {
        var t;
        return void 0===e&&(e="怪"),null!=(t=this.enemyAnimationFrames.get(e))?t:[]
    }
    getBossPreviewCharSpriteFrames(e) {
        var t,r=this.normalizeBossCharAssetIds(e);
        return null!=(t=this.bossCharSpriteFrames.get(this.getBossCharCacheKey(r)))?t:[]
    }
    getHuaguoshanBossSpinePath(e) {
        var t,r=null==e?void 0:e.trim();
        return r&&null!=(t=G[r])?t:null
    }
    getHuaguoshanBossSkeletonData(e) {
        var t,r=this.getHuaguoshanBossSpinePath(e);
        return r&&null!=(t=this.huaguoshanBossSkeletonData.get(r))?t:null
    }
    ensureHuaguoshanBossSkeletonData(e,t) {
        var r=this;
        if(!this.disposed){
            var a=this.getHuaguoshanBossSpinePath(t);
            if(a){
                var s="huaguoshanBossSpine:"+a;
                this.huaguoshanBossSkeletonData.has(a)?e():(this.addSpriteLoadedCallback(s,e),this.huaguoshanBossSkeletonDataLoading.has(a)||(this.huaguoshanBossSkeletonDataLoading.add(a),f.loadSpineSkeletonData(a,(function(e,t){
                    if(!r.disposed){
                        if(r.huaguoshanBossSkeletonDataLoading.delete(a),e||!t)return console.warn("[BattleBoardAssets] Failed to load Huaguoshan boss Spine: "+a,e),void r.spriteLoadedCallbacks.delete(s);
                        r.huaguoshanBossSkeletonData.set(a,t),r.flushSpriteLoadedCallbacks(s)
                    }
                }))))
            }
        }
    }
    preloadHuaguoshanBossSkeletonData(e) {
        for(var t=0,r=Object.keys(G); t<r.length;
        t++){
            var a=r[t];
            this.ensureHuaguoshanBossSkeletonData(e,a)
        }
    }
    ensureBossPreviewCharSpriteFrames(e,t) {
        var r,a,s=this;
        if(!this.disposed){
            var i=this.normalizeBossCharAssetIds(t),n=this.getBossCharCacheKey(i);
            if((null!=(r=null==(a=this.bossCharSpriteFrames.get(n))?void 0:a.length)?r:0)!==i.length){
                var o="bossCharSpriteFrames:"+n;
                if(this.addSpriteLoadedCallback(o,e),!this.bossCharSpritesLoading.has(n)){
                    this.bossCharSpritesLoading.add(n);
                    var u=[],l=i.length;
                    i.forEach((function(e,t){
                        s.loadBossCharSpriteFrame(e,(function(e){
                            e&&(u[t]=e),(l-=1)>0||(s.bossCharSpritesLoading.delete(n),s.bossCharSpriteFrames.set(n,u.filter(Boolean)),s.flushSpriteLoadedCallbacks(o))
                        }))
                    }))
                }
            }else e()
        }
    }
    loadBossCharSpriteFrame(e,t) {
        var r=this.normalizeBossCharAssetId(e),a=[r],s=String(Number(r));
        "NaN"!==s&&s!==r&&a.push(s),this.loadBossCharSpriteFrameCandidate(a,0,t)
    }
    loadBossCharSpriteFrameCandidate(e,t,r) {
        var a=this,s=e[t];
        if(s){
            var i="textures/battle/units/"+s+"/spriteFrame";
            f.loadSpriteFrame(i,(function(s,i){
                a.disposed||(s||!i?t<e.length-1?a.loadBossCharSpriteFrameCandidate(e,t+1,r):(console.warn("[BattleBoardAssets] Failed to load boss char sprite: "+e.join(" or "),s),r(null)):r(i))
            }))
        }else r(null)
    }
    normalizeBossCharAssetIds(e) {
        var t=this;
        return(e&&e.length>0?e:[].concat(C)).map((function(e){
            return t.normalizeBossCharAssetId(e)
        }))
    }
    normalizeBossCharAssetId(e) {
        var t=(""+e).trim(),r=Number(t);
        return Number.isFinite(r)?String(Math.floor(r)).padStart(3,"0"):t
    }
    getBossCharCacheKey(e) {
        return e.join("|")
    }
    ensureEnemySpriteFrame(e,t) {
        var r,a=this;
        if(void 0===t&&(t="怪"),!this.disposed){
            var s=null!=(r=x[t])?r:x["怪"],i="enemySprite:"+t;
            this.enemySpriteFrames.has(t)?e():this.enemySpriteLoadFailures.has(t)||(this.addSpriteLoadedCallback(i,e),this.enemySpritesLoading.has(t)||(this.enemySpritesLoading.add(t),f.loadSpriteFrame(s,(function(e,r){
                if(!a.disposed){
                    if(a.enemySpritesLoading.delete(t),e||!r)return console.warn("[BattleBoardAssets] Failed to load enemy sprite: "+s,e),void(t.startsWith(c)?(a.enemySpriteLoadFailures.add(t),a.flushSpriteLoadedCallbacks(i)):a.spriteLoadedCallbacks.delete(i));
                    a.enemySpriteFrames.set(t,r),a.flushSpriteLoadedCallbacks(i)
                }
            }))))
        }
    }
    ensureEnemySpriteFrames(e) {
        for(var t=this,r=function(){
            var r=s[a]; t.ensureEnemySpriteFrame((function(){
                return e(r)
            }),r)
        },a=0,s=Object.keys(y);
        a<s.length;
        a++)r()
    }
    ensureHuaguoshanEnemySpriteFrames(e) {
        var t=this,r=B,a=Math.min(3,r.length),s=0,i=0;
        !function n(){
            for(var o=function(){
                var a=r[s++]; if(t.enemySpriteLoadFailures.has(a))return 1;
                i+=1,t.ensureEnemySpriteFrame((function(){
                    i=Math.max(0,i-1),t.enemySpriteFrames.has(a)&&e(a),n()
                }),a)
            };
            !t.disposed&&i<a&&s<r.length;
            )o()
        }()
    }
    ensureEnemyExitSpriteFrame(e) {
        this.ensureSpriteFrame("enemy exit sprite",this.enemyExitSpritePath,"enemyExitSpriteFrame","enemyExitSpriteLoading",e)
    }
    setEnemyExitSpritePath(e) {
        var t=(null==e?void 0:e.trim())||A;
        t!==this.enemyExitSpritePath&&(this.enemyExitSpritePath=t,this.enemyExitSpriteFrame=null,this.enemyExitSpriteLoading=!1)
    }
    ensureCoreSpriteFrame(e) {
        this.coreSpritePath&&this.ensureSpriteFrame("core sprite",this.coreSpritePath,"coreSpriteFrame","coreSpriteLoading",e)
    }
    setCoreSpritePath(e) {
        var t=(null==e?void 0:e.trim())||"";
        t!==this.coreSpritePath&&(this.coreSpritePath=t,this.coreSpriteFrame=null,this.coreSpriteLoading=!1)
    }
    ensureEnemySpawnArrowSpriteFrame(e) {
        this.ensureSpriteFrame("enemy spawn arrow sprite","textures/battle/board/enemy_arrow/spriteFrame","enemySpawnArrowSpriteFrame","enemySpawnArrowSpriteLoading",e)
    }
    ensureGroundDecorationSpriteFrames(e) {
        var t=this;
        if(!this.disposed){
            if(0===H.length)return this.groundDecorationSpriteFrames.length=0,void(this.groundDecorationSpritesLoading?(this.groundDecorationSpritesLoading=!1,this.flushSpriteLoadedCallbacks("groundDecorationSpriteFrames")):e());
            if(this.groundDecorationSpriteFrames.length!==H.length)if(this.groundDecorationSpritesLoading)this.addSpriteLoadedCallback("groundDecorationSpriteFrames",e);
            else{
                this.addSpriteLoadedCallback("groundDecorationSpriteFrames",e),this.groundDecorationSpritesLoading=!0;
                var r=H.length;
                this.groundDecorationSpriteFrames.length=0,H.forEach((function(e,a){
                    f.loadSpriteFrame(e,(function(s,i){
                        if(!(t.disposed||(s||!i?console.warn("[BattleBoardAssets] Failed to load ground decoration sprite: "+e,s):t.groundDecorationSpriteFrames[a]=i,(r-=1)>0))){
                            t.groundDecorationSpritesLoading=!1;
                            for(var n=t.groundDecorationSpriteFrames.length-1; n>=0;
                            n-=1)t.groundDecorationSpriteFrames[n]||t.groundDecorationSpriteFrames.splice(n,1);
                            t.flushSpriteLoadedCallbacks("groundDecorationSpriteFrames")
                        }
                    }))
                }))
            }else e()
        }
    }
    ensureAddTileSpriteFrame(e) {
        this.boardTileAssets.ensureAddTileSpriteFrame(e)
    }
    ensureCellChangeTileSpriteFrame(e) {
        this.boardTileAssets.ensureCellChangeTileSpriteFrame(e)
    }
    ensureBowArrowSpriteFrame(e) {
        this.ensureSpriteFrame("bow arrow sprite",u.units.bowArrow,"bowArrowSpriteFrame","bowArrowSpriteLoading",e)
    }
    ensureSleepZSpriteFrame(e) {
        this.ensureSpriteFrame("sleep z sprite",u.ui.sleepZ,"sleepZSpriteFrame","sleepZSpriteLoading",e)
    }
    ensureUnitShadowSpriteFrame(e) {
        this.ensureSpriteFrame("unit shadow sprite","textures/battle/board/tile_shadow/spriteFrame","unitShadowSpriteFrame","unitShadowSpriteLoading",e)
    }
    ensureTangSengSkinFrames(e) {
        var t=this;
        if(this.disposed)return;
        if(this.tangsengSkinFrames&&this.tangsengSkinFrames.length>0){
            e();return
        }this.addSpriteLoadedCallback("tangsengSkinFrames",e);
        if(this.tangsengSkinFramesLoading)return;
        this.tangsengSkinFramesLoading=!0;
        var p=AvatarService.getSelectedSkinRunSheetPath();
        f.loadSpriteFrame(p,(function(r,i){
            if(!t.disposed){
                t.tangsengSkinFramesLoading=!1;
                if(r||!i)return console.warn("[BattleBoardAssets] Failed to load Tang Seng skin sheet: "+p,r),void t.spriteLoadedCallbacks.delete("tangsengSkinFrames");
                t.tangsengSkinFrames=t.createFullGridSequenceFrames(i,6,1),t.flushSpriteLoadedCallbacks("tangsengSkinFrames")
            }
        }))
    }
    ensureTangSengSpriteFrame(e) {
        var t=this;
        this.ensureTangSengSkinFrames((function(){
            t.tangsengSpriteFrame=t.tangsengSkinFrames[2]||t.tangsengSkinFrames[0],e()
        }))
    }
    ensureTangSengAlertSpriteFrame(e) {
        var t=this;
        this.ensureTangSengSkinFrames((function(){
            t.tangsengAlertSpriteFrame=t.tangsengSkinFrames[0],e()
        }))
    }
    ensureTangSengAttackSpriteFrame(e) {
        var t=this;
        this.ensureTangSengSkinFrames((function(){
            t.tangsengAttackSpriteFrame=t.tangsengSkinFrames[5]||t.tangsengSkinFrames[0],e()
        }))
    }
    ensureTangSengRunSpriteFrame(e) {
        var t=this;
        if(!this.disposed)if(this.tangsengRunSpriteFrame)e();
        else{
            var r="tangsengRunSpriteFrame";
            if(this.addSpriteLoadedCallback(r,e),!this.tangsengRunSpriteLoading){
                this.tangsengRunSpriteLoading=!0;
                var a=this.tangsengRunSpritePath,s=this.tangsengRunSpriteVersion;
                f.loadSpriteFrame(a,(function(e,i){
                    if(!t.disposed&&s===t.tangsengRunSpriteVersion){
                        if(t.tangsengRunSpriteLoading=!1,e||!i)return console.warn("[BattleBoardAssets] Failed to load Tang Seng run sprite: "+a,e),void t.spriteLoadedCallbacks.delete(r);
                        t.tangsengRunSpriteFrame=i,t.tangsengRunFrames=a===E?t.createFullGridSequenceFrames(i,3,1):a===AvatarService.getSelectedSkinRunSheetPath()?t.createFullGridSequenceFrames(i,6,1):[i],t.flushSpriteLoadedCallbacks(r)
                    }
                }))
            }
        }
    }
    ensureDangerousTextSpriteFrame(e) {
        this.ensureSpriteFrame("dangerous text sprite","textures/ui/common/text_dangerous/spriteFrame","dangerousTextSpriteFrame","dangerousTextSpriteLoading",e)
    }
    ensureEnemySpawnBubbleTextSpriteFrame(e) {
        this.ensureSpriteFrame("enemy spawn bubble text sprite","textures/battle/effects/text_zhd/spriteFrame","enemySpawnBubbleTextSpriteFrame","enemySpawnBubbleTextSpriteLoading",e)
    }
    ensureTangSengWarningBubbleTextSpriteFrame(e) {
        this.ensureSpriteFrame("Tang Seng warning bubble text sprite","textures/battle/effects/text_wk/spriteFrame","tangsengWarningBubbleTextSpriteFrame","tangsengWarningBubbleTextSpriteLoading",e)
    }
    getBossStatusBubbleSpriteFrame(e) {
        return"buff"===e?this.bossStatusBuffBubbleSpriteFrame:this.bossStatusDebuffBubbleSpriteFrame
    }
    ensureBossStatusBubbleSpriteFrame(e,t) {
        "buff"!==e?this.ensureSpriteFrame("boss debuff bubble sprite","textures/ui/common/paopao_battle/spriteFrame","bossStatusDebuffBubbleSpriteFrame","bossStatusDebuffBubbleLoading",t):this.ensureSpriteFrame("boss buff bubble sprite","textures/ui/common/paopao_battle2/spriteFrame","bossStatusBuffBubbleSpriteFrame","bossStatusBuffBubbleLoading",t)
    }
    ensureCallOutBossAngerBubbleSpriteFrame(e) {
        this.ensureSpriteFrame("call-out boss anger bubble sprite","textures/ui/popups/jz_paopao/spriteFrame","callOutBossAngerBubbleSpriteFrame","callOutBossAngerBubbleLoading",e)
    }
    ensurePantaoSpriteFrame(e) {
        this.ensureSpriteFrame("pantao sprite","textures/ui/common/pantao/spriteFrame","pantaoSpriteFrame","pantaoSpriteLoading",e)
    }
    ensureHuaguoshanDrumFrames(e) {
        var t=this;
        if(!this.disposed)if(this.huaguoshanDrumFrames.length>0)e();
        else{
            var r="huaguoshanDrumFrames";
            this.addSpriteLoadedCallback(r,e),this.huaguoshanDrumLoading||(this.huaguoshanDrumLoading=!0,f.loadSpriteFrame(v,(function(e,a){
                if(!t.disposed){
                    if(t.huaguoshanDrumLoading=!1,e||!a)return console.warn("[BattleBoardAssets] Failed to load Huaguoshan drum: "+v,e),void t.spriteLoadedCallbacks.delete(r);
                    t.huaguoshanDrumSpriteFrame=a,t.huaguoshanDrumFrames=t.createFullGridSequenceFrames(a,2,1),t.flushSpriteLoadedCallbacks(r)
                }
            })))
        }
    }
    ensureHeartSpriteFrame(e) {
        this.ensureSpriteFrame("heart sprite","textures/ui/common/hp_heart/spriteFrame","heartSpriteFrame","heartSpriteLoading",e)
    }
    ensureEnemyDeathSmokeFrames() {
        var e=this;
        this.disposed||this.enemyDeathSmokeFrames.length>0||this.enemyDeathSmokeLoading||(this.enemyDeathSmokeLoading=!0,f.loadSpriteFrame(D,(function(t,r){
            e.disposed||(e.enemyDeathSmokeLoading=!1,!t&&r?(e.enemyDeathSmokeSpriteFrame=r,e.enemyDeathSmokeFrames=e.createFullGridSequenceFrames(r,4,4)):console.warn("[BattleBoardAssets] Failed to load enemy death smoke sprite: "+D,t))
        })))
    }
    ensureBossCellCoverSmokeFrames() {
        var e=this;
        this.disposed||this.bossCellCoverSmokeFrames.length>0||this.bossCellCoverSmokeLoading||(this.bossCellCoverSmokeLoading=!0,f.loadSpriteFrame(T,(function(t,r){
            e.disposed||(e.bossCellCoverSmokeLoading=!1,!t&&r?(e.bossCellCoverSmokeSpriteFrame=r,e.bossCellCoverSmokeFrames=e.createFullGridSequenceFrames(r,2,2)):console.warn("[BattleBoardAssets] Failed to load boss cell cover smoke sprite: "+T,t))
        })))
    }
    ensureBossSkillEffectFrames() {
        var e=this;
        this.disposed||this.bossSkillEffectFrames.length>0||this.bossSkillEffectLoading||(this.bossSkillEffectLoading=!0,f.loadSpriteFrame(W,(function(t,r){
            e.disposed||(e.bossSkillEffectLoading=!1,!t&&r?(e.bossSkillEffectSpriteFrame=r,e.bossSkillEffectFrames=e.createFullGridSequenceFrames(r,4,1)):console.warn("[BattleBoardAssets] Failed to load boss skill effect sprite: "+W,t))
        })))
    }
    ensureHuaguoshanEnemyDeathBlackSpriteFrame(e) {
        this.ensureSpriteFrame("Huaguoshan enemy death black sprite","textures/battle/effects/dead_black/spriteFrame","huaguoshanEnemyDeathBlackSpriteFrame","huaguoshanEnemyDeathBlackLoading",e)
    }
    ensureEnemyHitBloodFrames() {
        var e=this;
        this.disposed||this.enemyHitBloodFrames.length>0||this.enemyHitBloodLoading||(this.enemyHitBloodLoading=!0,f.loadSpriteFrame(P,(function(t,r){
            e.disposed||(e.enemyHitBloodLoading=!1,!t&&r?(e.enemyHitBloodSpriteFrame=r,e.enemyHitBloodFrames=e.createFullGridSequenceFrames(r,1,1)):console.warn("[BattleBoardAssets] Failed to load enemy hit blood sprite: "+P,t))
        })))
    }
    ensureImpactHitFrames(e) {
        var t=this;
        this.impactHitFrames.length>0?e():(this.addSpriteLoadedCallback("impactHitFrames",e),this.impactHitLoading||(this.impactHitLoading=!0,f.loadSpriteFrame("textures/battle/effects/hit_01/spriteFrame",(function(e,r){
            if(!t.disposed){
                if(t.impactHitLoading=!1,e||!r)return console.warn("[BattleBoardAssets] Failed to load impact hit frames",e),void t.spriteLoadedCallbacks.delete("impactHitFrames");
                t.impactHitFrames=t.createFullGridSequenceFrames(r,1,1),t.flushSpriteLoadedCallbacks("impactHitFrames")
            }
        }))))
    }
    ensureHammerHitSpriteFrame(e) {
        this.ensureSpriteFrame("hammer hit sprite","textures/battle/effects/hammer_hit/spriteFrame","hammerHitSpriteFrame","hammerHitLoading",e)
    }
    ensureBowHitSpriteFrame(e) {
        this.ensureSpriteFrame("bow hit sprite","textures/battle/effects/hammer_hit_bow/spriteFrame","bowHitSpriteFrame","bowHitLoading",e)
    }
    ensureQiangHitSpriteFrame(e) {
        this.ensureSpriteFrame("qiang hit sprite","textures/battle/effects/qiang_hit/spriteFrame","qiangHitSpriteFrame","qiangHitLoading",e)
    }
    ensureSpearThrustHitFrames(e) {
        this.attackEffectAssets.ensureSpearThrustHitFrames(e)
    }
    ensureWeaponArcSwingFrames(e) {
        this.attackEffectAssets.ensureWeaponArcSwingFrames(e)
    }
    ensureHeroDiWeaponOrbitCircleSpriteFrame(e) {
        this.attackEffectAssets.ensureHeroDiWeaponOrbitCircleSpriteFrame(e)
    }
    ensureYanwangTalismanProjectileFrames(e) {
        this.attackEffectAssets.ensureYanwangTalismanProjectileFrames(e)
    }
    ensureMengpoSoupProjectileFrames(e) {
        this.attackEffectAssets.ensureMengpoSoupProjectileFrames(e)
    }
    ensureMamianGhostFireProjectileFrames(e) {
        this.attackEffectAssets.ensureMamianGhostFireProjectileFrames(e)
    }
    ensureNiutouHellfireProjectileFrames(e) {
        this.attackEffectAssets.ensureNiutouHellfireProjectileFrames(e)
    }
    ensureChangeMoonProjectileFrames(e) {
        this.attackEffectAssets.ensureChangeMoonProjectileFrames(e)
    }
    ensureNiumaKeyboardProjectileFrames(e) {
        this.attackEffectAssets.ensureNiumaKeyboardProjectileFrames(e)
    }
    ensureWangpoWatermelonProjectileFrames(e) {
        this.attackEffectAssets.ensureWangpoWatermelonProjectileFrames(e)
    }
    ensureCriticalHitSpriteFrame(e) {
        this.ensureSpriteFrame("critical hit sprite","textures/battle/effects/bj/spriteFrame","criticalHitSpriteFrame","criticalHitSpriteLoading",e)
    }
    ensureHeroHammerShockwaveSpriteFrame(e) {
        this.ensureSpriteFrame("hero hammer shockwave sprite","textures/battle/effects/cjb/spriteFrame","heroHammerShockwaveSpriteFrame","heroHammerShockwaveLoading",e)
    }
    ensureLeafDebrisSpriteFrame(e) {
        this.ensureSpriteFrame("leaf debris sprite","textures/battle/effects/leaf/spriteFrame","leafDebrisSpriteFrame","leafDebrisLoading",e)
    }
    ensureKnifeHitSpriteFrame(e) {
        this.ensureSpriteFrame("knife hit sprite","textures/battle/effects/knife_hit/spriteFrame","knifeHitSpriteFrame","knifeHitLoading",e)
    }
    ensureDizzyEffectSpriteFrame(e) {
        this.ensureSpriteFrame("dizzy effect sprite","textures/battle/effects/dizzy/spriteFrame","dizzyEffectSpriteFrame","dizzyEffectLoading",e)
    }
    ensureKunxianEffectSpriteFrame(e) {
        this.ensureSpriteFrame("kunxian effect sprite","textures/battle/effects/kxs/spriteFrame","kunxianEffectSpriteFrame","kunxianEffectLoading",e)
    }
    ensureShenfengEffectFrames(e) {
        var t=this;
        this.disposed||(this.shenfengEffectFrames.length>0?e():this.shenfengEffectLoading?this.addSpriteLoadedCallback("shenfengEffectFrames",e):(this.addSpriteLoadedCallback("shenfengEffectFrames",e),this.shenfengEffectLoading=!0,f.loadSpriteFrame(j,(function(e,r){
            if(!t.disposed){
                if(t.shenfengEffectLoading=!1,e||!r)return console.warn("[BattleBoardAssets] Failed to load shenfeng effect sprite: "+j,e),void t.spriteLoadedCallbacks.delete("shenfengEffectFrames");
                t.shenfengEffectFrames=t.createFullGridSequenceFrames(r,5,5),t.flushSpriteLoadedCallbacks("shenfengEffectFrames")
            }
        }))))
    }
    ensureThunderStrikeEffectFrames(e) {
        var t=this;
        this.disposed||(this.thunderStrikeEffectFrames.length>0?e():this.thunderStrikeEffectLoading?this.addSpriteLoadedCallback("thunderStrikeEffectFrames",e):(this.addSpriteLoadedCallback("thunderStrikeEffectFrames",e),this.thunderStrikeEffectLoading=!0,f.loadSpriteFrame(z,(function(e,r){
            if(!t.disposed){
                if(t.thunderStrikeEffectLoading=!1,e||!r)return console.warn("[BattleBoardAssets] Failed to load thunder strike effect sprite: "+z,e),void t.spriteLoadedCallbacks.delete("thunderStrikeEffectFrames");
                t.thunderStrikeEffectFrames=t.createFullGridSequenceFrames(r,4,1),t.flushSpriteLoadedCallbacks("thunderStrikeEffectFrames")
            }
        }))))
    }
    ensureBurningEffectFrames(e) {
        var t=this;
        this.disposed||(this.burningEffectFrames.length>0?e():this.burningEffectLoading?this.addSpriteLoadedCallback("burningEffectFrames",e):(this.addSpriteLoadedCallback("burningEffectFrames",e),this.burningEffectLoading=!0,f.loadSpriteFrame(R,(function(e,r){
            if(!t.disposed){
                if(t.burningEffectLoading=!1,e||!r)return console.warn("[BattleBoardAssets] Failed to load burning effect sprite: "+R,e),void t.spriteLoadedCallbacks.delete("burningEffectFrames");
                t.burningEffectFrames=t.createFullGridSequenceFrames(r,3,3),t.flushSpriteLoadedCallbacks("burningEffectFrames")
            }
        }))))
    }
    ensureZhaohunBannerEffectFrames(e) {
        var t=this;
        this.disposed||(this.zhaohunBannerEffectFrames.length>0?e():this.zhaohunBannerEffectLoading?this.addSpriteLoadedCallback("zhaohunBannerEffectFrames",e):(this.addSpriteLoadedCallback("zhaohunBannerEffectFrames",e),this.zhaohunBannerEffectLoading=!0,f.loadSpriteFrame(U,(function(e,r){
            if(!t.disposed){
                if(t.zhaohunBannerEffectLoading=!1,e||!r)return console.warn("[BattleBoardAssets] Failed to load zhaohun banner effect sprite: "+U,e),void t.spriteLoadedCallbacks.delete("zhaohunBannerEffectFrames");
                t.zhaohunBannerEffectFrames=t.createFullGridSequenceFrames(r,5,2),t.flushSpriteLoadedCallbacks("zhaohunBannerEffectFrames")
            }
        }))))
    }
    ensureLevelUpArrowSpriteFrame(e) {
        this.ensureSpriteFrame("level up arrow sprite",u.effects.levelUpArrow,"levelUpArrowSpriteFrame","levelUpArrowLoading",e)
    }
    ensureOrangeTileSpriteFrame(e) {
        this.boardTileAssets.ensureOrangeTileSpriteFrame(e)
    }
    ensureYellowTileSpriteFrame(e) {
        this.boardTileAssets.ensureYellowTileSpriteFrame(e)
    }
    ensureHeroComposeFrameSpriteFrame(e,t) {
        this.boardTileAssets.ensureHeroComposeFrameSpriteFrame(e,t)
    }
    getHeroComposeFrameSpriteFrame(e) {
        return this.boardTileAssets.getHeroComposeFrameSpriteFrame(e)
    }
    ensureHeroComposeEffectFrames(e) {
        var t=this;
        this.disposed||(this.heroComposeEffectFrames.length>0?e():this.heroComposeEffectLoading?this.addSpriteLoadedCallback("heroComposeEffectFrames",e):(this.addSpriteLoadedCallback("heroComposeEffectFrames",e),this.heroComposeEffectLoading=!0,f.loadSpriteFrame(M,(function(e,r){
            if(!t.disposed){
                if(t.heroComposeEffectLoading=!1,e||!r)return console.warn("[BattleBoardAssets] Failed to load hero compose effect sprite: "+M,e),void t.spriteLoadedCallbacks.delete("heroComposeEffectFrames");
                t.heroComposeEffectSpriteFrame=r,t.heroComposeEffectFrames=t.createFullGridSequenceFrames(r,5,5),t.flushSpriteLoadedCallbacks("heroComposeEffectFrames")
            }
        }))))
    }
    ensureLevelUpComposeEffectFrames(e) {
        var t=this;
        this.disposed||(this.levelUpComposeEffectFrames.length>0?e():this.levelUpComposeEffectLoading?this.addSpriteLoadedCallback("levelUpComposeEffectFrames",e):(this.addSpriteLoadedCallback("levelUpComposeEffectFrames",e),this.levelUpComposeEffectLoading=!0,f.loadSpriteFrame(q,(function(e,r){
            if(!t.disposed){
                if(t.levelUpComposeEffectLoading=!1,e||!r)return console.warn("[BattleBoardAssets] Failed to load level up compose effect sprite: "+q,e),void t.spriteLoadedCallbacks.delete("levelUpComposeEffectFrames");
                t.levelUpComposeEffectFrames=t.createFullGridSequenceFrames(r,4,4),t.flushSpriteLoadedCallbacks("levelUpComposeEffectFrames")
            }
        }))))
    }
    ensureHeroComposeTextSpriteFrame(e) {
        this.ensureSpriteFrame("hero compose text sprite","textures/battle/board/text_sbtj/spriteFrame","heroComposeTextSpriteFrame","heroComposeTextLoading",e)
    }
    ensureHeroDefaultSpearWeaponSpriteFrame(e) {
        this.heroDefaultWeaponAssets.ensureHeroDefaultSpearWeaponSpriteFrame(e)
    }
    getHeroDefaultWeaponSpriteFrame(e) {
        return this.heroDefaultWeaponAssets.getHeroDefaultWeaponSpriteFrame(e)
    }
    ensureHeroDefaultWeaponSpriteFrame(e,t) {
        this.heroDefaultWeaponAssets.ensureHeroDefaultWeaponSpriteFrame(e,t)
    }
    getHeroBattleWeaponSpriteFrame(e,t) {
        return this.heroDefaultWeaponAssets.getHeroBattleWeaponSpriteFrame(e,t)
    }
    ensureHeroBattleWeaponSpriteFrame(e,t,r) {
        this.heroDefaultWeaponAssets.ensureHeroBattleWeaponSpriteFrame(e,t,r)
    }
    ensureWeaponSkillProjectileWukongHighSpriteFrame(e) {
        this.heroDefaultWeaponAssets.ensureWeaponSkillProjectileWukongHighSpriteFrame(e)
    }
    ensureEnemyHpSpriteFrames(e) {
        var t=this;
        if(!this.disposed){
            var r="enemyHpSpriteFrames";
            this.enemyHpBlackSpriteFrame&&this.enemyHpRedSpriteFrame&&this.enemyHpShieldSpriteFrame&&this.enemyHpWhiteSpriteFrame?e():(this.addSpriteLoadedCallback(r,e),this.enemyHpSpritesLoading||(this.enemyHpSpritesLoading=!0,f.loadSpriteFrame(F,(function(e,a){
                if(!t.disposed)return e||!a?(t.enemyHpSpritesLoading=!1,t.spriteLoadedCallbacks.delete(r),void console.warn("[BattleBoardAssets] Failed to load enemy hp black sprite: "+F,e)):void f.loadSpriteFrame(b,(function(e,s){
                    if(!t.disposed)return e||!s?(t.enemyHpSpritesLoading=!1,t.spriteLoadedCallbacks.delete(r),void console.warn("[BattleBoardAssets] Failed to load enemy hp red sprite: "+b,e)):void f.loadSpriteFrame(k,(function(e,i){
                        if(!t.disposed)return e||!i?(t.enemyHpSpritesLoading=!1,t.spriteLoadedCallbacks.delete(r),void console.warn("[BattleBoardAssets] Failed to load enemy hp shield sprite: "+k,e)):void f.loadSpriteFrame(_,(function(e,n){
                            if(!t.disposed){
                                if(t.enemyHpSpritesLoading=!1,e||!n)return t.spriteLoadedCallbacks.delete(r),void console.warn("[BattleBoardAssets] Failed to load enemy hp white sprite: "+_,e);
                                t.enemyHpBlackSpriteFrame=a,t.enemyHpRedSpriteFrame=s,t.enemyHpShieldSpriteFrame=i,t.enemyHpWhiteSpriteFrame=n,f.loadPrefab("prefabs/battle/EnemyHpBar",(function(e,a){
                                    t.disposed||e||!a||(t.enemyHpBarPrefab=a),t.flushSpriteLoadedCallbacks(r)
                                }))
                            }
                        }))
                    }))
                }))
            }))))
        }
    }
    ensurePlayerUnitSpriteFrame(e,t) {
        var r,a,s,i,n=this;
        if(!this.disposed){
            var o=null!=(r=N[e])?r:null,u=null!=(a=null!=(s=g(e))?s:null==(i=O[e])?void 0:i.path)?a:h(e);
            if(u){
                var l="playerUnitSprite:"+e;
                this.playerUnitSpriteFrames.has(e)?t():(this.addSpriteLoadedCallback(l,t),this.playerUnitSpritesLoading.has(e)||(this.playerUnitSpritesLoading.add(e),f.loadSpriteFrame(u,(function(t,r){
                    if(!n.disposed){
                        if(n.playerUnitSpritesLoading.delete(e),t||!r)return console.warn("[BattleBoardAssets] Failed to load player unit sprite: "+u,t),void n.spriteLoadedCallbacks.delete(l);
                        if(o){
                            var a,s=n.createFullGridSequenceFrames(r,o.columns,o.rows);
                            if(s.length>0)return n.playerUnitAnimationFrames.set(e,s),n.playerUnitSpriteFrames.set(e,null!=(a=s[0])?a:r),void n.flushSpriteLoadedCallbacks(l)
                        }n.playerUnitAnimationFrames.delete(e),n.playerUnitSpriteFrames.set(e,r),n.flushSpriteLoadedCallbacks(l)
                    }
                }))))
            }
        }
    }
    preloadPlayerUnitSpriteFrames(e) {
        for(var t=this,a=new Set(Object.keys(O)),s=0,i=K; s<i.length;
        s++){
            var n=m(i[s]);
            n&&a.add(n)
        }for(var o,u=function(){
            var r=o.value; t.ensurePlayerUnitSpriteFrame(r,(function(){
                return e(r)
            }))
        },l=r(a);
        !(o=l()).done;
        )u()
    }
    ensureBoardTileSpriteFrames(e) {
        this.boardTileAssets.ensureBoardTileSpriteFrames(e)
    }
    areBoardTileSpriteFramesReady() {
        return this.boardTileAssets.areBoardTileSpriteFramesReady()
    }
    ensureSpriteFrame(e,t,r,a,s) {
        var i=this;
        if(!this.disposed){
            var n=this;
            n[r]?s():(this.addSpriteLoadedCallback(r,s),n[a]||(n[a]=!0,f.loadSpriteFrame(t,(function(s,o){
                if(!i.disposed){
                    if(n[a]=!1,s||!o)return console.warn("[BattleBoardAssets] Failed to load "+e+": "+t,s),void i.spriteLoadedCallbacks.delete(r);
                    n[r]=o,i.flushSpriteLoadedCallbacks(r)
                }
            }))))
        }
    }
    setTangSengRunSpritePath(e) {
        this.tangsengRunSpritePath!==e&&(this.tangsengRunSpritePath=e,this.tangsengRunSpriteVersion+=1,this.tangsengRunSpriteFrame=null,this.tangsengRunFrames=[],this.tangsengRunSpriteLoading=!1,this.spriteLoadedCallbacks.delete("tangsengRunSpriteFrame"))
    }
    addSpriteLoadedCallback(e,t) {
        var r,a=null!=(r=this.spriteLoadedCallbacks.get(e))?r:[];
        a.push(t),this.spriteLoadedCallbacks.set(e,a)
    }
    flushSpriteLoadedCallbacks(e) {
        var t;
        if(!this.disposed){
            var a=null!=(t=this.spriteLoadedCallbacks.get(e))?t:[];
            this.spriteLoadedCallbacks.delete(e);
            for(var s,i=r(a); !(s=i()).done;
            ){
                (0,s.value)()
            }
        }
    }
    createFullGridSequenceFrames(e,t,r) {
        var a,s,u=[];
        if(t<=0||r<=0)return u;
        for(var l=((null==(a=e.texture)?void 0:a.width)||e.originalSize.width||e.rect.width)/t,p=((null==(s=e.texture)?void 0:s.height)||e.originalSize.height||e.rect.height)/r,h=0; h<r;
        h++)for(var m=0; m<t;
        m++){
            var d=new i;
            d.texture=e.texture,d.rect=new n(m*l,h*p,l,p),d.originalSize=new o(l,p),d.packable=!1,u.push(d)
        }return u
    }
    get baseTileSpriteFrame() {
        return this.boardTileAssets.baseTileSpriteFrame
    }
    get grassTileSpriteFrame() {
        return this.boardTileAssets.grassTileSpriteFrame
    }
    get emptyTileSpriteFrame() {
        return this.boardTileAssets.emptyTileSpriteFrame
    }
    get enemyEmptyTileSpriteFrame() {
        return this.boardTileAssets.enemyEmptyTileSpriteFrame
    }
    get cellChangeTileSpriteFrame() {
        return this.boardTileAssets.cellChangeTileSpriteFrame
    }
    get addTileSpriteFrame() {
        return this.boardTileAssets.addTileSpriteFrame
    }
    get blueTileSpriteFrame() {
        return this.boardTileAssets.blueTileSpriteFrame
    }
    get purpleTileSpriteFrame() {
        return this.boardTileAssets.purpleTileSpriteFrame
    }
    get yellowTileSpriteFrame() {
        return this.boardTileAssets.yellowTileSpriteFrame
    }
    get orangeTileSpriteFrame() {
        return this.boardTileAssets.orangeTileSpriteFrame
    }
    get enemyAreaTileSpriteFrame() {
        return this.boardTileAssets.enemyAreaTileSpriteFrame
    }
    get spearThrustHitFrames() {
        return this.attackEffectAssets.spearThrustHitFrames
    }
    get weaponArcSwingFrames() {
        return this.attackEffectAssets.weaponArcSwingFrames
    }
    get heroDiWeaponOrbitCircleSpriteFrame() {
        return this.attackEffectAssets.heroDiWeaponOrbitCircleSpriteFrame
    }
    get yanwangTalismanProjectileFrames() {
        return this.attackEffectAssets.yanwangTalismanProjectileFrames
    }
    get mengpoSoupProjectileFrames() {
        return this.attackEffectAssets.mengpoSoupProjectileFrames
    }
    get mamianGhostFireProjectileFrames() {
        return this.attackEffectAssets.mamianGhostFireProjectileFrames
    }
    get niutouHellfireProjectileFrames() {
        return this.attackEffectAssets.niutouHellfireProjectileFrames
    }
    get changeMoonProjectileFrames() {
        return this.attackEffectAssets.changeMoonProjectileFrames
    }
    get niumaKeyboardProjectileFrames() {
        return this.attackEffectAssets.niumaKeyboardProjectileFrames
    }
    get wangpoWatermelonProjectileFrames() {
        return this.attackEffectAssets.wangpoWatermelonProjectileFrames
    }
    get heroDefaultSpearWeaponSpriteFrame() {
        return this.heroDefaultWeaponAssets.heroDefaultSpearWeaponSpriteFrame
    }
    get heroDefaultWukongWeaponSpriteFrame() {
        return this.heroDefaultWeaponAssets.heroDefaultWukongWeaponSpriteFrame
    }
    get heroDefaultBajieWeaponSpriteFrame() {
        return this.heroDefaultWeaponAssets.heroDefaultBajieWeaponSpriteFrame
    }
    get heroDefaultShasengWeaponSpriteFrame() {
        return this.heroDefaultWeaponAssets.heroDefaultShasengWeaponSpriteFrame
    }
    get heroDefaultLijingWeaponSpriteFrame() {
        return this.heroDefaultWeaponAssets.heroDefaultLijingWeaponSpriteFrame
    }
    get heroDefaultWeizhengWeaponSpriteFrame() {
        return this.heroDefaultWeaponAssets.heroDefaultWeizhengWeaponSpriteFrame
    }
    get heroDefaultNezhaWeaponSpriteFrame() {
        return this.heroDefaultWeaponAssets.heroDefaultNezhaWeaponSpriteFrame
    }
    get heroDefaultYangjianWeaponSpriteFrame() {
        return this.heroDefaultWeaponAssets.heroDefaultYangjianWeaponSpriteFrame
    }
    get heroDefaultChangeWeaponSpriteFrame() {
        return this.heroDefaultWeaponAssets.heroDefaultChangeWeaponSpriteFrame
    }
    get heroDefaultYanwangWeaponSpriteFrame() {
        return this.heroDefaultWeaponAssets.heroDefaultYanwangWeaponSpriteFrame
    }
    get heroDefaultMengpoWeaponSpriteFrame() {
        return this.heroDefaultWeaponAssets.heroDefaultMengpoWeaponSpriteFrame
    }
    get heroDefaultMamianWeaponSpriteFrame() {
        return this.heroDefaultWeaponAssets.heroDefaultMamianWeaponSpriteFrame
    }
    get heroDefaultNiutouWeaponSpriteFrame() {
        return this.heroDefaultWeaponAssets.heroDefaultNiutouWeaponSpriteFrame
    }
    get weaponSkillProjectileWukongHighSpriteFrame() {
        return this.heroDefaultWeaponAssets.weaponSkillProjectileWukongHighSpriteFrame
    }
}

const e = BattleBoardAssets;

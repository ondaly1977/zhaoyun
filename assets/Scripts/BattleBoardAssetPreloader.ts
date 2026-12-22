// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardAssetPreloader.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const s = cclegacy;

export class BattleBoardAssetPreloader {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.deps=e
    }
    preloadInitialAssets() {
        var e=this;
        this.ensureBoardTileSpriteFrames(),this.deps.assets.ensureGroundDecorationSpriteFrames((function(){
            return e.deps.renderGroundDecorationLayer()
        })),this.ensureEnemyHpSpriteFrames(),this.ensureEnemyExitSpriteFrame(),this.ensureHuaguoshanDrumFrames(),this.ensureCoreSpriteFrame(),this.ensureEnemySpawnArrowSpriteFrame(),this.ensureCellChangeTileSpriteFrame(),this.ensureEnemySpriteFrames(),this.ensureTangSengSpriteFrame(),this.ensureTangSengAlertSpriteFrame(),this.ensureTangSengAttackSpriteFrame(),this.ensureDangerousTextSpriteFrame(),this.ensureTangSengRunSpriteFrame(),this.ensureBossStatusBubbleSpriteFrames(),this.ensureCallOutBossAngerBubbleSpriteFrame(),this.ensureEnemySpawnBubbleTextSpriteFrame(),this.ensureTangSengWarningBubbleTextSpriteFrame(),this.ensureBowArrowSpriteFrame(),this.ensureSleepZSpriteFrame(),this.ensureUnitShadowSpriteFrame(),this.ensurePlayerUnitSpriteFrames(),this.ensureEnemyDeathSmokeFrames(),this.ensureBossCellCoverSmokeFrames(),this.ensureBossSkillEffectFrames(),this.ensureEnemyHitBloodFrames(),this.deps.assets.ensureImpactHitFrames((function(){

        })),this.ensureHammerHitSpriteFrame(),this.deps.assets.ensureLeafDebrisSpriteFrame((function(){

        })),this.deps.assets.ensureKnifeHitSpriteFrame((function(){

        })),this.deps.assets.ensureSpearThrustHitFrames((function(){

        })),this.deps.assets.ensureDizzyEffectSpriteFrame((function(){

        })),this.deps.assets.ensureLevelUpArrowSpriteFrame((function(){

        })),this.deps.assets.ensureHeroComposeEffectFrames((function(){

        })),this.deps.assets.ensureHeroComposeTextSpriteFrame((function(){

        })),this.deps.assets.ensureHeroDefaultSpearWeaponSpriteFrame((function(){

        })),this.deps.assets.ensureWeaponSkillProjectileWukongHighSpriteFrame((function(){

        }))
    }
    ensureEnemySpriteFrame(e) {
        var s=this;
        void 0===e&&(e="怪"),this.deps.assets.ensureEnemySpriteFrame((function(){
            return s.deps.refreshEnemyVisuals(e)
        }),e)
    }
    ensureEnemySpriteFrames() {
        var e=this;
        this.deps.assets.ensureEnemySpriteFrames((function(s){
            return e.deps.refreshEnemyVisuals(s)
        }))
    }
    preloadHuaguoshanEnemySpriteFrames() {
        var e=this;
        this.deps.assets.ensureHuaguoshanEnemySpriteFrames((function(s){
            return e.deps.refreshEnemyVisuals(s)
        }))
    }
    ensureBossPreviewCharSpriteFrames(e) {
        var s=this;
        this.deps.assets.ensureBossPreviewCharSpriteFrames((function(){
            return s.deps.refreshEnemyVisuals()
        }),e)
    }
    ensureHuaguoshanBossSkeletonData(e) {
        var s=this;
        this.deps.assets.ensureHuaguoshanBossSkeletonData((function(){
            return s.deps.refreshEnemyVisuals()
        }),e)
    }
    preloadHuaguoshanBossSkeletonData() {
        var e=this;
        this.deps.assets.preloadHuaguoshanBossSkeletonData((function(){
            return e.deps.refreshEnemyVisuals()
        }))
    }
    ensureBossStatusBubbleSpriteFrames() {
        this.deps.assets.ensureBossStatusBubbleSpriteFrame("debuff",(function(){

        })),this.deps.assets.ensureBossStatusBubbleSpriteFrame("buff",(function(){

        }))
    }
    ensureCallOutBossAngerBubbleSpriteFrame(e) {
        void 0===e&&(e=function(){

        }),this.deps.assets.ensureCallOutBossAngerBubbleSpriteFrame(e)
    }
    ensureEnemyExitSpriteFrame() {
        var e=this;
        this.deps.assets.ensureEnemyExitSpriteFrame((function(){
            e.deps.renderEnemyExitLayer(),e.deps.bringDividerToTop()
        }))
    }
    ensureHuaguoshanDrumFrames(e) {
        var s=this;
        void 0===e&&(e=function(){

        }),this.deps.assets.ensureHuaguoshanDrumFrames((function(){
            s.deps.renderHuaguoshanDrumLayer(),e()
        }))
    }
    ensureCoreSpriteFrame() {
        var e=this;
        this.deps.assets.ensureCoreSpriteFrame((function(){
            e.deps.renderTangSengLayer(),e.deps.renderAllCoreHearts(),e.deps.bringDividerToTop()
        }))
    }
    ensureEnemySpawnArrowSpriteFrame() {
        this.deps.assets.ensureEnemySpawnArrowSpriteFrame((function(){

        }))
    }
    ensureAddTileSpriteFrame() {
        var e=this;
        this.deps.assets.ensureAddTileSpriteFrame((function(){
            return e.deps.refreshPlacementSprites()
        }))
    }
    ensureCellChangeTileSpriteFrame() {
        this.deps.assets.ensureCellChangeTileSpriteFrame((function(){

        }))
    }
    ensureBowArrowSpriteFrame() {
        var e=this;
        this.deps.assets.ensureBowArrowSpriteFrame((function(){
            return e.deps.refreshBowReadyArrows()
        }))
    }
    ensureSleepZSpriteFrame() {
        var e=this;
        this.deps.assets.ensureSleepZSpriteFrame((function(){
            return e.deps.refreshHeroCharSleepVisuals()
        }))
    }
    ensureEnemyDeathSmokeFrames() {
        this.deps.assets.ensureEnemyDeathSmokeFrames()
    }
    ensureBossCellCoverSmokeFrames() {
        this.deps.assets.ensureBossCellCoverSmokeFrames()
    }
    ensureBossSkillEffectFrames() {
        this.deps.assets.ensureBossSkillEffectFrames()
    }
    ensureEnemyHitBloodFrames() {
        this.deps.assets.ensureEnemyHitBloodFrames()
    }
    ensureHammerHitSpriteFrame() {
        this.deps.assets.ensureHammerHitSpriteFrame((function(){

        }))
    }
    ensurePlayerUnitSpriteFrame(e) {
        var s=this;
        this.deps.assets.ensurePlayerUnitSpriteFrame(e,(function(){
            return s.deps.refreshPlayerUnitVisuals(e)
        }))
    }
    ensurePlayerUnitSpriteFrames() {
        var e=this;
        this.deps.assets.preloadPlayerUnitSpriteFrames((function(s){
            return e.deps.refreshPlayerUnitVisuals(s)
        }))
    }
    ensureUnitShadowSpriteFrame() {
        var e=this;
        this.deps.assets.ensureUnitShadowSpriteFrame((function(){
            return e.deps.refreshUnitShadows()
        }))
    }
    ensureEnemyHpSpriteFrames() {
        var e=this;
        this.deps.assets.ensureEnemyHpSpriteFrames((function(){
            return e.deps.refreshEnemyHpBars()
        }))
    }
    ensureTangSengSpriteFrame() {
        var e=this;
        this.deps.assets.ensureTangSengSpriteFrame((function(){
            e.deps.renderTangSengLayer(),e.deps.renderAllCoreHearts(),e.deps.bringDividerToTop()
        }))
    }
    ensureTangSengAlertSpriteFrame() {
        this.deps.assets.ensureTangSengAlertSpriteFrame((function(){

        }))
    }
    ensureTangSengAttackSpriteFrame(e) {
        void 0===e&&(e=function(){

        }),this.deps.assets.ensureTangSengAttackSpriteFrame(e)
    }
    ensureDangerousTextSpriteFrame() {
        this.deps.assets.ensureDangerousTextSpriteFrame((function(){

        }))
    }
    ensureEnemySpawnBubbleTextSpriteFrame(e) {
        void 0===e&&(e=function(){

        }),this.deps.assets.ensureEnemySpawnBubbleTextSpriteFrame(e)
    }
    ensureTangSengWarningBubbleTextSpriteFrame(e) {
        void 0===e&&(e=function(){

        }),this.deps.assets.ensureTangSengWarningBubbleTextSpriteFrame(e)
    }
    ensureTangSengRunSpriteFrame() {
        this.deps.assets.ensureTangSengRunSpriteFrame((function(){

        }))
    }
    ensureHeartSpriteFrame() {
        var e=this;
        this.deps.assets.ensureHeartSpriteFrame((function(){
            return e.deps.renderAllCoreHearts()
        }))
    }
    ensureBoardTileSpriteFrames() {
        var e=this;
        this.deps.assets.ensureBoardTileSpriteFrames((function(){
            return e.deps.renderBoard()
        }))
    }
    areBoardTileSpriteFramesReady() {
        return this.deps.assets.areBoardTileSpriteFramesReady()
    }
}

const e = BattleBoardAssetPreloader;

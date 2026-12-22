// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleSkillAssetPreloader.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const s = cclegacy;

var t = ["hero_wukong","hero_di_bajie","hero_di_shaseng","hero_di_lijing","hero_di_weizheng","hero_tian_nezha","hero_tian_yangjian","hero_tian_change","hero_youming_yanwang","hero_youming_mengpo","hero_youming_mamian","hero_youming_niutou","hero_niuma","hero_wangpo","hero_hgs_tangseng"];

export class BattleSkillAssetPreloader {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.deps=e
    }
    preloadInitialSkillAssets() {
        this.preloadHeroDefaultWeapons(),this.preloadBoardAttackSkillAssets(),this.deps.weaponSkills.preloadSkillAssets()
    }
    preloadHeroDefaultWeapons() {
        for(var e=0,s=t; e<s.length;
        e++){
            var n=s[e];
            this.deps.assets.ensureHeroDefaultWeaponSpriteFrame((function(){

            }),n)
        }this.deps.assets.ensureWeaponSkillProjectileWukongHighSpriteFrame((function(){

        }))
    }
    preloadBoardAttackSkillAssets() {
        this.deps.assets.ensureHammerHitSpriteFrame((function(){

        })),this.deps.assets.ensureBowHitSpriteFrame((function(){

        })),this.deps.assets.ensureQiangHitSpriteFrame((function(){

        })),this.deps.assets.ensureKnifeHitSpriteFrame((function(){

        })),this.deps.assets.ensureCriticalHitSpriteFrame((function(){

        })),this.deps.assets.ensureHeroHammerShockwaveSpriteFrame((function(){

        })),this.deps.assets.ensureWeaponArcSwingFrames((function(){

        })),this.deps.assets.ensureSpearThrustHitFrames((function(){

        })),this.deps.assets.ensureHeroDiWeaponOrbitCircleSpriteFrame((function(){

        })),this.deps.assets.ensureYanwangTalismanProjectileFrames((function(){

        })),this.deps.assets.ensureMengpoSoupProjectileFrames((function(){

        })),this.deps.assets.ensureMamianGhostFireProjectileFrames((function(){

        })),this.deps.assets.ensureNiutouHellfireProjectileFrames((function(){

        })),this.deps.assets.ensureChangeMoonProjectileFrames((function(){

        })),this.deps.assets.ensureNiumaKeyboardProjectileFrames((function(){

        })),this.deps.assets.ensureWangpoWatermelonProjectileFrames((function(){

        })),this.deps.assets.ensureDizzyEffectSpriteFrame((function(){

        })),this.deps.assets.ensureKunxianEffectSpriteFrame((function(){

        })),this.deps.assets.ensureShenfengEffectFrames((function(){

        })),this.deps.assets.ensureThunderStrikeEffectFrames((function(){

        })),this.deps.assets.ensureBurningEffectFrames((function(){

        }))
    }
}

const e = BattleSkillAssetPreloader;

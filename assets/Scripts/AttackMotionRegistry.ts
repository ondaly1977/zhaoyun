// @ts-nocheck
// 逆向生成自 chunks:///_virtual/AttackMotionRegistry.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { HERO_DEFAULT_ATTACK_MOTIONS, HERO_WUKONG_LIGHT_SPEAR_PROFILE, HERO_SPEAR_MOTION_PROFILES, HERO_DEFAULT_SPEAR_PROFILE } from './BattleBoardAttackTuning';

const n = cclegacy;
const o = HERO_DEFAULT_ATTACK_MOTIONS;
const e = HERO_WUKONG_LIGHT_SPEAR_PROFILE;
const r = HERO_SPEAR_MOTION_PROFILES;
const i = HERO_DEFAULT_SPEAR_PROFILE;

export class AttackMotionRegistry {
    [key: string]: any;
    static [key: string]: any;
    getHeroDefaultAttackMotion(t) {
        var n;
        return t&&null!=(n=o[t])?n:"spear"
    }
    getHeroSpearMotionProfile(t,n) {
        var o;
        return"hero_wukong"!==t&&"hero_tian_nezha"!==t&&"hero_tian_yangjian"!==t||void 0===n||n%4==0?t&&null!=(o=r[t])?o:i:e
    }
}

const t = AttackMotionRegistry;

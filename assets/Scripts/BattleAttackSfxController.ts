// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleAttackSfxController.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { AudioManager } from './AudioManager';
import { MONKEY_KING_HERO_UNIT_ID } from './MonkeyKingHero';
import { NEZHA_HERO_UNIT_ID } from './NezhaHero';
import { BAJIE_HERO_UNIT_ID } from './BajieHero';
import { SHASENG_HERO_UNIT_ID } from './ShasengHero';
import { YANGJIAN_HERO_UNIT_ID } from './YangjianHero';
import { YANWANG_HERO_UNIT_ID } from './YanwangHero';
import { MENGPO_HERO_UNIT_ID } from './MengpoHero';
import { MAMIAN_HERO_UNIT_ID } from './MamianHero';
import { NIUTOU_HERO_UNIT_ID } from './NiutouHero';
import { NIUMA_HERO_UNIT_ID, NIUMA_EXCLUSIVE_WEAPON_ID } from './NiumaHero';
import { WANGPO_HERO_UNIT_ID } from './WangpoHero';
import { normalizeBattleWeaponId } from './BattleWeaponCatalog';

const e = cclegacy;
const a = AudioManager;
const n = MONKEY_KING_HERO_UNIT_ID;
const c = NEZHA_HERO_UNIT_ID;
const o = BAJIE_HERO_UNIT_ID;
const i = SHASENG_HERO_UNIT_ID;
const r = YANGJIAN_HERO_UNIT_ID;
const u = YANWANG_HERO_UNIT_ID;
const s = MENGPO_HERO_UNIT_ID;
const f = MAMIAN_HERO_UNIT_ID;
const h = NIUTOU_HERO_UNIT_ID;
const l = NIUMA_HERO_UNIT_ID;
const d = NIUMA_EXCLUSIVE_WEAPON_ID;
const S = WANGPO_HERO_UNIT_ID;
const k = normalizeBattleWeaponId;

var A;
var _ = ((A={})[n]=.12,A[c]=.12,A[r]=.12,A[o]=.18,A[i]=.14,A.hero_di_lijing=.23,A);
var p = {blade:.08,spear:.12,bow:0,hammer:0};
var x = {blade:"木棍",spear:"长枪",bow:"角弓",hammer:"铁锤"};
var y = [.22,.42,.62];
var H = [.1,.2,.3];
var g = [.38,.82];
var E = [.12,.62,1.12,1.62,2.12,2.62,3.12,3.62,4.12,4.62];
var v = [.16,.22,.28];
var b = [.16,.2,.24,.28,.32];
var m = .18;
var I = [.16,.3,.44];
var N = [.18,.24,.3,.36];
var U = [.105,.16,.215];
var M = new Set([u,s,f,h]);

export class BattleAttackSfxController {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        this.lastAttackSfxSecondsByUid=new Map,this.heroAttackSfxCountsByUid=new Map,this.scheduledAttackSfxSeconds=[],this.deps=t
    }
    clear() {
        this.lastAttackSfxSecondsByUid.clear(),this.heroAttackSfxCountsByUid.clear(),this.scheduledAttackSfxSeconds.length=0
    }
    scheduleHeroAttackMotion(t,e) {
        var a,i,u=this;
        if("player"===t.side&&"hero_char"===t.unitClass){
            var s=this.deps.getHeroUnitIdByUnitUid(t.uid);
            if(s){
                var f=k(this.deps.getHeroWeaponIdByUnitUid(t.uid));
                if(!(s===o&&this.scheduleBajieAttackMotionSfx(e)||s===l&&f===d&&this.scheduleNiumaKeyboardAttackMotionSfx(e)||this.scheduleRhythmAttackMotionSfx(e))){
                    var h=(null!=(a=this.heroAttackSfxCountsByUid.get(t.uid))?a:0)+1;
                    if(this.heroAttackSfxCountsByUid.set(t.uid,h),s!==n&&s!==c&&s!==r||h%4!=0){
                        var S=null!=(i=_[s])?i:.12;
                        this.scheduleAttackSfx((function(){
                            return u.playHeroWeaponAttackSfx(s,f)
                        }),S)
                    }else U.forEach((function(t){
                        u.scheduleAttackSfx((function(){
                            return u.playHeroWeaponAttackSfx(s)
                        }),t)
                    }))
                }
            }
        }
    }
    scheduleBajieAttackMotionSfx(t) {
        var e=this;
        return"bajie_normal_slam"===t?(this.scheduleAttackSfx((function(){
            return a.playEvent("battle.hero.attack.heavy.impact")
        }),.285),!0):"bajie_combo_slam"===t?(y.forEach((function(t){
            e.scheduleAttackSfx((function(){
                return a.playEvent("battle.hero.attack.heavy.combo_impact")
            }),t)
        })),!0):"bajie_drag_heavy_slam"===t&&(this.scheduleAttackSfx((function(){
            return a.playEvent("battle.hero.attack.heavy.drag")
        }),.12),this.scheduleAttackSfx((function(){
            return a.playEvent("battle.hero.attack.heavy.big_impact")
        }),.31),!0)
    }
    scheduleNiumaKeyboardAttackMotionSfx(t) {
        var e=this;
        return"hero_magic_burst"===t?(I.forEach((function(t){
            e.scheduleAttackSfx((function(){
                return a.playHandAttackSfx("键盘")
            }),t)
        })),!0):"hero_magic_finisher"===t?(N.forEach((function(t){
            e.scheduleAttackSfx((function(){
                return a.playHandAttackSfx("键盘")
            }),t)
        })),!0):(this.scheduleAttackSfx((function(){
            return a.playHandAttackSfx("键盘")
        }),m),!0)
    }
    scheduleWangpoWatermelonAttackMotionSfx(t) {
        var e=this;
        return"hero_magic_burst"===t?(I.forEach((function(t){
            e.scheduleAttackSfx((function(){
                return a.playHandAttackSfx("西瓜")
            }),t)
        })),!0):"hero_magic_finisher"===t?(N.forEach((function(t){
            e.scheduleAttackSfx((function(){
                return a.playHandAttackSfx("西瓜")
            }),t)
        })),!0):(this.scheduleAttackSfx((function(){
            return a.playHandAttackSfx("西瓜")
        }),m),!0)
    }
    scheduleRhythmAttackMotionSfx(t) {
        var e=this;
        return"hero_spear_normal"===t?(this.scheduleAttackSfx((function(){
            return a.playEvent("battle.hero.attack.long.impact")
        }),.16),!0):"hero_spear_combo"===t?(H.forEach((function(t){
            e.scheduleAttackSfx((function(){
                return a.playEvent("battle.hero.attack.long.combo_impact")
            }),t)
        })),!0):"hero_spear_line_pierce"===t?(this.scheduleAttackSfx((function(){
            return a.playEvent("battle.hero.attack.long.impact")
        }),.24),!0):"hero_spear_sweep"===t?(this.scheduleAttackSfx((function(){
            return a.playEvent("battle.hero.attack.long.spin")
        }),.24),!0):"hero_weapon_spin_return"===t?(g.forEach((function(t){
            e.scheduleAttackSfx((function(){
                return a.playEvent("battle.hero.attack.long.spin")
            }),t)
        })),!0):"hero_di_weapon_orbit"===t?(E.forEach((function(t){
            e.scheduleAttackSfx((function(){
                return a.playEvent("battle.hero.attack.di.orbit")
            }),t)
        })),!0):"hero_bow_single"===t?(this.scheduleAttackSfx((function(){
            return a.playEvent("battle.hero.attack.ranged.release")
        }),.16),!0):"hero_bow_triple"===t?(v.forEach((function(t){
            e.scheduleAttackSfx((function(){
                return a.playEvent("battle.hero.attack.ranged.release")
            }),t)
        })),!0):"hero_bow_fan"===t?(b.forEach((function(t){
            e.scheduleAttackSfx((function(){
                return a.playEvent("battle.hero.attack.ranged.fan_release")
            }),t)
        })),!0):"hero_magic_normal"===t?(this.scheduleAttackSfx((function(){
            return a.playEvent("battle.hero.attack.magic.cast")
        }),m),!0):"hero_magic_burst"===t?(I.forEach((function(t){
            e.scheduleAttackSfx((function(){
                return a.playEvent("battle.hero.attack.magic.burst")
            }),t)
        })),!0):"hero_magic_finisher"===t&&(this.scheduleAttackSfx((function(){
            return a.playEvent("battle.hero.attack.magic.finisher")
        }),.24),!0)
    }
    scheduleHit(t) {
        var e=this,a=this.getAttackHitSfxDelay(t);
        a<=0?this.playAttackHitSfx(t):this.scheduleAttackSfx((function(){
            return e.playAttackHitSfx(t)
        }),a)
    }
    scheduleAttackSfx(t,e) {
        var a=Math.max(0,e),n=Date.now()/1e3+a;
        this.reserveScheduledAttackSfx(n)&&this.deps.scheduleOnce(t,a)
    }
    reserveScheduledAttackSfx(t) {
        for(var e=Date.now()/1e3-.18,a=0,n=0,c=0; c<this.scheduledAttackSfxSeconds.length;
        c+=1){
            var o=this.scheduledAttackSfxSeconds[c];
            o<e||(this.scheduledAttackSfxSeconds[a]=o,a+=1,Math.abs(o-t)<=.18&&(n+=1))
        }return this.scheduledAttackSfxSeconds.length=a,!(n>=8)&&(this.scheduledAttackSfxSeconds.push(t),!0)
    }
    playHeroWeaponAttackSfx(t,e) {
        t!==l||e!==d?t!==S?M.has(t)?a.playHandAttackSfx("幽冥普攻"):"hero_di_lijing"!==t?t!==o?t!==n&&t!==c&&t!==r&&t!==i?a.playHandAttackSfx("木棍"):a.playHandAttackSfx("长枪"):a.playHandAttackSfx("铁锤"):a.playHandAttackSfx("角弓"):a.playHandAttackSfx("西瓜"):a.playHandAttackSfx("键盘")
    }
    playAttackHitSfx(t) {
        var e,n=Date.now()/1e3;
        if(!(n-(null!=(e=this.lastAttackSfxSecondsByUid.get(t.uid))?e:-Number.POSITIVE_INFINITY)<.22)){
            this.lastAttackSfxSecondsByUid.set(t.uid,n);
            var c=x[t.type];
            if(c)a.playHandAttackSfx(c);
            else try{
                var o=this.deps.configs.getUnit(t.configId).name;
                a.playHandAttackSfx(o)
            }catch(t){
                a.playHandAttackSfx("木棍")
            }
        }
    }
    getAttackHitSfxDelay(t) {
        var e;
        if("hero_char"===t.unitClass){
            var a,n=this.deps.getHeroUnitIdByUnitUid(t.uid);
            return n&&null!=(a=_[n])?a:.12
        }return null!=(e=p[t.type])?e:.08
    }
}

const t = BattleAttackSfxController;

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHeroDefaultWeaponAssets.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { ResourceLoadCache } from './ResourceLoadCache';
import { getBattleWeaponDefinition, getDefaultBattleWeaponIdForHero } from './BattleWeaponCatalog';
import { TANGSENG_HERO_UNIT_ID } from './TangSengHero';

const a = createForOfIteratorHelperLoose;
const o = cclegacy;
const t = ResourceLoadCache;
const i = getBattleWeaponDefinition;
const n = getDefaultBattleWeaponIdForHero;
const r = TANGSENG_HERO_UNIT_ID;

var l = "textures/ui/icons/weapon_long_gray_00/spriteFrame";
var p = "textures/ui/icons/weapon_heavy_gray_01/spriteFrame";
var s = "textures/ui/icons/weapon_ranged_gray_01/spriteFrame";
var u = "textures/ui/icons/weapon_magic_gray_01/spriteFrame";
var h = {spear:{label:"hero default spear weapon sprite",path:l,frameKey:"heroDefaultSpearWeaponSpriteFrame",loadingKey:"heroDefaultSpearWeaponLoading"},wukong:{label:"hero default wukong weapon sprite",path:"textures/ui/icons/wk_1/spriteFrame",frameKey:"heroDefaultWukongWeaponSpriteFrame",loadingKey:"heroDefaultWukongWeaponLoading"},bajie:{label:"hero default bajie weapon sprite",path:p,frameKey:"heroDefaultBajieWeaponSpriteFrame",loadingKey:"heroDefaultBajieWeaponLoading"},shaseng:{label:"hero default shaseng weapon sprite",path:l,frameKey:"heroDefaultShasengWeaponSpriteFrame",loadingKey:"heroDefaultShasengWeaponLoading"},lijing:{label:"hero default lijing weapon sprite",path:s,frameKey:"heroDefaultLijingWeaponSpriteFrame",loadingKey:"heroDefaultLijingWeaponLoading"},weizheng:{label:"hero default weizheng weapon sprite",path:s,frameKey:"heroDefaultWeizhengWeaponSpriteFrame",loadingKey:"heroDefaultWeizhengWeaponLoading"},nezha:{label:"hero default nezha weapon sprite",path:l,frameKey:"heroDefaultNezhaWeaponSpriteFrame",loadingKey:"heroDefaultNezhaWeaponLoading"},yangjian:{label:"hero default yangjian weapon sprite",path:l,frameKey:"heroDefaultYangjianWeaponSpriteFrame",loadingKey:"heroDefaultYangjianWeaponLoading"},change:{label:"hero default change weapon sprite",path:u,frameKey:"heroDefaultChangeWeaponSpriteFrame",loadingKey:"heroDefaultChangeWeaponLoading"},yanwang:{label:"hero default yanwang weapon sprite",path:u,frameKey:"heroDefaultYanwangWeaponSpriteFrame",loadingKey:"heroDefaultYanwangWeaponLoading"},mengpo:{label:"hero default mengpo weapon sprite",path:u,frameKey:"heroDefaultMengpoWeaponSpriteFrame",loadingKey:"heroDefaultMengpoWeaponLoading"},mamian:{label:"hero default mamian weapon sprite",path:u,frameKey:"heroDefaultMamianWeaponSpriteFrame",loadingKey:"heroDefaultMamianWeaponLoading"},niutou:{label:"hero default niutou weapon sprite",path:p,frameKey:"heroDefaultNiutouWeaponSpriteFrame",loadingKey:"heroDefaultNiutouWeaponLoading"},niuma:{label:"hero default niuma weapon sprite",path:"textures/ui/icons/nm_01/spriteFrame",frameKey:"heroDefaultNiumaWeaponSpriteFrame",loadingKey:"heroDefaultNiumaWeaponLoading"},wangpo:{label:"hero default wangpo weapon sprite",path:"textures/ui/icons/wp_01/spriteFrame",frameKey:"heroDefaultWangpoWeaponSpriteFrame",loadingKey:"heroDefaultWangpoWeaponLoading"}};
var d = {hero_wukong:"wukong",hero_di_bajie:"bajie",hero_di_shaseng:"shaseng",hero_di_lijing:"lijing",hero_di_weizheng:"weizheng",hero_tian_nezha:"nezha",hero_tian_yangjian:"yangjian",hero_tian_change:"change",hero_youming_yanwang:"yanwang",hero_youming_mengpo:"mengpo",hero_youming_mamian:"mamian",hero_youming_niutou:"niutou",hero_niuma:"niuma",hero_wangpo:"wangpo"};

export class BattleHeroDefaultWeaponAssets {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.heroDefaultSpearWeaponSpriteFrame=null,this.heroDefaultWukongWeaponSpriteFrame=null,this.heroDefaultBajieWeaponSpriteFrame=null,this.heroDefaultShasengWeaponSpriteFrame=null,this.heroDefaultLijingWeaponSpriteFrame=null,this.heroDefaultWeizhengWeaponSpriteFrame=null,this.heroDefaultNezhaWeaponSpriteFrame=null,this.heroDefaultYangjianWeaponSpriteFrame=null,this.heroDefaultChangeWeaponSpriteFrame=null,this.heroDefaultYanwangWeaponSpriteFrame=null,this.heroDefaultMengpoWeaponSpriteFrame=null,this.heroDefaultMamianWeaponSpriteFrame=null,this.heroDefaultNiutouWeaponSpriteFrame=null,this.heroDefaultNiumaWeaponSpriteFrame=null,this.heroDefaultWangpoWeaponSpriteFrame=null,this.weaponSkillProjectileWukongHighSpriteFrame=null,this.heroDefaultSpearWeaponLoading=!1,this.heroDefaultWukongWeaponLoading=!1,this.heroDefaultBajieWeaponLoading=!1,this.heroDefaultShasengWeaponLoading=!1,this.heroDefaultLijingWeaponLoading=!1,this.heroDefaultWeizhengWeaponLoading=!1,this.heroDefaultNezhaWeaponLoading=!1,this.heroDefaultYangjianWeaponLoading=!1,this.heroDefaultChangeWeaponLoading=!1,this.heroDefaultYanwangWeaponLoading=!1,this.heroDefaultMengpoWeaponLoading=!1,this.heroDefaultMamianWeaponLoading=!1,this.heroDefaultNiutouWeaponLoading=!1,this.heroDefaultNiumaWeaponLoading=!1,this.heroDefaultWangpoWeaponLoading=!1,this.weaponSkillProjectileWukongHighLoading=!1,this.spriteLoadedCallbacks=new Map,this.battleWeaponSpriteFrames=new Map,this.battleWeaponLoadingIds=new Set,this.failedBattleWeaponSpriteIds=new Set,this.disposed=!1
    }
    dispose() {
        this.disposed=!0,this.spriteLoadedCallbacks.clear()
    }
    ensureHeroDefaultSpearWeaponSpriteFrame(e) {
        this.ensureWeaponSpriteFrame("spear",e)
    }
    getHeroDefaultWeaponSpriteFrame(e) {
        if(e===r)return null;
        var a=this.getHeroWeaponAssetKey(e);
        return this[h[a].frameKey]
    }
    ensureHeroDefaultWeaponSpriteFrame(e,a) {
        a!==r&&this.ensureWeaponSpriteFrame(this.getHeroWeaponAssetKey(a),e)
    }
    getHeroBattleWeaponSpriteFrame(e,a) {
        var o;
        if(e===r)return null;
        var t=i(a);
        if(!t)return this.getHeroDefaultWeaponSpriteFrame(e);
        var l=e?n(e):null;
        return t.id===l||this.failedBattleWeaponSpriteIds.has(t.id)?this.getHeroDefaultWeaponSpriteFrame(e):null!=(o=this.battleWeaponSpriteFrames.get(t.id))?o:null
    }
    ensureHeroBattleWeaponSpriteFrame(e,a,o) {
        var l=this;
        if(!this.disposed&&a!==r){
            var p=i(o);
            if(p){
                var s=a?n(a):null;
                if(p.id===s||this.failedBattleWeaponSpriteIds.has(p.id))this.ensureHeroDefaultWeaponSpriteFrame(e,a);
                else if(this.battleWeaponSpriteFrames.has(p.id))e();
                else{
                    var u="battleWeapon:"+p.id;
                    this.addSpriteLoadedCallback(u,e),this.battleWeaponLoadingIds.has(p.id)||(this.battleWeaponLoadingIds.add(p.id),t.loadSpriteFrame(p.iconPath,(function(e,o){
                        if(!l.disposed){
                            if(l.battleWeaponLoadingIds.delete(p.id),e||!o)return l.failedBattleWeaponSpriteIds.add(p.id),console.warn("[BattleHeroDefaultWeaponAssets] Failed to load equipped hero weapon sprite: "+p.iconPath,e),void l.ensureHeroDefaultWeaponSpriteFrame((function(){
                                return l.flushSpriteLoadedCallbacks(u)
                            }),a);
                            l.battleWeaponSpriteFrames.set(p.id,o),l.flushSpriteLoadedCallbacks(u)
                        }
                    })))
                }
            }else this.ensureHeroDefaultWeaponSpriteFrame(e,a)
        }
    }
    ensureWeaponSkillProjectileWukongHighSpriteFrame(e) {
        var a=this;
        if(!this.disposed)if(this.weaponSkillProjectileWukongHighSpriteFrame)e();
        else{
            var o="weaponSkillProjectileWukongHighSpriteFrame";
            this.addSpriteLoadedCallback(o,e),this.weaponSkillProjectileWukongHighLoading||(this.weaponSkillProjectileWukongHighLoading=!0,t.loadSpriteFrame("textures/ui/icons/wk_1/spriteFrame",(function(e,t){
                if(!a.disposed)return a.weaponSkillProjectileWukongHighLoading=!1,!e&&t?(a.weaponSkillProjectileWukongHighSpriteFrame=t,void a.flushSpriteLoadedCallbacks(o)):a.heroDefaultWukongWeaponSpriteFrame?(a.weaponSkillProjectileWukongHighSpriteFrame=a.heroDefaultWukongWeaponSpriteFrame,void a.flushSpriteLoadedCallbacks(o)):void a.ensureWeaponSpriteFrame("wukong",(function(){
                    a.weaponSkillProjectileWukongHighSpriteFrame=a.heroDefaultWukongWeaponSpriteFrame,a.flushSpriteLoadedCallbacks(o)
                }),"textures/ui/icons/default_1/spriteFrame","weapon skill projectile fallback sprite")
            })))
        }
    }
    ensureWeaponSpriteFrame(e,a,o,i) {
        var n=this;
        if(!this.disposed){
            var r=h[e];
            if(this[r.frameKey])a();
            else if(this.addSpriteLoadedCallback(r.frameKey,a),!this[r.loadingKey]){
                this[r.loadingKey]=!0;
                var l=null!=o?o:r.path,p=null!=i?i:r.label;
                t.loadSpriteFrame(l,(function(e,a){
                    if(!n.disposed){
                        if(n[r.loadingKey]=!1,e||!a)return console.warn("[BattleHeroDefaultWeaponAssets] Failed to load "+p+": "+l,e),void n.spriteLoadedCallbacks.delete(r.frameKey);
                        n[r.frameKey]=a,n.flushSpriteLoadedCallbacks(r.frameKey)
                    }
                }))
            }
        }
    }
    getHeroWeaponAssetKey(e) {
        var a;
        return e&&null!=(a=d[e])?a:"spear"
    }
    addSpriteLoadedCallback(e,a) {
        var o,t=null!=(o=this.spriteLoadedCallbacks.get(e))?o:[];
        t.push(a),this.spriteLoadedCallbacks.set(e,t)
    }
    flushSpriteLoadedCallbacks(e) {
        var o;
        if(!this.disposed){
            var t=null!=(o=this.spriteLoadedCallbacks.get(e))?o:[];
            this.spriteLoadedCallbacks.delete(e);
            for(var i,n=a(t); !(i=n()).done;
            ){
                (0,i.value)()
            }
        }
    }
}

const e = BattleHeroDefaultWeaponAssets;

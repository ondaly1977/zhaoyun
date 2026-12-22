// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleAttackEffectAssets.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, SpriteFrame, Rect, Size } from 'cc';
import { ResourceLoadCache } from './ResourceLoadCache';

const t = createForOfIteratorHelperLoose;
const r = cclegacy;
const i = SpriteFrame;
const a = Rect;
const s = Size;
const o = ResourceLoadCache;

export class BattleAttackEffectAssets {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.spearThrustHitFrames=[],this.weaponArcSwingFrames=[],this.heroDiWeaponOrbitCircleSpriteFrame=null,this.yanwangTalismanProjectileFrames=[],this.mengpoSoupProjectileFrames=[],this.mamianGhostFireProjectileFrames=[],this.niutouHellfireProjectileFrames=[],this.changeMoonProjectileFrames=[],this.niumaKeyboardProjectileFrames=[],this.wangpoWatermelonProjectileFrames=[],this.spearThrustHitLoading=!1,this.weaponArcSwingLoading=!1,this.heroDiWeaponOrbitCircleLoading=!1,this.yanwangTalismanProjectileLoading=!1,this.mengpoSoupProjectileLoading=!1,this.mamianGhostFireProjectileLoading=!1,this.niutouHellfireProjectileLoading=!1,this.changeMoonProjectileLoading=!1,this.niumaKeyboardProjectileLoading=!1,this.wangpoWatermelonProjectileLoading=!1,this.spriteLoadedCallbacks=new Map,this.disposed=!1
    }
    dispose() {
        this.disposed=!0,this.spriteLoadedCallbacks.clear()
    }
    ensureSpearThrustHitFrames(e) {
        this.ensureSequenceFrames("spear thrust hit frames","textures/battle/effects/spear01/spriteFrame","spearThrustHitFrames","spearThrustHitLoading",1,1,e)
    }
    ensureWeaponArcSwingFrames(e) {
        this.ensureSequenceFrames("weapon arc swing frames","textures/battle/effects/round01/spriteFrame","weaponArcSwingFrames","weaponArcSwingLoading",3,3,e)
    }
    ensureHeroDiWeaponOrbitCircleSpriteFrame(e) {
        this.ensureSpriteFrame("hero di weapon orbit circle sprite","textures/battle/effects/circle01/spriteFrame",e)
    }
    ensureYanwangTalismanProjectileFrames(e) {
        this.ensureSequenceFrames("Yanwang talisman projectile frames","textures/battle/effects/fuzhou_talisman3/spriteFrame","yanwangTalismanProjectileFrames","yanwangTalismanProjectileLoading",1,1,e)
    }
    ensureMengpoSoupProjectileFrames(e) {
        this.ensureSequenceFrames("Mengpo soup projectile frames","textures/battle/effects/mpzidan/spriteFrame","mengpoSoupProjectileFrames","mengpoSoupProjectileLoading",1,1,e)
    }
    ensureMamianGhostFireProjectileFrames(e) {
        this.ensureSequenceFrames("Mamian ghost fire projectile frames","textures/battle/effects/mmzidan01/spriteFrame","mamianGhostFireProjectileFrames","mamianGhostFireProjectileLoading",1,1,e)
    }
    ensureNiutouHellfireProjectileFrames(e) {
        this.ensureSequenceFrames("Niutou hellfire projectile frames","textures/battle/effects/ntzidan01/spriteFrame","niutouHellfireProjectileFrames","niutouHellfireProjectileLoading",1,1,e)
    }
    ensureChangeMoonProjectileFrames(e) {
        this.ensureSequenceFrames("Change moon projectile frames","textures/battle/effects/ce_02/spriteFrame","changeMoonProjectileFrames","changeMoonProjectileLoading",1,1,e)
    }
    ensureNiumaKeyboardProjectileFrames(e) {
        this.ensureSequenceFrames("Niuma keyboard projectile frames","textures/ui/icons/nm_05_1/spriteFrame","niumaKeyboardProjectileFrames","niumaKeyboardProjectileLoading",1,1,e)
    }
    ensureWangpoWatermelonProjectileFrames(e) {
        this.ensureSequenceFrames("Wangpo watermelon projectile frames","textures/battle/effects/watermelon/spriteFrame","wangpoWatermelonProjectileFrames","wangpoWatermelonProjectileLoading",1,1,e)
    }
    ensureSequenceFrames(e,t,r,i,a,s,n) {
        var l=this;
        this.disposed||(this[r].length>0?n():(this.addSpriteLoadedCallback(r,n),this[i]||(this[i]=!0,o.loadSpriteFrame(t,(function(o,n){
            if(!l.disposed){
                if(l[i]=!1,o||!n)return console.warn("[BattleAttackEffectAssets] Failed to load "+e+": "+t,o),void l.spriteLoadedCallbacks.delete(r);
                l[r]=l.createFullGridSequenceFrames(n,a,s),l.flushSpriteLoadedCallbacks(r)
            }
        })))))
    }
    ensureSpriteFrame(e,t,r) {
        var i=this;
        if(!this.disposed)if(this.heroDiWeaponOrbitCircleSpriteFrame)r();
        else{
            var a="heroDiWeaponOrbitCircleSpriteFrame";
            this.addSpriteLoadedCallback(a,r),this.heroDiWeaponOrbitCircleLoading||(this.heroDiWeaponOrbitCircleLoading=!0,o.loadSpriteFrame(t,(function(r,s){
                if(!i.disposed){
                    if(i.heroDiWeaponOrbitCircleLoading=!1,r||!s)return console.warn("[BattleAttackEffectAssets] Failed to load "+e+": "+t,r),void i.spriteLoadedCallbacks.delete(a);
                    i.heroDiWeaponOrbitCircleSpriteFrame=s,i.flushSpriteLoadedCallbacks(a)
                }
            })))
        }
    }
    addSpriteLoadedCallback(e,t) {
        var r,i=null!=(r=this.spriteLoadedCallbacks.get(e))?r:[];
        i.push(t),this.spriteLoadedCallbacks.set(e,i)
    }
    flushSpriteLoadedCallbacks(e) {
        var r;
        if(!this.disposed){
            var i=null!=(r=this.spriteLoadedCallbacks.get(e))?r:[];
            this.spriteLoadedCallbacks.delete(e);
            for(var a,s=t(i); !(a=s()).done;
            ){
                (0,a.value)()
            }
        }
    }
    createFullGridSequenceFrames(e,t,r) {
        var o,n,l=[];
        if(t<=0||r<=0)return l;
        for(var c=((null==(o=e.texture)?void 0:o.width)||e.originalSize.width||e.rect.width)/t,u=((null==(n=e.texture)?void 0:n.height)||e.originalSize.height||e.rect.height)/r,m=0; m<r;
        m++)for(var d=0; d<t;
        d++){
            var p=new i;
            p.texture=e.texture,p.rect=new a(d*c,m*u,c,u),p.originalSize=new s(c,u),p.packable=!1,l.push(p)
        }return l
    }
}

const e = BattleAttackEffectAssets;

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHeroDefaultWeaponView.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Node, Vec3 } from 'cc';
import { HERO_DEFAULT_WEAPON_NODE, HERO_DEFAULT_WEAPON_IDLE_ANGLE, fitHeroDefaultWeaponNode, startHeroDefaultWeaponToyIdle, HERO_DEFAULT_WEAPON_X, HERO_DEFAULT_WEAPON_Y } from './BattleHeroComposeFrameView';
import { TANGSENG_HERO_UNIT_ID } from './TangSengHero';

const t = cclegacy;
const i = Node;
const n = Vec3;
const s = HERO_DEFAULT_WEAPON_NODE;
const r = HERO_DEFAULT_WEAPON_IDLE_ANGLE;
const o = fitHeroDefaultWeaponNode;
const a = startHeroDefaultWeaponToyIdle;
const u = HERO_DEFAULT_WEAPON_X;
const d = HERO_DEFAULT_WEAPON_Y;
const l = TANGSENG_HERO_UNIT_ID;

export class BattleHeroDefaultWeaponView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.deps=e
    }
    ensure(e) {
        var t=this;
        if(!this.deps.isAlive())return null;
        var n=this.deps.getUnitNode(e.uid);
        if(null==n||!n.isValid||"hero_char"!==e.unitClass)return null;
        var u,d=this.deps.getHeroUnitId(e);
        if(d===l)return null==(u=n.getChildByName(s))||u.destroy(),null;
        var p=n.getChildByName(s);
        p||(p=new i(s),n.addChild(p)),p.setPosition(this.getBasePosition(0)),p.setRotationFromEuler(0,0,r),p.setSiblingIndex(Math.max(0,this.deps.getNodeChildCount(n)-1));
        var h=this.deps.getWeaponId(e),f=this.deps.getSpriteFrame(d,h);
        return f?(o(p,f,(function(e,i,n){
            return t.deps.ensureTransform(e,i,n)
        })),a(p,d,h)):this.deps.ensureSpriteFrame(d,h,(function(){
            t.deps.isAlive()&&t.ensure(e)
        })),p
    }
    restartIdle(e) {
        if(this.deps.isAlive()){
            var t=this.deps.getUnitNode(e.uid),i=null==t?void 0:t.getChildByName(s);
            this.deps.getHeroUnitId(e)!==l?null!=i&&i.isValid&&a(i,this.deps.getHeroUnitId(e),this.deps.getWeaponId(e)):null==i||i.destroy()
        }
    }
    getBasePosition(e) {
        return new n(u,d,e)
    }
}

const e = BattleHeroDefaultWeaponView;

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleEnemyHpBarView.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Vec3, Sprite, Node, Label, Color, UITransform, instantiate, Tween, tween } from 'cc';
import { BattleNodePool } from './BattleNodePool';

const t = cclegacy;
const i = Vec3;
const n = Sprite;
const a = Node;
const r = Label;
const l = Color;
const s = UITransform;
const o = instantiate;
const p = Tween;
const h = tween;
const u = BattleNodePool;

var d = 172;
var m = 16;
var S = 76;
var c = "EnemyHpBar";
var g = "EnemyHpShield";
var f = "EnemyHpText";
var H = 36;
var v = 32;
var M = new Set(["精","妖","鬼","boss"]);

export const ENEMY_HP_BAR_WIDTH = 172;

export const ENEMY_HP_BAR_HEIGHT = 16;

export const ENEMY_HP_BAR_Y = 76;

export const BOSS_HP_TEXT_HEIGHT = 36;

export const BOSS_HP_TEXT_Y = 32;

export class BattleEnemyHpBarView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e,t,i,n,a,r,l) {
        this.pool=new u,this.hpBarStates=new WeakMap,this.ensureTransform=e,this.getChild=t,this.blackSpriteFrame=i,this.redSpriteFrame=n,this.shieldSpriteFrame=a,this.whiteSpriteFrame=r,this.enemyHpBarPrefab=l
    }
    create(e) {
        var t,s,o=this,p=this.pool.acquire(c,(function(){
            return o.createHpBarInstance()
        }));
        p.name="EnemyHpBar",this.ensureTransform(p,d,m),p.setPosition(new i(0,S,0));
        var h=this.isBossUnit(e),u=h?1:.5;
        p.setScale(new i(u,u,1));
        var M=this.ensureSpriteNode(p,"EnemyHpBlack",0).getComponent(n);
        M.spriteFrame=this.blackSpriteFrame(),M.sizeMode=n.SizeMode.CUSTOM;
        var C=this.ensureSpriteNode(p,"EnemyHpWhite",1),F=C.getComponent(n);
        F.spriteFrame=this.whiteSpriteFrame(),this.syncWhiteSpriteNodeSize(C,F.spriteFrame),this.setupFilledHpSprite(F,1);
        var B=this.ensureSpriteNode(p,"EnemyHpRed",2).getComponent(n);
        B.spriteFrame=this.redSpriteFrame(),this.setupFilledHpSprite(B,1);
        var E=this.ensureSpriteNode(p,g,3),y=E.getComponent(n);
        y.spriteFrame=this.shieldSpriteFrame(),this.setupFilledHpSprite(y,0),E.active=!1;
        var R=null!=(t=this.getChild(p,f))?t:new a(f);
        R.parent||p.addChild(R),R.setSiblingIndex(4),this.ensureTransform(R,192,h?H:48),R.setPosition(new i(0,h?v:40,0));
        var T=null!=(s=R.getComponent(r))?s:R.addComponent(r),x=h?.5:1;
        return T.fontSize=Math.max(1,Math.floor(40*x)),T.lineHeight=Math.max(1,Math.floor(44*x)),T.color=new l(255,246,214,255),T.horizontalAlign=r.HorizontalAlign.CENTER,T.verticalAlign=r.VerticalAlign.CENTER,T.enableOutline=!0,T.outlineColor=new l(0,0,0,255),T.outlineWidth=Math.max(1,Math.floor(3*x)),this.update(p,e),p
    }
    release(e) {
        null!=e&&e.isValid&&(this.hpBarStates.delete(e),this.pool.release(c,e))
    }
    clear() {
        this.pool.clear()
    }
    update(e,t) {
        var i,a,l,o,p,h,u,S=Math.max(1,t.maxHp||t.hp||1),c=Math.max(0,Math.min(1,t.hp/S)),H=Math.max(0,null!=(i=t.shieldHp)?i:0),v=this.hpBarStates.get(e),C=null!=(a=null==v?void 0:v.shieldHp)?a:0,F=H>0?Math.max(H,H>C?H:null!=(l=null==v?void 0:v.shieldMaxHp)?l:H):0,B=F>0?Math.max(0,Math.min(1,H/F)):0,E=!!v&&v.maxHp===S&&t.hp<v.hp&&c<v.ratio,y=this.getChild(e,"EnemyHpWhite"),R=null==y?void 0:y.getComponent(n);
        R&&(R.spriteFrame=this.whiteSpriteFrame(),y&&this.syncWhiteSpriteNodeSize(y,R.spriteFrame),this.setupFilledHpSprite(R,R.fillRange),this.updateWhiteLagSprite(R,E,null!=(u=null==v?void 0:v.ratio)?u:c,c));
        var T=this.getChild(e,"EnemyHpRed");
        null==T||null==(o=T.getComponent(s))||o.setContentSize(d,m);
        var x=null==T?void 0:T.getComponent(n);
        x&&(x.spriteFrame=this.redSpriteFrame(),this.setupFilledHpSprite(x,c));
        var w=this.getChild(e,g);
        null==w||null==(p=w.getComponent(s))||p.setContentSize(d,m);
        var _,b=null==w?void 0:w.getComponent(n);
        b&&(b.spriteFrame=this.shieldSpriteFrame(),this.setupFilledHpSprite(b,b.fillRange),this.updateShieldSprite(w,b,H>0,null!=(_=null==v?void 0:v.shieldRatio)?_:B,B));
        this.hpBarStates.set(e,{
            ratio:c,hp:t.hp,maxHp:S,shieldHp:H,shieldMaxHp:F,shieldRatio:B
        });
        var N=this.getChild(e,f);
        if(N){
            var z=(null!=(h=t.monsterLabel)?h:"").toLowerCase(),P="monster_boss_001"===t.configId||M.has(z)||"boss"===z||t.configId.toLowerCase().includes("boss");
            N.active=P;
            var I=N.getComponent(r);
            I&&P&&(I.string=""+Math.max(0,Math.ceil(t.hp)))
        }
    }
    isBossUnit(e) {
        return"boss"===e.monsterLabel||"monster_boss_001"===e.configId
    }
    createHpBarInstance() {
        return this.enemyHpBarPrefab()?o(this.enemyHpBarPrefab()):new a("EnemyHpBar")
    }
    ensureSpriteNode(e,t,r) {
        var l,s=null!=(l=this.getChild(e,t))?l:new a(t);
        return s.parent||e.addChild(s),s.setSiblingIndex(r),s.setPosition(i.ZERO),this.ensureTransform(s,d,m),null!=s.getComponent(n)||s.addComponent(n),s
    }
    setupFilledHpSprite(e,t) {
        e.sizeMode=n.SizeMode.CUSTOM,e.type=n.Type.FILLED,e.fillType=n.FillType.HORIZONTAL,e.fillStart=0,e.fillRange=Math.max(0,Math.min(1,t))
    }
    syncWhiteSpriteNodeSize(e,t) {
        var n,a,r,l,s=null!=(n=null==t?void 0:t.rect.width)?n:d,o=null!=(a=null==t?void 0:t.rect.height)?a:m,p=null!=(r=null==t?void 0:t.originalSize.width)?r:s,h=null!=(l=null==t?void 0:t.originalSize.height)?l:o,u=p>0?s/p:1,S=h>0?o/h:1;
        this.ensureTransform(e,d*u,m*S),e.setPosition(i.ZERO)
    }
    updateWhiteLagSprite(e,t,i,n) {
        p.stopAllByTarget(e),t?(e.fillRange=Math.max(e.fillRange,i,n),h(e).delay(.08).to(.46,{
            fillRange:n
        },{
            easing:"quadOut"
        }).start()):e.fillRange=n
    }
    updateShieldSprite(e,t,i,n,a) {
        if(p.stopAllByTarget(t),!i||!t.spriteFrame)return e.active=!1,void(t.fillRange=0);
        e.active=!0;
        var r=Math.max(0,Math.min(1,a));
        if(r<n)return t.fillRange=Math.max(t.fillRange,n,r),void h(t).to(.16,{
            fillRange:r
        },{
            easing:"quadOut"
        }).start();
        t.fillRange=r
    }
}

const e = BattleEnemyHpBarView;

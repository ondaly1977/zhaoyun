// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleEnemyUnitView.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Node, Vec3, Sprite, UITransform } from 'cc';
import { applySpriteFrameFullCanvas } from './SpriteFrameFit';
import { HUAGUOSHAN_MONSTER_LABEL_PREFIX } from './BattleModeConstants';

const t = cclegacy;
const n = Node;
const s = Vec3;
const i = Sprite;
const o = UITransform;
const r = applySpriteFrameFullCanvas;
const a = HUAGUOSHAN_MONSTER_LABEL_PREFIX;

var d = "EnemyShadow";
var u = "EnemySprite";
var l = 40;
var h = 70;
var m = {enemy_00:h,"怪":h,"精":h,"妖":91,"鬼":h,"魈":h,boss:44};

export const ENEMY_SHADOW_NODE = "EnemyShadow";

export const ENEMY_SPRITE_NODE = "EnemySprite";

export const BOSS_HP_BAR_TOP_PADDING = 10;

export const BOSS_MONSTER_APPEAR_Y_OFFSET = -2;

export class BattleEnemyUnitView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.deps=e
    }
    createShadowNode() {
        var e=new n(d);
        return this.resetShadowNode(e),e
    }
    resetShadowNode(e) {
        this.deps.ensureTransform(e,54,18),e.setPosition(new s(0,6,0)),e.setScale(s.ONE),e.setRotationFromEuler(0,0,0);
        var t=this.deps.getUnitShadowSpriteFrame();
        if(t){
            var n,o=null!=(n=e.getComponent(i))?n:e.addComponent(i);
            o.spriteFrame=t,o.sizeMode=i.SizeMode.CUSTOM
        }else this.deps.ensureUnitShadowSpriteFrame()
    }
    createRockRoot(e,t) {
        var i=new n("EnemyRockRoot");
        return this.deps.ensureTransform(i,e,e),i.setPosition(new s(0,t?0:this.getRockRootY(e),0)),i
    }
    createVisualNode(e,t) {
        var i,r,d=new n("EnemyVisual"),u=null!=(i=d.getComponent(o))?i:d.addComponent(o),l=this.getVisualSize(null==t?void 0:t.monsterLabel);
        if(this.deps.ensureTransform(d,l,l),this.isBossUnit(t)&&(u.setAnchorPoint(.5,0),d.setPosition(new s(0,0,0))),d.setScale(s.ONE),this.isBossUnit(t)){
            var h=this.deps.getBossPreviewCharSpriteFrames(null==t?void 0:t.bossCharAssetIds);
            return h.length>0&&this.createBossPreviewCharNodes(d,h),this.deps.ensureBossPreviewCharSpriteFrames(null==t?void 0:t.bossCharAssetIds),d
        }var m=this.deps.getEnemySpriteFrame(null==t?void 0:t.monsterLabel);
        return m?d.addChild(this.createSpriteNode(m,l,this.isBossUnit(t))):null!=t&&null!=(r=t.monsterLabel)&&r.startsWith(a)?this.deps.ensureEnemySpriteFrame(t.monsterLabel):(this.deps.ensureTransform(d,Math.min(e,l),Math.min(e,l)),this.deps.ensureEnemySpriteFrame(null==t?void 0:t.monsterLabel)),d
    }
    isBossUnit(e) {
        return"boss"===(null==e?void 0:e.monsterLabel)||"monster_boss_001"===(null==e?void 0:e.configId)
    }
    createSpriteNode(e,t,a) {
        var d=new n(u);
        this.deps.ensureTransform(d,e.originalSize.width,e.originalSize.height);
        var l,h=t/Math.max(e.originalSize.width,e.originalSize.height,1);
        (d.setScale(new s(h,h,1)),a)&&((null!=(l=d.getComponent(o))?l:d.addComponent(o)).setAnchorPoint(.5,0),d.setPosition(new s(0,0,0)));
        var m=d.addComponent(i);
        return r(m,e),d
    }
    createBossPreviewCharNodes(e,t) {
        var o=this,a=t.length,d=a*l+24*Math.max(0,a-1);
        this.deps.ensureTransform(e,l,d),t.forEach((function(t,a){
            var h=new n(0===a?u:u+"_"+(a+1));
            o.deps.ensureTransform(h,l,l);
            var m=d-20;
            h.setPosition(new s(0,m-64*a,0));
            var p=h.addComponent(i);
            r(p,t),e.addChild(h)
        }))
    }
    getVisualSize(e) {
        var t;
        return void 0===e&&(e="怪"),"boss"===e?m.boss:null!=(t=m[e])?t:m["怪"]
    }
    getRockRootY(e) {
        return e/2
    }
}

const e = BattleEnemyUnitView;

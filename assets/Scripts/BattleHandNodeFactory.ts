// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHandNodeFactory.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Vec3, Node, UITransform, Sprite, UIOpacity, Tween, tween, Label, Color } from 'cc';
import { BattleHandRules } from './BattleHandRules';
import { getNodeChildCount } from './NodeChildren';
import { ResourceLoadCache } from './ResourceLoadCache';
import { applySpriteFrameFullCanvas } from './SpriteFrameFit';
import { parseHuaguoshanPlayerUnitConfigId, HUAGUOSHAN_PLAYER_UNIT_MAX_LEVEL } from './HuaguoshanPlayerUnitScaling';

const t = cclegacy;
const n = Vec3;
const i = Node;
const o = UITransform;
const a = Sprite;
const r = UIOpacity;
const d = Tween;
const s = tween;
const l = Label;
const h = Color;
const c = BattleHandRules;
const u = getNodeChildCount;
const p = ResourceLoadCache;
const S = applySpriteFrameFullCanvas;
const w = parseHuaguoshanPlayerUnitConfigId;
const C = HUAGUOSHAN_PLAYER_UNIT_MAX_LEVEL;

var g = {iconPrefix:"HandUnitIcon",sprite:"HandUnitSprite",body:"HandUnitBody",fullCanvasSprite:"HandUnitFullCanvasSprite",bowReadyArrow:"HandBowReadyArrow"};
var m = "textures/battle/board/tile_shadow/spriteFrame";
var v = new n(.99,1.045,1);
var U = new n(1.015,.94,1);
var f = 1.44;
var y = new n(.99,1.045,1);
var H = new n(1.01,.985,1);
var F = "hgs_tangseng_1";
var B = "hgs_tangseng_2";

export const BattleHandNodeNames = {iconPrefix:"HandUnitIcon",sprite:"HandUnitSprite",body:"HandUnitBody",fullCanvasSprite:"HandUnitFullCanvasSprite",bowReadyArrow:"HandBowReadyArrow"};

export class BattleHandNodeFactory {
    [key: string]: any;
    static [key: string]: any;
    static createIconNode(e,t,r,d,s,l) {
        var h,p,S=new i(g.iconPrefix+"_"+r+"_"+e.id),w=c.isHeroCharUnit(e)?70:46,C=Math.min(1,w/e.sourceWidth,w/e.sourceHeight),m=e.sourceWidth*C,v=e.sourceHeight*C,U=this.getUnitVisualScale(e),f=m*U,y=v*U,H=null!=(h=null==d?void 0:d.width)?h:86,F=null!=(p=null==d?void 0:d.height)?p:86,B=S.addComponent(o);
        B.setContentSize(H,F),B.setAnchorPoint(.5,.5),c.shouldShowUnitShadow(e)&&S.addChild(this.createHandUnitShadowNode());
        var BattleHandNodeFactory=new i(g.sprite),z=BattleHandNodeFactory.addComponent(o);
        z.setContentSize(m,v),z.setAnchorPoint(.5,.5),c.isShoveUnit(e)&&BattleHandNodeFactory.setPosition(new n(0,4,0)),S.addChild(BattleHandNodeFactory);
        var N=new i(g.body),A=N.addComponent(o);
        if(A.setContentSize(m,v),A.setAnchorPoint(.5,.5),BattleHandNodeFactory.addChild(N),c.isHeroCharUnit(e)){
            var b=this.createFullCanvasSpriteNode(t,f,y);
            b.setPosition(this.getUnitVisualOffset(e)),N.addChild(b)
        }else{
            var O=N.addComponent(a);
            O.spriteFrame=t,O.sizeMode=a.SizeMode.CUSTOM
        }if("bow"===e.type){
            var R=this.createBowReadyArrowNode(v,s,l);
            BattleHandNodeFactory.addChild(R),R.setSiblingIndex(Math.max(0,u(BattleHandNodeFactory)-1))
        }return c.isCombatUnit(e)&&!c.isHeroCharUnit(e)&&(BattleHandNodeFactory.setRotationFromEuler(0,0,0),this.playHandCombatBreath(N)),c.isHeroCharUnit(e)&&this.setupSleepingHeroChar(N),this.addLevelBadge(S,e),S
    }
    static getUnitVisualScale(e) {
        return e.type===F?1.2:e.type===B?.6:1
    }
    static getUnitVisualOffset(e) {
        return e.type===F?new n(0,12,0):e.type===B?new n(0,-10,0):n.ZERO
    }
    static createFullCanvasSpriteNode(e,t,n) {
        var r=new i(g.fullCanvasSprite),d=r.addComponent(o);
        d.setContentSize(t,n),d.setAnchorPoint(.5,.5);
        var s=r.addComponent(a);
        return S(s,e),d.setContentSize(t,n),r
    }
    static createHandUnitShadowNode() {
        var e=new i("HandUnitShadow"),t=e.addComponent(o);
        t.setContentSize(44,16),t.setAnchorPoint(.5,.5),e.setPosition(new n(0,-24,0));
        var d=e.addComponent(a);
        return d.sizeMode=a.SizeMode.CUSTOM,e.addComponent(r).opacity=160,this.handUnitShadowSpriteFrame?(d.spriteFrame=this.handUnitShadowSpriteFrame,e):(this.ensureHandUnitShadowSpriteFrame((function(e){
            d.isValid&&(d.spriteFrame=e)
        })),e)
    }
    static ensureHandUnitShadowSpriteFrame(e) {
        var t=this;
        this.handUnitShadowSpriteFrame?null==e||e(this.handUnitShadowSpriteFrame):(e&&this.handUnitShadowCallbacks.push(e),this.handUnitShadowLoading||(this.handUnitShadowLoading=!0,p.loadSpriteFrame(m,(function(e,n){
            if(t.handUnitShadowLoading=!1,e||!n)return console.warn("[BattleHandNodeFactory] Failed to load hand unit shadow sprite: "+m,e),void(t.handUnitShadowCallbacks.length=0);
            t.handUnitShadowSpriteFrame=n,t.handUnitShadowCallbacks.splice(0).forEach((function(e){
                return e(n)
            }))
        }))))
    }
    static createBowReadyArrowNode(e,t,r) {
        var d=new i(g.bowReadyArrow),s=d.addComponent(o);
        if(s.setContentSize(12,43),s.setAnchorPoint(.5,.5),d.setPosition(new n(0,-e/2+23,0)),t){
            var l=d.addComponent(a);
            l.spriteFrame=t,l.sizeMode=a.SizeMode.CUSTOM
        }else r();
        return d
    }
    static setupSleepingHeroChar(e) {
        this.playBottomPinnedSleepBreath(e)
    }
    static playHandCombatBreath(e) {
        d.stopAllByTarget(e),e.setScale(n.ONE);
        var t=e.scale.clone(),i=e.position.clone();
        s(e).repeatForever(s(e).to(1.25,{
            position:this.getBottomPinnedPosition(e,i,t,y),scale:y
        },{
            easing:"sineInOut"
        }).to(1.15,{
            position:this.getBottomPinnedPosition(e,i,t,H),scale:H
        },{
            easing:"sineInOut"
        }).to(.8,{
            position:i,scale:t
        },{
            easing:"sineInOut"
        })).start()
    }
    static playBottomPinnedSleepBreath(e,t) {
        void 0===t&&(t=0),d.stopAllByTarget(e);
        var i=e.scale.clone(),o=e.position.clone(),a=new n(i.x*v.x,i.y*v.y,i.z*v.z),r=new n(i.x*U.x,i.y*U.y,i.z*U.z);
        s(e).delay(t).repeatForever(s(e).to(f,{
            position:this.getBottomPinnedPosition(e,o,i,a),scale:a
        },{
            easing:"sineInOut"
        }).to(f,{
            position:this.getBottomPinnedPosition(e,o,i,r),scale:r
        },{
            easing:"sineInOut"
        }).to(f,{
            position:o,scale:i
        },{
            easing:"sineInOut"
        })).start()
    }
    static getBottomPinnedPosition(e,t,i,a) {
        var r=e.getComponent(o);
        return r?new n(t.x,t.y+r.anchorY*r.contentSize.height*(a.y-i.y),t.z):t
    }
    static addLevelBadge(e,t) {
        if(!(t.level<=1)&&c.canUpgrade(t)){
            var a=new i("LevelBadge");
            a.addComponent(o).setContentSize(40,38);
            var r=a.addComponent(l);
            r.string=""+t.level,r.fontSize=36,r.lineHeight=38,r.color=t.level>=this.getMaxLevel(t)?new h(255,152,34,255):new h(255,255,255,255),r.horizontalAlign=l.HorizontalAlign.CENTER,r.verticalAlign=l.VerticalAlign.CENTER,r.enableOutline=!0,r.outlineColor=new h(0,0,0,255),r.outlineWidth=3,a.setPosition(new n(24,24,0)),e.addChild(a)
        }
    }
    static getMaxLevel(e) {
        return w(e.id)?C:5
    }
}

const e = BattleHandNodeFactory;

BattleHandNodeFactory.handUnitShadowSpriteFrame=null,BattleHandNodeFactory.handUnitShadowLoading=!1,BattleHandNodeFactory.handUnitShadowCallbacks=[]

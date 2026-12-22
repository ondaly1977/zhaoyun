// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHeroComposeFrameView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy, Vec3, Sprite, Tween, tween, Node, Label, Color, UIOpacity, isValid } from 'cc';
import { safeOff, getNodeChildCount } from './NodeChildren';
import { normalizeBattleWeaponId } from './BattleWeaponCatalog';
import { PLAYER_UNIT_PIVOT_NODE, PLAYER_UNIT_SPRITE_NODE, PLAYER_UNIT_FULL_CANVAS_SPRITE_NODE } from './BattlePlayerUnitVisualView';
import { NIUMA_HERO_UNIT_ID, NIUMA_EXCLUSIVE_WEAPON_ID } from './NiumaHero';
import { TANGSENG_HERO_UNIT_ID } from './TangSengHero';
import { HERO_COMPOSE_MAINLINE_MAX_LEVEL } from './BattleHeroComposeExpTracker';

const t = createForOfIteratorHelperLoose;
const i = extendsHelper;
const n = cclegacy;
const o = Vec3;
const r = Sprite;
const a = Tween;
const s = tween;
const l = Node;
const u = Label;
const d = Color;
const p = UIOpacity;
const h = isValid;
const g = safeOff;
const c = getNodeChildCount;
const f = normalizeBattleWeaponId;
const m = PLAYER_UNIT_PIVOT_NODE;
const v = PLAYER_UNIT_SPRITE_NODE;
const y = PLAYER_UNIT_FULL_CANVAS_SPRITE_NODE;
const N = NIUMA_HERO_UNIT_ID;
const C = NIUMA_EXCLUSIVE_WEAPON_ID;
const w = TANGSENG_HERO_UNIT_ID;
const x = HERO_COMPOSE_MAINLINE_MAX_LEVEL;

var I = "HeroComposeInlineFrame";
var U = "HeroDefaultWeapon";
var _ = [{xRatio:-.38,yRatio:.18,size:25,rise:42,driftX:-8,delay:0},{xRatio:.38,yRatio:.2,size:27,rise:46,driftX:8,delay:.03},{xRatio:0,yRatio:.36,size:31,rise:52,driftX:0,delay:.06},{xRatio:-.14,yRatio:-.02,size:24,rise:40,driftX:-4,delay:.09},{xRatio:.16,yRatio:-.04,size:24,rise:40,driftX:4,delay:.12}];
var A = "HeroComposeLevelBadge";
var E = 96;
var L = 128;
var F = -18;
var M = -28;
var O = 45;

function H(e){return"hero_wukong"===e||"hero_di_bajie"===e||"hero_di_shaseng"===e}
function T(e){return"hero_tian_change"===e?.82:"hero_youming_yanwang"===e||"hero_youming_mengpo"===e||"hero_youming_mamian"===e||"hero_youming_niutou"===e?.5:"hero_niuma"===e?.72:"hero_wangpo"===e?.42:1}
function S(e,t){var i,n,o,r,a,s,l,u;return{width:Math.max(1,null!=(i=null!=(n=null==(o=e.originalSize)?void 0:o.width)?n:null==(r=e.rect)?void 0:r.width)?i:E),height:Math.max(1,null!=(a=null!=(s=null==(l=e.originalSize)?void 0:l.height)?s:null==(u=e.rect)?void 0:u.height)?a:L)}}
function z(e,t){var i=S(e),n=i.width,o=i.height;return Math.min(E/n,L/o)}
function P(e,t,i,n){var a,s=S(t),l=s.width,u=s.height,d=z(t);i(e,l,u).setAnchorPoint(.5,0),e.setScale(new o(d,d,1));var p=null!=(a=e.getComponent(r))?a:e.addComponent(r);p.spriteFrame=t,p.sizeMode=r.SizeMode.RAW}
function B(e,t,i){var n;if(e.isValid){var l=e.position.clone();a.stopAllByTarget(e),e.setPosition(l),e.setRotationFromEuler(0,0,O);var u=null==(n=e.getComponent(r))?void 0:n.spriteFrame;if(u){var d=z(u)*T(t)*(H(t)?.5:1);e.setScale(new o(d,d,1))}"hero_di_bajie"!==t?"hero_wukong"!==t?"hero_di_lijing"!==t?"hero_youming_yanwang"!==t?t!==N||i&&f(i)!==C?W(e,l):function(e,t){var i=e.scale.clone();e.setRotationFromEuler(0,0,0),s(e).repeatForever(s().to(.18,{position:new o(t.x+2,t.y-1,t.z),eulerAngles:new o(0,0,3),scale:new o(1.03*i.x,.97*i.y,i.z)},{easing:"quadOut"}).to(.14,{position:new o(t.x-1,t.y+1,t.z),eulerAngles:new o(0,0,-2),scale:i},{easing:"backOut"}).to(.96,{position:t,eulerAngles:new o(0,0,0),scale:i},{easing:"sineInOut"})).start()}(e,l):function(e,t){var i=e.scale.clone();e.setRotationFromEuler(0,0,-8),s(e).repeatForever(s().to(.5,{position:new o(t.x-8,t.y+15,t.z),eulerAngles:new o(0,0,-16),scale:new o(1.06*i.x,1.06*i.y,i.z)},{easing:"sineInOut"}).to(.46,{position:new o(t.x+4,t.y+23,t.z),eulerAngles:new o(0,0,8),scale:new o(.98*i.x,.98*i.y,i.z)},{easing:"sineInOut"}).to(.54,{position:new o(t.x+10,t.y+11,t.z),eulerAngles:new o(0,0,15),scale:new o(1.04*i.x,1.04*i.y,i.z)},{easing:"sineInOut"}).to(.58,{position:t,eulerAngles:new o(0,0,-8),scale:i},{easing:"sineInOut"})).start()}(e,l):function(e,t){s(e).repeatForever(s().to(.42,{position:new o(t.x-2,t.y+3,t.z),eulerAngles:new o(0,0,O-8),scale:new o(.96*e.scale.x,1.04*e.scale.y,e.scale.z)},{easing:"sineInOut"}).to(.16,{position:new o(t.x-8,t.y+1,t.z),eulerAngles:new o(0,0,O-12),scale:new o(.88*e.scale.x,1.1*e.scale.y,e.scale.z)},{easing:"quadOut"}).to(.2,{position:new o(t.x+3,t.y+5,t.z),eulerAngles:new o(0,0,O+6),scale:e.scale},{easing:"backOut"}).to(.7,{position:t,eulerAngles:new o(0,0,O),scale:e.scale},{easing:"sineInOut"})).start()}(e,l):function(e,t){s(e).repeatForever(s().to(.32,{position:new o(t.x-4,t.y+6,t.z),eulerAngles:new o(0,0,O-32)},{easing:"quadOut"}).to(.2,{position:new o(t.x+5,t.y-2,t.z),eulerAngles:new o(0,0,O+34)},{easing:"quadInOut"}).to(.42,{position:t,eulerAngles:new o(0,0,O+405)},{easing:"sineInOut"}).to(.86,{position:t,eulerAngles:new o(0,0,O)},{easing:"sineInOut"})).start()}(e,l):function(e,t){s(e).repeatForever(s().to(.56,{position:new o(t.x-7,t.y+8,t.z),eulerAngles:new o(0,0,O-38)},{easing:"quadOut"}).to(.18,{position:new o(t.x+5,t.y-5,t.z),eulerAngles:new o(0,0,O+26)},{easing:"quadIn"}).to(.12,{position:new o(t.x+1,t.y+1,t.z),eulerAngles:new o(0,0,O+14)},{easing:"backOut"}).to(.92,{position:t,eulerAngles:new o(0,0,O)},{easing:"sineInOut"})).start()}(e,l)}}
function W(e,t){s(e).repeatForever(s().to(.45,{position:new o(t.x-3,t.y+2,t.z),eulerAngles:new o(0,0,O-10)},{easing:"sineInOut"}).to(.18,{position:new o(t.x+8,t.y+2,t.z)},{easing:"quadIn"}).to(.24,{position:new o(t.x-4,t.y+4,t.z),eulerAngles:new o(0,0,O+8)},{easing:"quadOut"}).to(.62,{position:t,eulerAngles:new o(0,0,O)},{easing:"sineInOut"})).start()}

export const HERO_DEFAULT_WEAPON_NODE = "HeroDefaultWeapon";

export const HERO_DEFAULT_WEAPON_MAX_WIDTH = 96;

export const HERO_DEFAULT_WEAPON_HEIGHT = 128;

export const HERO_DEFAULT_WEAPON_X = -18;

export const HERO_DEFAULT_WEAPON_Y = -28;

export const HERO_DEFAULT_WEAPON_IDLE_ANGLE = 45;

export class BattleHeroComposeFrameView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.lastGroups=[],this.heroWordJumpOrigins=new WeakMap,this.deps=e
    }
    clear() {
        for(var e,i=t(this.lastGroups); !(e=i()).done;
        ){
            var n=e.value;
            this.clearGroup(n)
        }this.lastGroups=[]
    }
    getComposeTextNodeForUnitUid(e) {
        var t,i,n,o=this.lastGroups.find((function(t){
            return t.unitUids.includes(e)
        }));
        return o&&null!=(t=this.deps.getPresentationLayer())&&t.isValid&&null!=(i=null==(n=this.deps.getPresentationLayer())?void 0:n.getChildByName("HeroComposeText_"+o.groupId))?i:null
    }
    render(e) {
        for(var n,o=new Set(this.lastGroups.map((function(e){
            return e.groupId
        }))),r=new Map(this.lastGroups.map((function(e){
            var t; return[e.groupId,Math.max(1,Math.floor(null!=(t=e.level)?t:1))]
        }))),a=e.map((function(e){
            var t,n;
            return{
                groupId:e.groupId,unitUids:[].concat(e.unitUids),cells:e.cells.map((function(e){
                    return i({

                    },e)
                })),frame:e.frame,heroUnitId:e.heroUnitId,weaponId:null!=(t=e.weaponId)?t:null,level:Math.max(1,Math.floor(null!=(n=e.level)?n:1))
            }
        })),s=new Set(a.map((function(e){
            return e.groupId
        }))),l=t(this.lastGroups);
        !(n=l()).done;
        ){
            var u=n.value;
            s.has(u.groupId)||this.clearGroup(u)
        }this.lastGroups=a;
        for(var d,p=t(this.lastGroups); !(d=p()).done;
        ){
            var h,g,c=d.value;
            this.clearInlineFrame(c),this.upsertFrame(c),this.upsertDefaultWeapon(c),this.upsertLevelBadge(c),o.has(c.groupId)?(null!=(h=c.level)?h:1)>(null!=(g=r.get(c.groupId))?g:1)&&this.playHeroLevelUpFeedback(c):(this.playComposeEffect(c),this.playComposeText(c))
        }
    }
    clearGroup(e) {
        this.stopHeroWordJumpForGroup(e);
        var i=this.deps.getUnitNode(e.unitUids[0]);
        this.destroyNode(null==i?void 0:i.getChildByName(U));
        for(var n,o=t(e.unitUids); !(n=o()).done;
        ){
            var r=n.value,a=this.deps.getUnitNode(r);
            this.destroyNode(null==a?void 0:a.getChildByName(I)),this.destroyNode(null==a?void 0:a.getChildByName(A))
        }this.clearFixedFrameNode(e),this.clearFixedLevelBadgeNode(e);
        var s=this.deps.getPresentationLayer();
        if(null!=s&&s.isValid){
            this.clearComposeEffectNodes(s,e),this.clearLevelUpArrowNodes(s,e);
            var l=s.getChildByName("HeroComposeText_"+e.groupId);
            this.destroyNode(l)
        }
    }
    clearInlineFrame(e) {
        for(var i,n=t(e.unitUids); !(i=n()).done;
        ){
            var o=i.value,r=this.deps.getUnitNode(o);
            this.destroyNode(null==r?void 0:r.getChildByName(I)),this.destroyNode(null==r?void 0:r.getChildByName(A))
        }
    }
    upsertFrame(e) {
        var t,i=this,n=this.deps.getLayout();
        if(n&&!(e.unitUids.length<2)){
            var o=null!=(t=this.deps.getFixedFrameLayer())?t:this.deps.getPresentationLayer();
            if(null!=o&&o.isValid){
                var a=this.getGroupFrameMetrics(e,n);
                if(a){
                    var s=o.getChildByName(this.getInlineFrameNodeName(e.groupId));
                    s?s.parent!==o&&s.setParent(o,!1):(s=new l(this.getInlineFrameNodeName(e.groupId)),o.addChild(s)),s.layer=o.layer,g(s,l.EventType.TOUCH_START),g(s,l.EventType.TOUCH_END),g(s,l.EventType.TOUCH_CANCEL),s.on(l.EventType.TOUCH_START,(function(e){
                        e.propagationStopped=!0
                    })),s.on(l.EventType.TOUCH_END,(function(t){
                        t.propagationStopped=!0,null==i.deps.onGroupTap||i.deps.onGroupTap(e.groupId,t)
                    })),s.on(l.EventType.TOUCH_CANCEL,(function(e){
                        e.propagationStopped=!0
                    })),this.deps.ensureTransform(s,a.width,a.height),s.setPosition(a.center),s.setSiblingIndex(Math.max(0,this.deps.getNodeChildCount(o)-1));
                    var u=this.deps.getFrameSpriteFrame(e.frame);
                    if(u){
                        var d,p=null!=(d=s.getComponent(r))?d:s.addComponent(r);
                        return p.sizeMode=r.SizeMode.CUSTOM,p.type=r.Type.SLICED,p.spriteFrame=u,void this.deps.ensureTransform(s,a.width,a.height)
                    }this.deps.ensureFrameSpriteFrame(e.frame,(function(){
                        return i.render(i.lastGroups)
                    }))
                }
            }
        }
    }
    upsertDefaultWeapon(e) {
        var t=this,i=this.deps.getUnitNode(e.unitUids[0]);
        if(null!=i&&i.isValid)if(e.heroUnitId!==w){
            var n=i.getChildByName(U);
            n||(n=new l(U),i.addChild(n),n.setRotationFromEuler(0,0,O)),n.setPosition(this.getDefaultWeaponBasePosition(e,n.position.z)),n.setSiblingIndex(Math.max(0,c(i)-1));
            var o=this.deps.getWeaponSpriteFrame(e.heroUnitId,e.weaponId);
            if(o)return P(n,o,this.deps.ensureTransform,e.heroUnitId),void B(n,e.heroUnitId,e.weaponId);
            this.deps.ensureWeaponSpriteFrame(e.heroUnitId,e.weaponId,(function(){
                return t.render(t.lastGroups)
            }))
        }else this.destroyNode(i.getChildByName(U))
    }
    getDefaultWeaponBasePosition(e,t) {
        return new o(F,M,t)
    }
    upsertLevelBadge(e) {
        var t,i,n,o=null!=(t=this.deps.getPresentationLayer())?t:this.deps.getFixedFrameLayer(),r=this.deps.getLayout(),a=r?this.getGroupLevelBadgePosition(e,r):this.getGroupAnchorPosition(e);
        if(null!=o&&o.isValid&&a){
            var s=o.getChildByName(this.getLevelBadgeNodeName(e.groupId));
            if(s)s.parent!==o&&s.setParent(o,!1);
            else{
                s=new l(this.getLevelBadgeNodeName(e.groupId)),this.deps.ensureTransform(s,40,38);
                var p=s.addComponent(u);
                p.fontSize=36,p.lineHeight=38,p.horizontalAlign=u.HorizontalAlign.CENTER,p.verticalAlign=u.VerticalAlign.CENTER,this.addLabelOutline(p,3,new d(0,0,0,255)),o.addChild(s)
            }s.layer=o.layer;
            var h=Math.max(1,Math.floor(null!=(i=e.level)?i:1)),g=null!=(n=s.getComponent(u))?n:s.addComponent(u);
            g.string=""+h,g.color=this.getLevelBadgeColor(h,e.maxLevel),s.setPosition(a),s.setSiblingIndex(Math.max(0,this.deps.getNodeChildCount(o)-1))
        }
    }
    clearFixedFrameNode(e) {
        this.clearLayerChild(this.deps.getFixedFrameLayer(),this.getInlineFrameNodeName(e.groupId)),this.clearLayerChild(this.deps.getPresentationLayer(),this.getInlineFrameNodeName(e.groupId))
    }
    clearFixedLevelBadgeNode(e) {
        this.clearLayerChild(this.deps.getPresentationLayer(),this.getLevelBadgeNodeName(e.groupId)),this.clearLayerChild(this.deps.getFixedFrameLayer(),this.getLevelBadgeNodeName(e.groupId))
    }
    clearLayerChild(e,t) {
        null!=e&&e.isValid&&this.destroyNode(e.getChildByName(t))
    }
    getInlineFrameNodeName(e) {
        return"HeroComposeInlineFrame_"+e
    }
    getLevelBadgeNodeName(e) {
        return"HeroComposeLevelBadge_"+e
    }
    getGroupAnchorPosition(e) {
        var t=e.cells[0]?this.deps.getBoardPosition(e.cells[0]):null;
        if(t)return new o(t.x+24,t.y+24,t.z);
        var i=this.deps.getUnitNode(e.unitUids[0]);
        return null!=i&&i.isValid?new o(i.position.x+24,i.position.y+24,i.position.z):null
    }
    getGroupLevelBadgePosition(e,t) {
        var i=this.getGroupFrameMetrics(e,t);
        return i?new o(i.center.x+i.width/2-t.cellWidth/2+24,i.center.y+i.height/2-t.cellHeight/2+24,i.center.z):this.getGroupAnchorPosition(e)
    }
    getGroupFrameMetrics(e,i) {
        for(var n,r=this,a=e.cells.map((function(e){
            return r.deps.getBoardPosition(e)
        })).filter((function(e){
            return!!e
        })),s=t(e.unitUids); !(n=s()).done;
        ){
            var l=n.value;
            if(a.length>=e.unitUids.length)break;
            var u=this.deps.getUnitNode(l);
            null!=u&&u.isValid&&!this.hasNearbyFramePosition(a,u.position)&&a.push(u.position.clone())
        }if(0===a.length)return null;
        var d=Math.min.apply(Math,a.map((function(e){
            return e.x
        }))),p=Math.max.apply(Math,a.map((function(e){
            return e.x
        }))),h=Math.min.apply(Math,a.map((function(e){
            return e.y
        }))),g=Math.max.apply(Math,a.map((function(e){
            return e.y
        })));
        return{
            center:new o((d+p)/2,(h+g)/2,0),width:Math.max(i.cellWidth,p-d+i.cellWidth),height:Math.max(i.cellHeight,g-h+i.cellHeight)
        }
    }
    hasNearbyFramePosition(e,t) {
        return e.some((function(e){
            return Math.abs(e.x-t.x)<.5&&Math.abs(e.y-t.y)<.5
        }))
    }
    getLevelBadgeColor(e,t) {
        return e>=Math.max(1,Math.floor(null!=t?t:x))?new d(255,170,42,255):new d(255,255,255,255)
    }
    addLabelOutline(e,t,i) {
        e.enableOutline=!0,e.outlineColor=i,e.outlineWidth=t
    }
    playComposeEffect(e) {
        var t,i,n,o,r=this;
        if(this.isCurrentGroup(e)){
            var a=this.deps.getComposeEffectFrames();
            if(0!==a.length){
                var s=a[0],l=Math.max(1,null!=(t=null==s||null==(i=s.originalSize)?void 0:i.width)?t:150),u=Math.max(1,null!=(n=null==s||null==(o=s.originalSize)?void 0:o.height)?n:84),d=this.deps.getPresentationLayer();
                if(null!=d&&d.isValid){
                    this.clearComposeEffectNodes(d,e);
                    for(var p=0; p<e.unitUids.length;
                    p+=1){
                        var h=this.deps.getUnitNode(e.unitUids[p]);
                        null!=h&&h.isValid&&this.playComposeEffectAtUnit(e,p,h,d,l,u)
                    }
                }
            }else this.deps.ensureComposeEffectFrames((function(){
                return r.playComposeEffect(e)
            }))
        }
    }
    clearComposeEffectNodes(e,t) {
        this.destroyNode(e.getChildByName("HeroComposeEffect_"+t.groupId));
        for(var i=Math.max(t.unitUids.length,t.cells.length),n=0; n<i;
        n+=1)this.destroyNode(e.getChildByName(this.getComposeEffectNodeName(t.groupId,n)))
    }
    getComposeEffectNodeName(e,t) {
        return"HeroComposeEffect_"+e+"_"+t
    }
    playHeroLevelUpFeedback(e) {
        this.isCurrentGroup(e)&&(this.playHeroWordsJump(e),this.playHeroLevelUpArrows(e))
    }
    playHeroWordsJump(e) {
        for(var i,n=this,r=function(){
            var e,t,r=i.value,l=n.getHeroWordNode(r); if(null==l||!l.isValid)return 1;
            var u=null!=(e=null==(t=n.heroWordJumpOrigins.get(l))?void 0:t.clone())?e:new o(0,0,l.position.z);
            n.heroWordJumpOrigins.set(l,u.clone()),a.stopAllByTarget(l),l.setPosition(u),s(l).to(.04,{
                position:new o(u.x,u.y+5,u.z)
            },{
                easing:"quadOut"
            }).to(.045,{
                position:u
            },{
                easing:"quadIn"
            }).to(.04,{
                position:new o(u.x,u.y+5,u.z)
            },{
                easing:"quadOut"
            }).to(.045,{
                position:u
            },{
                easing:"backOut"
            }).call((function(){
                l.isValid&&(l.setPosition(u),n.heroWordJumpOrigins.delete(l))
            })).start()
        },l=t(e.unitUids);
        !(i=l()).done;
        )r()
    }
    getHeroWordNode(e) {
        var t,i=this.deps.getUnitNode(e);
        if(null==i||!i.isValid)return null;
        var n=i.getChildByName("PlayerUnitVisual"),o=null==n?void 0:n.getChildByName(m),r=null==o?void 0:o.getChildByName(v);
        return null!=(t=null==r?void 0:r.getChildByName(y))?t:null
    }
    stopHeroWordJumpForGroup(e) {
        for(var i,n=t(e.unitUids); !(i=n()).done;
        ){
            var o=i.value,r=this.getHeroWordNode(o);
            if(null!=r&&r.isValid){
                var s=this.heroWordJumpOrigins.get(r);
                a.stopAllByTarget(r),s&&(r.setPosition(s),this.heroWordJumpOrigins.delete(r))
            }
        }
    }
    playHeroLevelUpArrows(e) {
        var t,i,n,o,r,a=this,s=this.deps.getPresentationLayer();
        if(null!=s&&s.isValid&&this.isCurrentGroup(e)){
            var l=this.deps.getLevelUpArrowSpriteFrame();
            if(l){
                var u=this.deps.getLayout(),d=u?this.getGroupFrameMetrics(e,u):null,p=null!=(t=null==d?void 0:d.center)?t:this.getGroupAnchorPosition(e);
                if(p){
                    this.clearLevelUpArrowNodes(s,e);
                    for(var h=this.getHeroLevelUpArrowCount(e),g=null!=(i=null!=(n=null==d?void 0:d.width)?n:null==u?void 0:u.cellWidth)?i:152,c=null!=(o=null!=(r=null==d?void 0:d.height)?r:null==u?void 0:u.cellHeight)?o:40,f=u?Math.max(.85,Math.min(1.18,u.cellHeight/72)):1,m=0; m<h;
                    m+=1)this.createHeroLevelUpArrow(s,l,e,m,p,Math.max(1,g),Math.max(1,c),f)
                }
            }else this.deps.ensureLevelUpArrowSpriteFrame((function(){
                return a.playHeroLevelUpArrows(e)
            }))
        }
    }
    clearLevelUpArrowNodes(e,t) {
        for(var i=0; i<5;
        i+=1)this.destroyNode(e.getChildByName(this.getLevelUpArrowNodeName(t.groupId,i)))
    }
    getLevelUpArrowNodeName(e,t) {
        return"HeroComposeLevelUpArrow_"+e+"_"+t
    }
    getHeroLevelUpArrowCount(e) {
        return 3+this.hashGroupLevel(e)%3
    }
    hashGroupLevel(e) {
        for(var t,i=e.groupId+":"+Math.max(1,Math.floor(null!=(t=e.level)?t:1)),n=0,o=0; o<i.length;
        o+=1)n=31*n+i.charCodeAt(o)>>>0;
        return n
    }
    createHeroLevelUpArrow(e,t,i,n,a,u,d,h) {
        var g=this,c=_[n%_.length],f=Math.max(1,Math.round(c.size*h)),m=Math.max(1,Math.round(1.58*f)),v=new o(a.x+c.xRatio*u,a.y+c.yRatio*d,0),y=new o(v.x+.35*c.driftX,v.y+.38*c.rise,0),N=new o(v.x+c.driftX,v.y+c.rise,0),C=new l(this.getLevelUpArrowNodeName(i.groupId,n));
        C.layer=e.layer,this.deps.ensureTransform(C,f,m),C.setPosition(v),C.setScale(new o(.76,.76,1));
        var w=C.addComponent(r);
        w.spriteFrame=t,w.sizeMode=r.SizeMode.CUSTOM;
        var x=C.addComponent(p);
        x.opacity=0,e.addChild(C),C.setSiblingIndex(Math.max(0,this.deps.getNodeChildCount(e)-1));
        var I=Math.max(0,.28);
        s(C).delay(c.delay).to(.08,{
            position:y,scale:new o(1.05,1.05,1)
        },{
            easing:"quadOut"
        }).to(.42,{
            position:N,scale:new o(.9,.9,1)
        },{
            easing:"sineOut"
        }).call((function(){
            g.destroyNode(C)
        })).start(),s(x).delay(c.delay).to(.06,{
            opacity:235
        },{
            easing:"quadOut"
        }).delay(I).to(.16,{
            opacity:0
        },{
            easing:"quadIn"
        }).start()
    }
    isCurrentGroup(e) {
        var t,i=Math.max(1,Math.floor(null!=(t=e.level)?t:1));
        return this.lastGroups.some((function(t){
            var n;
            return t.groupId===e.groupId&&Math.max(1,Math.floor(null!=(n=t.level)?n:1))===i&&t.unitUids.length===e.unitUids.length&&t.unitUids.every((function(t,i){
                return t===e.unitUids[i]
            }))
        }))
    }
    playComposeEffectAtUnit(e,t,i,n,a,s) {
        var u=this.deps.getLayout();
        if(u){
            var d=new l(this.getComposeEffectNodeName(e.groupId,t));
            this.deps.ensureTransform(d,a,s).setAnchorPoint(.5,0),d.setPosition(new o(i.position.x,i.position.y-u.cellHeight/2+0,0));
            var h=this.getSingleCellComposeEffectScale(a,s,u);
            d.setScale(new o(h,h,1));
            var g=d.addComponent(r),c=d.addComponent(p);
            g.sizeMode=r.SizeMode.CUSTOM,c.opacity=255,n.addChild(d),d.setSiblingIndex(this.deps.getNodeChildCount(n)-1),this.playComposeEffectFrame(d,g,c,0,h)
        }
    }
    getSingleCellComposeEffectScale(e,t,i) {
        var n=Math.max(1,1.2*i.cellWidth),o=Math.max(1,1.2*i.cellHeight);
        return Math.min(n/Math.max(1,e),o/Math.max(1,t))
    }
    playComposeEffectFrame(e,t,i,n,r) {
        var a=this;
        if(h(e,!0)){
            var l=this.deps.getComposeEffectFrames();
            n>=l.length?this.destroyNode(e):(t.spriteFrame=l[n],0===n&&e.setScale(new o(r,r,1)),n!==l.length-1?this.deps.scheduleOnce((function(){
                return a.playComposeEffectFrame(e,t,i,n+1,r)
            }),.045):s(i).to(.08,{
                opacity:0
            },{
                easing:"quadOut"
            }).call((function(){
                a.destroyNode(e)
            })).start())
        }
    }
    playComposeText(e) {
        var t=this;
        if(this.isCurrentGroup(e)){
            var i=this.deps.getUnitNode(e.unitUids[0]),n=this.deps.getUnitNode(e.unitUids[e.unitUids.length-1]),a=this.deps.getPresentationLayer();
            if(null!=i&&i.isValid&&null!=n&&n.isValid&&null!=a&&a.isValid){
                var u=this.deps.getComposeTextSpriteFrame();
                if(u){
                    var d=new o((i.position.x+n.position.x)/2,(i.position.y+n.position.y)/2+54,0),h=new o(d.x,d.y+34,d.z),g=new l("HeroComposeText_"+e.groupId);
                    this.deps.ensureTransform(g,152,40),g.setPosition(d),g.setScale(new o(.92,.92,1));
                    var c=g.addComponent(r);
                    c.spriteFrame=u,c.sizeMode=r.SizeMode.CUSTOM;
                    var f=g.addComponent(p);
                    f.opacity=255,a.addChild(g),g.setSiblingIndex(this.deps.getNodeChildCount(a)-1),s(g).to(.72,{
                        position:h,scale:new o(1,1,1)
                    },{
                        easing:"quadOut"
                    }).call((function(){
                        t.destroyNode(g)
                    })).start(),s(f).delay(.16).to(.72-.16,{
                        opacity:0
                    },{
                        easing:"quadIn"
                    }).start()
                }else this.deps.ensureComposeTextSpriteFrame((function(){
                    return t.playComposeText(e)
                }))
            }
        }
    }
    destroyNode(e) {
        h(e,!0)&&e.destroy()
    }
}

const e = BattleHeroComposeFrameView;

export const fitHeroDefaultWeaponNode = P;

export const getHeroDefaultWeaponDisplayScale = z;

export const getHeroDefaultWeaponScaleMultiplier = T;

export const isHeroDefaultWeaponSmallIdle = H;

export const startHeroDefaultWeaponToyIdle = B;

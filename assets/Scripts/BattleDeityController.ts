// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleDeityController.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, Color, Node, Vec3, Sprite, UIOpacity, Label, Tween, tween, UITransform } from 'cc';
import { AudioManager } from './AudioManager';
import { getNodeChildren } from './NodeChildren';
import { applySpriteFrameAspectFit } from './SpriteFrameFit';
import { BattleDeitySelectionView } from './BattleDeitySelectionView';
import { getBattleDeityOptionsForTrial, shouldAutoConfirmFirstTrialDeitySelection, shouldShowBattleDeitySelection } from './BattleDeitySelectionData';
import { AdService } from './AdService';
import { ResourceLoadCache } from './ResourceLoadCache';
import { BATTLE_TEST_CHAPTER_ID } from './BattleModeConstants';
import { shouldAutoConfirmDouyinCustomerAcquisitionDeitySelection } from './DouyinCustomerAcquisitionFlow';
import { isDeityUpgradeSystemEnabled } from './ReleaseFeatureFlags';
import { resolveBattleDeityUpgradeEffect } from './BattleDeityUpgradeData';

const t = createForOfIteratorHelperLoose;
const i = asyncToGenerator;
const n = regeneratorRuntime;
const a = cclegacy;
const o = Color;
const r = Node;
const l = Vec3;
const s = Sprite;
const u = UIOpacity;
const d = Label;
const c = Tween;
const h = tween;
const p = UITransform;
const g = AudioManager;
const v = getNodeChildren;
const f = applySpriteFrameAspectFit;
const m = BattleDeitySelectionView;
const y = getBattleDeityOptionsForTrial;
const _ = shouldAutoConfirmFirstTrialDeitySelection;
const S = shouldShowBattleDeitySelection;
const T = AdService;
const w = ResourceLoadCache;
const C = BATTLE_TEST_CHAPTER_ID;
const I = shouldAutoConfirmDouyinCustomerAcquisitionDeitySelection;
const b = isDeityUpgradeSystemEnabled;
const D = resolveBattleDeityUpgradeEffect;

var x = ["SkillIcon_0","SkillIcon_1","SkillIcon_2","SkillIcon_3","SkillIcon_4","SkillIcon_5"];
var A = "DeityStatusIcon_";
var B = 112;
var M = .76;
var E = new o(168,230,116,255);
var N = "BattleDeityTriggerNameToast";
var z = new o(255,220,70,255);
var R = new o(0,0,0,255);
var k = {hu_fa_jin_tong:"hammer",huo_de_xing_tong:"bow",jia_lan_hu_fa:"blade",shou_bao_zun_zhe:"spear"};

export class BattleDeityController {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.activeDeities=[],this.leiBuThunderTimer=0,this.siMingImmobilizeTimer=0,this.zhanYaoExecuteTimer=0,this.deps=e
    }
    selectIfNeeded() {
        var e=i(n().mark((function e(){
            var t,i,a,o,r,l,s,u,d,c,h,p,g,v=this;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(o=this.deps.getRunConfig(),r=Math.max(1,Math.floor(null!=(t=null!=(i=o.trialOrder)?i:o.difficulty)?t:1)),l=this.getSelectionMode(o),S({
                        trialOrder:r,mode:l
                    })){
                        e.next=7;
                        break
                    }return this.activeDeities=[],this.refreshStatusIcons(),e.abrupt("return");
                    case 7:if(s=null!=(a=o.seed)?a:1e4*r,!_({
                        trialOrder:r,mode:l
                    })){
                        e.next=13;
                        break
                    }return u=y(r,s,l),this.activeDeities=u.length>0?[u[0]]:[],this.refreshStatusIcons(),e.abrupt("return");
                    case 13:if(d=!0===o.directPlayCustomerAcquisition||!0===o.directPlayCustomerAcquisitionNewUser||!0===o.douyinCustomerAcquisitionNewUser,!(c="normal"===l&&(d||I({
                        trialOrder:r,isNewUserAcquisition:!0===o.directPlayCustomerAcquisitionNewUser||!0===o.douyinCustomerAcquisitionNewUser
                    })))||!d){
                        e.next=20;
                        break
                    }return h=y(r,s,l),this.activeDeities=h.length>0?[h[0]]:[],this.refreshStatusIcons(),e.abrupt("return");
                    case 20:return p=new m,g=null,e.next=24,p.show({
                        root:this.deps.context.pageRoot,trialOrder:r,seed:s,mode:l,autoConfirm:c,getDeityLevel:this.deps.getDeityLevel,onRewardedAdCompleted:function(e){
                            g=e,null==v.deps.onRewardedAdCompleted||v.deps.onRewardedAdCompleted(e)
                        }
                    });
                    case 24:this.activeDeities=e.sent,this.refreshStatusIcons(),g&&T.reportRewardedVideoRewardGranted(g);
                    case 27:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    applyStartEffects() {
        var e=this.deps.getSimulator();
        if(e&&0!==this.activeDeities.length){
            this.leiBuThunderTimer=0,this.siMingImmobilizeTimer=0,this.zhanYaoExecuteTimer=0;
            for(var i,n=t(this.activeDeities); !(i=n()).done;
            ){
                var a=i.value,o=k[a.id];
                if(o){
                    var r,l=this.getUpgradeEffect(a.id);
                    e.applyPlayerStatBuff({
                        attackMultiplier:null!=(r=null==l?void 0:l.soldierAttackMultiplier)?r:1.25,unitTypes:[o],durationSeconds:Number.POSITIVE_INFINITY
                    })
                }
            }if(this.activeDeities.some((function(e){
                return"yao_chi_xian_ji"===e.id
            }))){
                var s,u,d=this.getUpgradeEffect("yao_chi_xian_ji"),c=e.grantPlayerCoreHp(null!=(s=null==d?void 0:d.coreHpBonus)?s:3);
                if(c)null==(u=this.deps.getBoardView())||u.setCoreHp("player",c.hp,c.maxHp)
            }if(this.hasActive("zeng_fu_tian_guan")){
                var h,p=this.getUpgradeEffect("zeng_fu_tian_guan");
                e.applyRewardGoldMultiplier(null!=(h=null==p?void 0:p.rewardGoldMultiplier)?h:1.2)
            }if(this.hasActive("hu_jing_tian_jiang")){
                var g,v=this.getUpgradeEffect("hu_jing_tian_jiang");
                e.applyGlobalMonsterSpeedMultiplier(null!=(g=null==v?void 0:v.monsterSpeedMultiplier)?g:.85)
            }
        }
    }
    update(e) {
        var t=this.deps.getSimulator();
        t&&(this.updateLeiBuThunder(t,e),this.updateSiMingImmobilize(t,e),this.updateZhanYaoExecute(t,e))
    }
    updateLeiBuThunder(e,i) {
        var n,a;
        if(this.hasActive("lei_bu_tian_jun")){
            var o=null==(n=this.getUpgradeEffect("lei_bu_tian_jun"))?void 0:n.thunder,r=null!=(a=null==o?void 0:o.intervalSeconds)?a:18;
            for(this.leiBuThunderTimer+=i; this.leiBuThunderTimer>=r;
            ){
                var l,s,u;
                if(!this.hasAliveMonsterTarget(e)){
                    this.leiBuThunderTimer=r;
                    break
                }this.leiBuThunderTimer-=r;
                var d=null!=(l=null==o?void 0:o.hpRatio)?l:.1,c=this.getActiveDeity("lei_bu_tian_jun"),h=e.strikeNearestMonstersByDeity(null!=(s=null==o?void 0:o.targetCount)?s:3,d,"lei_bu_tian_jun",null!=(u=null==c?void 0:c.name)?u:"雷部天君",!0);
                if(0===h.length){
                    this.leiBuThunderTimer=r;
                    break
                }g.playEvent("battle.deity.select");
                for(var p,v=t(h); !(p=v()).done;
                ){
                    var f,m=p.value;
                    null==(f=this.deps.getBoardView())||f.playThunderStrikeEffect(m)
                }this.playStatusIconPulse("lei_bu_tian_jun")
            }
        }
    }
    updateSiMingImmobilize(e,t) {
        var i,n;
        if(this.hasActive("si_ming_pan_guan")){
            var a=null==(i=this.getUpgradeEffect("si_ming_pan_guan"))?void 0:i.immobilize,o=null!=(n=null==a?void 0:a.intervalSeconds)?n:15;
            for(this.siMingImmobilizeTimer+=t; this.siMingImmobilizeTimer>=o;
            ){
                var r,l,s;
                if(!this.hasAliveMonsterTarget(e)){
                    this.siMingImmobilizeTimer=o;
                    break
                }this.siMingImmobilizeTimer-=o;
                var u=this.getActiveDeity("si_ming_pan_guan");
                if(0===e.immobilizeNearestMonstersByDeity(null!=(r=null==a?void 0:a.targetCount)?r:2,null!=(l=null==a?void 0:a.durationSeconds)?l:2,"si_ming_pan_guan",null!=(s=null==u?void 0:u.name)?s:"司命判官").length){
                    this.siMingImmobilizeTimer=o;
                    break
                }g.playEvent("battle.deity.select"),this.playStatusIconPulse("si_ming_pan_guan")
            }
        }
    }
    updateZhanYaoExecute(e,i) {
        var n,a;
        if(this.hasActive("zhan_yao_xian_jun")){
            var o=null==(n=this.getUpgradeEffect("zhan_yao_xian_jun"))?void 0:n.execute,r=null!=(a=null==o?void 0:o.intervalSeconds)?a:15;
            for(this.zhanYaoExecuteTimer+=i; this.zhanYaoExecuteTimer>=r;
            ){
                var l,s,u;
                if(!this.hasAliveMonsterTarget(e)){
                    this.zhanYaoExecuteTimer=r;
                    break
                }this.zhanYaoExecuteTimer-=r;
                var d=this.getActiveDeity("zhan_yao_xian_jun"),c=e.executeLowHpMonsterByDeity(null!=(l=null==o?void 0:o.hpRatio)?l:.2,null!=(s=null==o?void 0:o.targetCount)?s:1,"zhan_yao_xian_jun",null!=(u=null==d?void 0:d.name)?u:"斩妖仙君");
                if(0===c.length){
                    this.zhanYaoExecuteTimer=r;
                    break
                }g.playEvent("battle.deity.select");
                for(var h,p=t(c); !(h=p()).done;
                ){
                    var v,f=h.value;
                    null==(v=this.deps.getBoardView())||v.showBattleItemText(f,"斩杀")
                }this.playStatusIconPulse("zhan_yao_xian_jun")
            }
        }
    }
    dispose() {
        var e=this.deps.context.pageRoot.getChildByName("SkillRoot");
        e&&this.clearStatusIcons(e),this.activeDeities=[],this.leiBuThunderTimer=0,this.siMingImmobilizeTimer=0,this.zhanYaoExecuteTimer=0
    }
    getSelectionMode(e) {
        return e.chapterId===C?"preview":"normal"
    }
    refreshStatusIcons() {
        var e=this,t=this.deps.context.pageRoot.getChildByName("SkillRoot");
        if(t&&(this.clearStatusIcons(t),0!==this.activeDeities.length)){
            var i=this.getIconLayout(t);
            this.activeDeities.forEach((function(n,a){
                var o=new r("DeityStatusIcon_"+n.id+"_"+a);
                e.deps.context.ensureTransform(o,B,B),o.setPosition(new l(i.rightX-120*a*.6,i.centerY,0));
                var d=new r("DeityStatusShadow");
                e.deps.context.ensureTransform(d,108,28),d.setPosition(new l(0,-80,0)),d.setScale(new l(1,.76,1));
                var c=d.addComponent(s);
                c.sizeMode=s.SizeMode.CUSTOM,d.addComponent(u).opacity=175,w.loadSpriteFrame("textures/battle/board/tile_shadow/spriteFrame",(function(e,t){
                    !e&&t&&d.isValid&&c.isValid&&(c.spriteFrame=t)
                })),o.addChild(d);
                var h=new r("DeityStatusImage");
                e.deps.context.ensureTransform(h,B,B),h.setPosition(new l(0,0,0));
                var p=h.addComponent(s);
                p.sizeMode=s.SizeMode.CUSTOM,w.loadSpriteFrame(n.iconPath,(function(e,t){
                    !e&&t?o.isValid&&p.isValid&&f(p,t,B,B):console.warn("[BattleDeityController] Failed to load active deity icon: "+n.iconPath,e)
                })),o.addChild(h),e.createStatusLevelLabel(o,n),e.startStatusIconMotion(h,d),o.on(r.EventType.TOUCH_END,(function(t){
                    return e.showTips(n,o,h,t)
                })),t.addChild(o),o.setSiblingIndex(e.deps.context.getNodeChildCount(t)-1)
            }))
        }
    }
    createStatusLevelLabel(e,t) {
        var i=new r("DeityStatusLevel");
        this.deps.context.ensureTransform(i,88,30),i.setPosition(new l(0,-44,0));
        var n=i.addComponent(d);
        n.string="Lv."+this.deps.getDeityLevel(t.id),n.fontSize=26,n.lineHeight=30,n.color=E,n.horizontalAlign=d.HorizontalAlign.CENTER,n.verticalAlign=d.VerticalAlign.CENTER,n.enableWrapText=!1,n.overflow=d.Overflow.SHRINK,n.enableOutline=!0,n.outlineColor=o.BLACK,n.outlineWidth=3,e.addChild(i),i.setSiblingIndex(this.deps.context.getNodeChildCount(e)-1)
    }
    showTips(e,t,i,n) {
        n.propagationStopped=!0,this.deps.hideAttackRangeGuide();
        try{
            var a,o;
            this.deps.itemTipsView.show(this.buildTipsData(e),t.worldPosition,null!=(a=null==(o=i.getComponent(s))?void 0:o.spriteFrame)?a:null)
        }catch(t){
            console.warn("[BattleDeityController] Failed to show deity tips: "+e.id,t)
        }
    }
    buildTipsData(e) {
        var t,i,n=this.getUpgradeEffect(e.id);
        return{
            title:e.name,subtitle:n?"Lv."+n.level+" "+e.skillName:e.skillName,iconPath:e.iconPath,quality:"orange",stats:[{
                label:"类型",value:"神仙护法",tone:"white"
            },{
                label:"技能",value:e.skillName,tone:"orange"
            },{
                label:"效果",value:null!=(t=null==n?void 0:n.shortDesc)?t:e.shortDesc,tone:"green"
            }],description:null!=(i=null==n?void 0:n.detailDesc)?i:e.detailDesc,descriptionTone:"green"
        }
    }
    startStatusIconMotion(e,t) {
        c.stopAllByTarget(e),c.stopAllByTarget(t),e.setPosition(l.ZERO),e.setScale(new l(1,1,1)),t.setPosition(new l(0,-80,0)),t.setScale(new l(1,M,1)),h(e).repeatForever(h().to(.76,{
            position:new l(0,5,0),scale:new l(1.025,1.025,1)
        },{
            easing:"sineInOut"
        }).to(.76,{
            position:new l(0,-2,0),scale:new l(1,1,1)
        },{
            easing:"sineInOut"
        })).start(),h(t).repeatForever(h().to(.76,{
            scale:new l(.88,.6688000000000001,1)
        },{
            easing:"sineInOut"
        }).to(.76,{
            scale:new l(1,M,1)
        },{
            easing:"sineInOut"
        })).start()
    }
    clearStatusIcons(e) {
        for(var i,n=t(v(e)); !(i=n()).done;
        ){
            var a=i.value;
            a.name.startsWith(A)&&(c.stopAllByTarget(a),a.destroy())
        }
    }
    getIconLayout(e) {
        var t,i,n=this.getPassiveReferenceSlot(),a=null==n?void 0:n.getComponent(p),o=e.getComponent(p),r=null!=(t=null==a?void 0:a.height)?t:B,l=null!=(i=null==a?void 0:a.anchorY)?i:.5,s=(n?n.position.y-r*l:-56)+56,u=this.deps.context.pageRoot.getComponent(p);
        return{
            rightX:(u&&o?this.convertPageLocalXToSkillRootX(o,u.width*(1-u.anchorX)-16):344)-56,centerY:s
        }
    }
    convertPageLocalXToSkillRootX(e,t) {
        var i=this.deps.context.pageRoot.getComponent(p);
        if(!i)return t;
        var n=i.convertToWorldSpaceAR(new l(t,0,0));
        return e.convertToNodeSpaceAR(n).x
    }
    getPassiveReferenceSlot() {
        for(var e=0,t=x; e<t.length;
        e++){
            var i=t[e],n=this.deps.context.findNode(i);
            if(null!=n&&n.parent)return n.parent
        }return null
    }
    hasActive(e) {
        return this.activeDeities.some((function(t){
            return t.id===e
        }))
    }
    getActiveDeity(e) {
        var t;
        return null!=(t=this.activeDeities.find((function(t){
            return t.id===e
        })))?t:null
    }
    getUpgradeEffect(e) {
        return b()?D(e,this.deps.getDeityLevel(e)):null
    }
    hasAliveMonsterTarget(e) {
        var t=this;
        return e.hasRuntimeUnitMatching((function(e){
            return t.canTargetMonster(e)
        }))
    }
    canTargetMonster(e) {
        var t,i,n;
        if("monster"!==e.side||e.hp<=0)return!1;
        if(this.isBossMonster(e))return!1;
        if((null!=(t=e.spawnJumpTimer)?t:0)>0)return!1;
        if((null!=(i=e.pathIndex)?i:0)<1)return!1;
        var a=null==(n=e.path)?void 0:n[0];
        return!a||e.cell.x!==a.x||e.cell.y!==a.y
    }
    isBossMonster(e) {
        var t;
        return!!e.bossId||"boss"===e.monsterLabel||"monster_boss_001"===e.configId||(null!=(t=e.tags)?t:[]).includes("boss")
    }
    playStatusIconPulse(e) {
        var t,i,n=this,a=this.getStatusIconNode(e),o=null!=(t=null==a?void 0:a.getChildByName("DeityStatusImage"))?t:a,r=null!=(i=null==a?void 0:a.getChildByName("DeityStatusShadow"))?i:null;
        null!=o&&o.isValid&&null!=r&&r.isValid&&(c.stopAllByTarget(o),c.stopAllByTarget(r),o.setPosition(l.ZERO),o.setScale(new l(1,1,1)),r.setPosition(new l(0,-80,0)),r.setScale(new l(1,M,1)),this.showTriggerNameToast(o,this.getDeityTriggerName(e)),h(o).to(.1,{
            scale:new l(1.18,1.18,1)
        },{
            easing:"quadOut"
        }).to(.12,{
            scale:new l(1,1,1)
        },{
            easing:"quadIn"
        }).call((function(){
            return n.startStatusIconMotion(o,r)
        })).start())
    }
    getDeityTriggerName(e) {
        var t,i;
        return null!=(t=null==(i=this.activeDeities.find((function(t){
            return t.id===e
        })))?void 0:i.name)?t:e
    }
    showTriggerNameToast(e,t) {
        var i,n;
        if(e.isValid&&t){
            var a=null!=(i=e.parent)?i:e,o=a.getChildByName(N);
            if(o){
                c.stopAllByTarget(o);
                var s=o.getComponent(u);
                s&&c.stopAllByTarget(s),o.destroy()
            }var g=new r(N);
            this.deps.context.ensureTransform(g,180,36).setAnchorPoint(.5,.5);
            var v=g.addComponent(d);
            v.string=t,v.fontSize=28,v.lineHeight=34,v.color=z,v.horizontalAlign=d.HorizontalAlign.CENTER,v.verticalAlign=d.VerticalAlign.CENTER,v.enableOutline=!0,v.outlineColor=R,v.outlineWidth=4;
            var f=g.addComponent(u);
            f.opacity=0,a.addChild(g),g.setSiblingIndex(this.deps.context.getNodeChildCount(a)-1);
            var m=e.getComponent(p),y=null!=(n=null==m?void 0:m.contentSize.height)?n:B,_=new l(e.parent?e.position.x:0,(e.parent?e.position.y:0)+.5*y+24,0);
            g.setPosition(_),g.setScale(new l(.82,.82,1)),h(f).to(.08,{
                opacity:255
            },{
                easing:"quadOut"
            }).delay(.42).to(.18,{
                opacity:0
            },{
                easing:"quadIn"
            }).start(),h(g).to(.1,{
                scale:new l(1.08,1.08,1),position:new l(_.x,_.y+8,_.z)
            },{
                easing:"backOut"
            }).to(.1,{
                scale:l.ONE
            },{
                easing:"quadIn"
            }).delay(.48).call((function(){
                g.isValid&&g.destroy()
            })).start()
        }
    }
    getStatusIconNode(e) {
        var i=this.deps.context.pageRoot.getChildByName("SkillRoot");
        if(!i)return null;
        for(var n,a=t(v(i)); !(n=a()).done;
        ){
            var o=n.value;
            if(o.name.startsWith("DeityStatusIcon_"+e+"_"))return o
        }return null
    }
}

const e = BattleDeityController;

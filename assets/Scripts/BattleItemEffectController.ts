// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleItemEffectController.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { BattleItemSkillRegistry, BattleItemSkillIds } from './BattleItemSkillRegistry';
import { BattleEvents } from './BattleEvents';
import { AudioManager } from './AudioManager';

const i = cclegacy;
const s = BattleItemSkillRegistry;
const t = BattleItemSkillIds;
const n = BattleEvents;
const a = AudioManager;

var o = s[t.passiveJiuhuanPantao].intervalSeconds;
var h = s[t.passiveJiuhuanPantao].riceReward;
var r = s[t.activeYangzhiBottle].cooldownSeconds;
var u = s[t.activeTaichuToken].cooldownSeconds;
var d = s[t.activeJudgeBrush].cooldownSeconds;
var l = s[t.passiveZhaohunBanner];
var p = s[t.passiveWenquRange].rangeBonus;
var g = s[t.passiveKunxianRope];
var v = s[t.passiveZijinHulu];
var c = s[t.passiveDingfengzhu];
var m = s[t.passiveJinlanJiasha].coreHpBonus;
var P = s[t.passiveQijingBag].startPantaoBonus;
var f = s[t.passiveShengongShovel].intervalSeconds;
var T = s[t.passiveGongdeMuyu].killsPerReward;
var _ = s[t.passiveGongdeMuyu].riceReward;
var w = s[t.passiveJifengToken].attackSpeedMultiplier;
var y = s[t.passiveShenliToken].attackMultiplier;

export class BattleItemEffectController {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        var i=this;
        this.disposeUnitKilled=void 0,this.jiuhuanPantaoTimer=0,this.yangzhiBottleCooldownRemaining=0,this.taichuTokenCooldownRemaining=0,this.judgeBrushCooldownRemaining=0,this.kunxianRopeTimer=0,this.zijinHuluTimer=0,this.dingfengzhuTimer=0,this.shengongShovelTimer=0,this.gongdeMuyuKillCount=0,this.zhaohunBannerTriggered=!1,this.cooldownRefreshTimer=.12,this.equippedItemsLoaded=!1,this.equippedActiveItems=new Set,this.equippedPassiveItems=new Set,this.deps=e,this.disposeUnitKilled=this.deps.eventBus.on(n.UnitKilled,(function(e){
            var s=e.target;
            return i.onUnitKilled(s)
        }))
    }
    dispose() {
        this.disposeUnitKilled()
    }
    hasEquippedPassive(e) {
        return this.ensureEquippedItemsLoaded(),this.equippedPassiveItems.has(e)
    }
    hasEquippedActive(e) {
        return this.ensureEquippedItemsLoaded(),this.equippedActiveItems.has(e)
    }
    getWenquRangeBonus() {
        return this.hasEquippedPassive("Passive_wqxg")?p:0
    }
    getShenliAttackMultiplier() {
        return this.hasEquippedPassive("Passive_lhbz")?y:1
    }
    getJifengAttackSpeedMultiplier() {
        return this.hasEquippedPassive("Passive_jdy")?w:1
    }
    getActiveStatBuffItemIds() {
        var e=[];
        return this.hasEquippedPassive("Passive_wqxg")&&e.push("Passive_wqxg"),this.hasEquippedPassive("Passive_lhbz")&&e.push("Passive_lhbz"),this.hasEquippedPassive("Passive_jdy")&&e.push("Passive_jdy"),e
    }
    canUseYangzhiBottle(e) {
        return this.yangzhiBottleCooldownRemaining<=0&&!e
    }
    markYangzhiBottleUsed() {
        this.yangzhiBottleCooldownRemaining=r,this.deps.setCooldownOverlay("active_yzyjp",r,this.yangzhiBottleCooldownRemaining)
    }
    canUseTaichuToken() {
        return this.taichuTokenCooldownRemaining<=0
    }
    markTaichuTokenUsed() {
        this.taichuTokenCooldownRemaining=u,this.deps.setCooldownOverlay("active_tcl",u,this.taichuTokenCooldownRemaining)
    }
    canUseJudgeBrush() {
        return this.judgeBrushCooldownRemaining<=0
    }
    markJudgeBrushUsed() {
        this.judgeBrushCooldownRemaining=d,this.deps.setCooldownOverlay("active_pgb",d,this.judgeBrushCooldownRemaining)
    }
    applyStartItems() {
        var e=this.deps.getSimulator();
        if(e){
            if(this.refreshEquippedItems(),this.hasEquippedPassive("Passive_qjxn")&&(e.grantRice(P),this.deps.playIconPulse("Passive_qjxn"),this.deps.showPantaoReward("Passive_qjxn",P),this.deps.showStartPantaoTip(),this.deps.trackItemTrigger("Passive_qjxn","start_rice",{
                riceReward:P
            })),this.jiuhuanPantaoTimer=0,this.yangzhiBottleCooldownRemaining=0,this.taichuTokenCooldownRemaining=0,this.judgeBrushCooldownRemaining=0,this.kunxianRopeTimer=0,this.zijinHuluTimer=0,this.dingfengzhuTimer=0,this.shengongShovelTimer=0,this.gongdeMuyuKillCount=0,this.zhaohunBannerTriggered=!1,this.deps.setItemIconOpacity("Passive_zhf",1),this.hasEquippedPassive("Passive_wqxg")&&(e.applyPlayerStatBuff({
                rangeBonus:p,durationSeconds:Number.POSITIVE_INFINITY
            }),this.deps.playIconPulse("Passive_wqxg"),this.showWenquRangeBuffGuide(),this.deps.trackItemTrigger("Passive_wqxg","range_buff")),this.hasEquippedPassive("Passive_jljs")){
                var i,s=e.grantPlayerCoreHp(m);
                if(s)this.deps.playIconPulse("Passive_jljs"),null==(i=this.deps.getBoardView())||i.setCoreHp("player",s.hp,s.maxHp),this.deps.trackItemTrigger("Passive_jljs","core_hp_bonus")
            }this.hasEquippedPassive("Passive_jdy")&&(e.applyPlayerStatBuff({
                attackSpeedMultiplier:w,durationSeconds:Number.POSITIVE_INFINITY
            }),this.deps.playIconPulse("Passive_jdy"),this.deps.trackItemTrigger("Passive_jdy","attack_speed_buff")),this.hasEquippedPassive("Passive_lhbz")&&(e.applyPlayerStatBuff({
                attackMultiplier:y,durationSeconds:Number.POSITIVE_INFINITY
            }),this.deps.playIconPulse("Passive_lhbz"),this.deps.trackItemTrigger("Passive_lhbz","attack_buff"))
        }
    }
    update(e) {
        this.updateYangzhiBottleCooldown(e),this.updateTaichuTokenCooldown(e),this.updateJudgeBrushCooldown(e),this.updateJiuhuanPantao(e),this.updateShengongShovel(e),this.updateZhaohunBanner(),this.updatePassiveControlItems(e),this.cooldownRefreshTimer+=e,this.cooldownRefreshTimer>=.12&&(this.cooldownRefreshTimer=0,this.refreshTimedPassiveCooldowns())
    }
    updateYangzhiBottleCooldown(e) {
        this.yangzhiBottleCooldownRemaining<=0||(this.yangzhiBottleCooldownRemaining=Math.max(0,this.yangzhiBottleCooldownRemaining-e))
    }
    updateTaichuTokenCooldown(e) {
        this.taichuTokenCooldownRemaining<=0||(this.taichuTokenCooldownRemaining=Math.max(0,this.taichuTokenCooldownRemaining-e))
    }
    updateJudgeBrushCooldown(e) {
        this.judgeBrushCooldownRemaining<=0||(this.judgeBrushCooldownRemaining=Math.max(0,this.judgeBrushCooldownRemaining-e))
    }
    ensureEquippedItemsLoaded() {
        this.equippedItemsLoaded||this.refreshEquippedItems()
    }
    refreshEquippedItems() {
        var e=this.deps.getLoadoutSnapshot();
        this.equippedActiveItems=new Set(e.equippedActiveItems),this.equippedPassiveItems=new Set(e.equippedPassiveItems),this.equippedItemsLoaded=!0
    }
    showWenquRangeBuffGuide() {
        var e,i,s,t=this,n=null!=(e=null==(i=this.deps.getSimulator())?void 0:i.getSnapshot().units.filter((function(e){
            return"player"===e.side
        })))?e:[];
        null==(s=this.deps.getBoardView())||s.showRangeBuffGuide(n,p),this.deps.scheduleOnce((function(){
            var e;
            return null==(e=t.deps.getBoardView())?void 0:e.hideRangeBuffGuide()
        }),2.2)
    }
    updateJiuhuanPantao(e) {
        var i=this.deps.getSimulator();
        if(i&&this.hasEquippedPassive("Passive_jhxz"))for(this.jiuhuanPantaoTimer+=e; this.jiuhuanPantaoTimer>=o;
        )this.jiuhuanPantaoTimer-=o,i.grantRice(h),this.deps.playIconPulse("Passive_jhxz"),this.deps.showPantaoReward("Passive_jhxz",h),this.deps.trackItemTrigger("Passive_jhxz","timed_rice",{
            riceReward:h
        })
    }
    onUnitKilled(e) {
        var i=this.deps.getSimulator();
        if(i&&this.hasEquippedPassive("Passive_gdmy")&&"monster"===e.side&&(this.gongdeMuyuKillCount+=1,!(this.gongdeMuyuKillCount<T))){
            var s=Math.floor(this.gongdeMuyuKillCount/T);
            this.gongdeMuyuKillCount%=T;
            var t=s*_;
            i.grantRice(t),this.deps.playIconPulse("Passive_gdmy"),this.deps.showPantaoReward("Passive_gdmy",t),this.deps.trackItemTrigger("Passive_gdmy","kill_rice",{
                riceReward:t
            })
        }
    }
    updatePassiveControlItems(e) {
        var i=this.deps.getSimulator();
        if(i){
            if(this.hasEquippedPassive("Passive_kxs"))for(this.kunxianRopeTimer+=e; this.kunxianRopeTimer>=g.intervalSeconds;
            ){
                if(!this.hasAliveMonsterTarget(i)){
                    this.kunxianRopeTimer=g.intervalSeconds;
                    break
                }if(0===i.stunRandomMonsters(g.targetCount,g.stunSeconds,g.chance,"定身","Passive_kxs").length){
                    this.kunxianRopeTimer=g.intervalSeconds;
                    break
                }this.kunxianRopeTimer-=g.intervalSeconds,this.deps.playIconPulse("Passive_kxs")
            }if(this.hasEquippedPassive("Passive_zjhl"))for(this.zijinHuluTimer+=e; this.zijinHuluTimer>=v.intervalSeconds;
            ){
                if(!this.hasAbsorbableMonsterTarget(i)){
                    this.zijinHuluTimer=v.intervalSeconds;
                    break
                }if(!i.absorbRandomMonster("Passive_zjhl")){
                    this.zijinHuluTimer=v.intervalSeconds;
                    break
                }this.zijinHuluTimer-=v.intervalSeconds,this.deps.playIconPulse("Passive_zjhl")
            }if(this.hasEquippedPassive("Passive_dfz"))for(this.dingfengzhuTimer+=e; this.dingfengzhuTimer>=c.intervalSeconds;
            ){
                if(!this.hasAliveMonsterTarget(i)){
                    this.dingfengzhuTimer=c.intervalSeconds;
                    break
                }this.dingfengzhuTimer-=c.intervalSeconds,i.stunRandomMonsters(c.targetCount,c.stunSeconds,c.chance,"定身","Passive_dfz").length>0&&this.deps.playIconPulse("Passive_dfz")
            }
        }
    }
    updateShengongShovel(e) {
        if(this.hasEquippedPassive("Passive_sgc"))for(this.shengongShovelTimer+=e; this.shengongShovelTimer>=f;
        ){
            if(0===this.deps.getClearableGrassCells().length){
                this.shengongShovelTimer=f;
                break
            }this.shengongShovelTimer-=f;
            var i=this.deps.tryGrantShovelToHand(),s=!i&&this.deps.tryAutoClearRandomGrass();
            (i||s)&&(this.deps.playIconPulse("Passive_sgc"),this.deps.trackItemTrigger("Passive_sgc",i?"grant_shovel":"clear_grass"))
        }
    }
    updateZhaohunBanner() {
        var e=this.deps.getSimulator();
        e&&!this.zhaohunBannerTriggered&&this.hasEquippedPassive("Passive_zhf")&&(e.tryTriggerZhaohunBanner("Passive_zhf",l.triggerDistanceCells,l.routeEnemyCountThreshold)&&(this.zhaohunBannerTriggered=!0,a.playEvent("battle.item.zhaohun"),this.deps.playIconPulse("Passive_zhf"),this.deps.setItemIconOpacity("Passive_zhf",.2)))
    }
    hasAliveMonsterTarget(e) {
        var i=this;
        return e.hasRuntimeUnitMatching((function(e){
            return i.canPassiveTargetMonster(e)
        }))
    }
    hasAbsorbableMonsterTarget(e) {
        var i=this;
        return e.hasRuntimeUnitMatching((function(e){
            return i.canPassiveTargetMonster(e)&&"boss"!==e.monsterLabel&&"monster_boss_001"!==e.configId
        }))
    }
    canPassiveTargetMonster(e) {
        var i,s,t;
        if("monster"!==e.side||e.hp<=0)return!1;
        if((null!=(i=e.spawnJumpTimer)?i:0)>0)return!1;
        if((null!=(s=e.pathIndex)?s:0)<1)return!1;
        var n=null==(t=e.path)?void 0:t[0];
        return!n||e.cell.x!==n.x||e.cell.y!==n.y
    }
    refreshTimedPassiveCooldowns() {
        this.hasEquippedActive("active_yzyjp")&&this.deps.setCooldownOverlay("active_yzyjp",r,this.yangzhiBottleCooldownRemaining),this.hasEquippedActive("active_tcl")&&this.deps.setCooldownOverlay("active_tcl",u,this.taichuTokenCooldownRemaining),this.hasEquippedActive("active_pgb")&&this.deps.setCooldownOverlay("active_pgb",d,this.judgeBrushCooldownRemaining),this.hasEquippedPassive("Passive_jhxz")&&this.deps.setCooldownOverlay("Passive_jhxz",o,o-this.jiuhuanPantaoTimer),this.hasEquippedPassive("Passive_kxs")&&this.deps.setCooldownOverlay("Passive_kxs",g.intervalSeconds,g.intervalSeconds-this.kunxianRopeTimer),this.hasEquippedPassive("Passive_zjhl")&&this.deps.setCooldownOverlay("Passive_zjhl",v.intervalSeconds,v.intervalSeconds-this.zijinHuluTimer),this.hasEquippedPassive("Passive_dfz")&&this.deps.setCooldownOverlay("Passive_dfz",c.intervalSeconds,c.intervalSeconds-this.dingfengzhuTimer),this.hasEquippedPassive("Passive_sgc")&&this.deps.setCooldownOverlay("Passive_sgc",f,f-this.shengongShovelTimer)
    }
}

const e = BattleItemEffectController;

// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHeroCompositionController.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Vec3 } from 'cc';
import { AudioManager } from './AudioManager';
import { BattleHeroComposeSystem } from './BattleHeroComposeSystem';
import { BattleItemTipsDataBuilder } from './BattleItemTipsData';
import { getDefaultBattleWeaponIdForHero, getBattleWeaponDefinition, canHeroEquipBattleWeapon, getBattleWeaponEquipScore } from './BattleWeaponCatalog';
import { BattleLoadoutProvider } from './BattleLoadoutProvider';
import { resolveHeroCombatStatsFromConfig } from './HeroCombatStatsResolver';
import { isWeaponFragmentSystemEnabled } from './ReleaseFeatureFlags';

const t = createForOfIteratorHelperLoose;
const o = cclegacy;
const n = Vec3;
const r = AudioManager;
const i = BattleHeroComposeSystem;
const l = BattleItemTipsDataBuilder;
const s = getDefaultBattleWeaponIdForHero;
const u = getBattleWeaponDefinition;
const a = canHeroEquipBattleWeapon;
const p = getBattleWeaponEquipScore;
const d = BattleLoadoutProvider;
const c = resolveHeroCombatStatsFromConfig;
const g = isWeaponFragmentSystemEnabled;

var v = {tian:"tile_yellow",di:"tile_blue",youming:"tile_purple"};

export class BattleHeroCompositionController {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.groups=[],this.activeGroupIds=new Set,this.activeGroupLevels=new Map,this.deps=e
    }
    clear() {
        this.groups=[],this.activeGroupIds.clear(),this.activeGroupLevels.clear()
    }
    refresh(e) {
        var t,o,n=this,r=this.deps.getSimulator(),l=null!=(t=null!=e?e:null==r?void 0:r.getSnapshot().units)?t:[],s=this.deps.configs.getHeroRecipes(),u=i.compose(l,s);
        this.groups=u,this.syncHeroComposeWeapons(u);
        var a=u.map((function(e){
            var t;
            return{
                groupId:e.groupId,unitUids:e.unitUids,cells:e.cells,frame:n.getHeroComposeFrame(e),heroUnitId:e.recipe.heroUnitId,weaponId:n.getHeroComposeWeaponId(e),level:null!=(t=null==r?void 0:r.getHeroComposeExp(e.groupId).level)?t:1,maxLevel:null==r?void 0:r.getHeroComposeMaxLevel()
            }
        }));
        this.syncHeroComposeVoices(a.map((function(e){
            return{
                groupId:e.groupId,heroUnitId:e.heroUnitId,level:e.level
            }
        }))),null==(o=this.deps.getBoardView())||o.setHeroComposeGroups(a)
    }
    getHeroComposeFrame(e) {
        var t;
        if(e.recipe.frame)return e.recipe.frame;
        var o=null!=(t=this.deps.configs.getUnit(e.recipe.heroUnitId).summonRealm)?t:"di";
        return v[o]
    }
    findByUnitUid(e) {
        var t;
        return null!=(t=this.groups.find((function(t){
            return t.unitUids.includes(e)
        })))?t:null
    }
    findByCell(e) {
        var t;
        return null!=(t=this.groups.find((function(t){
            return t.cells.some((function(t){
                return t.x===e.x&&t.y===e.y
            }))
        })))?t:null
    }
    getHeroUnitIdByUnitUid(e) {
        var t,o;
        return null!=(t=null==(o=this.findByUnitUid(e))?void 0:o.recipe.heroUnitId)?t:null
    }
    getWeaponIdByUnitUid(e) {
        var t,o,n=this.findByUnitUid(e);
        return n&&null!=(t=null==(o=this.deps.getSimulator())?void 0:o.getHeroComposeWeapon(n.groupId))?t:null
    }
    showGroupTipsById(e) {
        var t=this.groups.find((function(t){
            return t.groupId===e
        }));
        t&&this.showGroupTips(t)
    }
    showGroupTips(e) {
        var t;
        this.deps.clearDragGuides();
        var o=this.deps.getSimulator(),n=this.deps.getBoardView(),r=null!=(t=null==o?void 0:o.getHeroComposeWeapon(e.groupId))?t:null,i=null==o?void 0:o.getHeroComposeExp(e.groupId),s=null==o?void 0:o.getHeroComposeMaxLevel(),u=l.fromHeroComposeGroup(this.deps.configs,e.recipe,r,i,this.deps.getStatTipsModifiers(),{
            heroComposeMaxLevel:s,heroComposeMaxLevelStateEnabled:void 0!==s
        });
        this.applyActiveEffectIconsToUnitTips(u);
        var a=this.getGroupWorldPosition(e);
        this.deps.itemTipsView.show(u,a),null==n||n.showAttackRangeAtCell(e.cells[0],this.getHeroComposeRange(e),this.deps.getWenquRangeBonus())
    }
    getHeroComposeRange(e) {
        var t,o,n=this.deps.configs.getUnit(e.recipe.heroUnitId),r=null==(t=this.deps.getSimulator())?void 0:t.getHeroComposeExp(e.groupId),i=Math.max(1,null!=(o=null==r?void 0:r.level)?o:n.level);
        return c(e.recipe.heroUnitId,n,i).range
    }
    applyActiveEffectIconsToUnitTips(e) {
        var t,o=this.deps.getActiveStatBuffItemIds();
        0!==o.length&&(e.activeEffectIcons=[].concat(null!=(t=e.activeEffectIcons)?t:[],o.map((function(e){
            var t=l.getBattleItemIconPath(e);
            return t?{
                itemId:e,iconPath:t
            }:null
        })).filter((function(e){
            return!!e
        }))))
    }
    syncHeroComposeVoices(e) {
        for(var o,n=t(e); !(o=n()).done;
        ){
            var i=o.value,l=this.activeGroupLevels.get(i.groupId);
            this.activeGroupIds.has(i.groupId)?void 0!==l&&i.level>l&&r.playHeroLevelUpVoice(i.heroUnitId):r.playHeroComposeVoice(i.heroUnitId)
        }this.activeGroupIds.clear(),this.activeGroupLevels.clear();
        for(var s,u=t(e); !(s=u()).done;
        ){
            var a=s.value;
            this.activeGroupIds.add(a.groupId),this.activeGroupLevels.set(a.groupId,a.level)
        }
    }
    syncHeroComposeWeapons(e) {
        var o=this.deps.getSimulator();
        if(o)for(var n,r=t(e); !(n=r()).done;
        ){
            var i=n.value,l=this.getHeroComposeWeaponId(i);
            o.setHeroComposeWeapon(i.groupId,l)
        }
    }
    getHeroComposeWeaponId(e) {
        var t,o=this.deps.getSimulator(),n=e.recipe.heroUnitId,r=this.getAllowedCurrentWeaponId(n,null!=(t=null==o?void 0:o.getHeroComposeWeapon(e.groupId))?t:null),i=g()?this.getAllowedCurrentWeaponId(n,this.deps.getEquippedWeaponIdForHero(n)):null;
        if(i)return i;
        var l=g()?this.getBestOwnedWeaponIdForHero(n):null,u=this.pickBetterWeaponId(l,s(n));
        return this.pickBetterWeaponId(r,u)
    }
    getAllowedCurrentWeaponId(e,t) {
        if(!t)return null;
        if(!g())return t;
        var o=u(t);
        return o&&a(e,o)&&("gray"===o.quality||d.getOwnedWeaponIds().has(o.id))?o.id:null
    }
    getBestOwnedWeaponIdForHero(e) {
        for(var o,n=null,r=Number.NEGATIVE_INFINITY,i=t(d.getOwnedWeaponIds()); !(o=i()).done;
        ){
            var l=o.value,s=u(l);
            if(s&&a(e,s)){
                var c=p(s.id);
                c>r&&(r=c,n=s.id)
            }
        }return n
    }
    pickBetterWeaponId(e,t) {
        return e?t?p(e)>=p(t)?e:t:e:t
    }
    getGroupWorldPosition(e) {
        var t=this.deps.getBoardView(),o=e.cells.map((function(e){
            var o;
            return null!=(o=null==t?void 0:t.getBoardCellWorldPosition(e))?o:null
        })).filter((function(e){
            return!!e
        }));
        if(0===o.length)return new n(0,0,0);
        var r=o.reduce((function(e,t){
            return e.x+=t.x,e.y+=t.y,e.z+=t.z,e
        }),new n(0,0,0));
        return new n(r.x/o.length,r.y/o.length,r.z/o.length)
    }
}

const e = BattleHeroCompositionController;

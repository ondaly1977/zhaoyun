// @ts-nocheck
// 逆向生成自 chunks:///_virtual/CreatorStudioController.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Color, isValid, Tween, view, BlockInputEvents, Node, Label, tween, Button, UITransform, Graphics } from 'cc';
import { BattleGridRules } from './BattleGridRules';
import { GameLocalStorage } from './GameLocalStorage';
import { isCreatorModeEnabled } from './CreatorProgressService';

const e = extendsHelper;
const i = createForOfIteratorHelperLoose;
const n = cclegacy;
const o = Color;
const r = isValid;
const s = Tween;
const a = view;
const l = BlockInputEvents;
const h = Node;
const u = Label;
const c = tween;
const p = Button;
const d = UITransform;
const f = Graphics;
const v = BattleGridRules;
const g = GameLocalStorage;
const b = isCreatorModeEnabled;

var m = "CreatorStudioRoot";
var y = "creator_scenario_v1";
var C = new o(35,31,25,248);
var B = new o(191,151,82,255);
var P = new o(79,66,47,255);
var w = new o(157,112,48,255);
var M = new o(255,244,214,255);
var T = new o(204,191,162,255);
var E = new o(135,58,45,255);
var L = new o(55,116,72,255);

export class CreatorStudioController {
    [key: string]: any;
    static [key: string]: any;
    constructor(t,e) {
        this.root=null,this.launchButton=null,this.launchLabel=null,this.panel=null,this.paintLayer=null,this.tab="quick",this.tool="none",this.selectedUnitId="blade_lv5",this.selectedLevel=5,this.heroPage=0,this.bossPage=0,this.selectedBossId="boss_001",this.enemyHpMultiplier=1,this.playerAttackMultiplier=1,this.monsterSpeedMultiplier=1,this.playerCoreInvincible=!1,this.routeDraft=[],this.recording=!1,this.undoStack=[],this.initialScenario=null,this.lastPaintCellKey="",this.gestureSnapshotTaken=!1,this.disposed=!1,this.parent=t,this.port=e
    }
    static attach(e,i) {
        if(!b()||e.getChildByName(m))return null;
        var n=new t(e,i);
        return n.build(),n
    }
    dispose() {
        if(!this.disposed){
            this.disposed=!0;
            var t=this.root;
            if(this.root=null,this.launchButton=null,this.launchLabel=null,this.panel=null,this.paintLayer=null,this.undoStack=[],this.routeDraft=[],r(this.parent,!0)&&this.port.setRecordingUiHidden(!1),r(t,!0)){
                var e=t.getChildByName("CreatorToast");
                r(e,!0)&&s.stopAllByTarget(e),t.removeFromParent(),t.destroy()
            }
        }
    }
    build() {
        var t,e,i=this,n=a.getVisibleSize(),o=this.createNode(m,this.parent,0,0,n.width,n.height);
        o.setSiblingIndex(this.parent.children.length-1),this.root=o,this.paintLayer=this.createNode("CreatorPaintLayer",o,0,0,n.width,n.height),this.paintLayer.addComponent(l),this.paintLayer.on(h.EventType.TOUCH_START,this.onPaintStart,this),this.paintLayer.on(h.EventType.TOUCH_MOVE,this.onPaintMove,this),this.paintLayer.on(h.EventType.TOUCH_END,this.onPaintEnd,this),this.paintLayer.on(h.EventType.TOUCH_CANCEL,this.onPaintEnd,this),this.paintLayer.active=!1;
        var r=n.width/2-46-12,s=n.height/2-185;
        this.launchButton=this.createButton(o,"创作",r,s,92,54,(function(){
            return i.onLaunchTap()
        }),!0),this.launchLabel=null!=(t=null==(e=this.launchButton.getChildByName("Label"))?void 0:e.getComponent(u))?t:null,this.initialScenario=this.captureScenario()
    }
    onLaunchTap() {
        var t;
        if(this.recording)return this.recording=!1,this.port.setRecordingUiHidden(!1),this.port.setPaused(!0),this.setLaunchButtonRecordingPosition(!1),this.setLaunchText("创作"),void this.openPanel();
        "none"!==this.tool&&this.stopPainting(),null!=(t=this.panel)&&t.active?this.closePanel(!0):this.openPanel()
    }
    openPanel() {
        this.port.setPaused(!0),this.stopPainting(),this.rebuildPanel(),this.panel&&(this.panel.active=!0),this.setLaunchText("关闭")
    }
    closePanel(t) {
        this.panel&&(this.panel.active=!1),this.setLaunchText("创作"),t&&this.port.setPaused(!1)
    }
    rebuildPanel() {
        var t,e,i=this;
        if(null==(t=this.panel)||t.removeFromParent(),null==(e=this.panel)||e.destroy(),this.root){
            var n=a.getVisibleSize(),o=Math.min(660,n.width-28),r=Math.min(900,n.height-90),s=this.createNode("CreatorPanel",this.root,0,0,o,r);
            s.addComponent(l),this.drawPanel(s,o,r,C,B,18),this.panel=s,this.createLabel(s,"达人创作台",0,r/2-38,32,M,o-120,52),this.createLabel(s,"编辑时战斗自动暂停",0,r/2-72,19,T,o-80,32);
            var h=r/2-118;
            [{
                id:"quick",label:"布阵"
            },{
                id:"hero",label:"英雄"
            },{
                id:"map",label:"地图"
            },{
                id:"battle",label:"战斗"
            },{
                id:"preset",label:"预设"
            }].forEach((function(t,e){
                i.createButton(s,t.label,126*e-252,h,116,54,(function(){
                    return i.switchTab(t.id)
                }),!1,i.tab===t.id)
            }));
            var u=h-60;
            "quick"===this.tab?this.buildQuickTab(s,u,o,r):"hero"===this.tab?this.buildHeroTab(s,u,o,r):"map"===this.tab?this.buildMapTab(s,u,o,r):"battle"===this.tab?this.buildBattleTab(s,u,o,r):this.buildPresetTab(s,u,o,r)
        }
    }
    switchTab(t) {
        this.tab=t,this.rebuildPanel()
    }
    buildQuickTab(t,e,i,n) {
        var o=this,r=e;
        this.createLabel(t,"选择等级",-245,r,22,T,120,42);
        for(var s=function(e){
            o.createButton(t,e+"级",96*(e-1)-112,r,82,44,(function(){
                o.selectedLevel=e; var t=o.selectedUnitId.split("_lv")[0];
                ["blade","spear","bow","hammer"].includes(t)&&(o.selectedUnitId=t+"_lv"+e),o.rebuildPanel()
            }),!1,o.selectedLevel===e)
        },a=1;
        a<=5;
        a+=1)s(a);
        r-=58,[{
            id:"blade_lv"+this.selectedLevel,label:"刀"
        },{
            id:"spear_lv"+this.selectedLevel,label:"枪"
        },{
            id:"bow_lv"+this.selectedLevel,label:"弓"
        },{
            id:"hammer_lv"+this.selectedLevel,label:"锤"
        }].forEach((function(e,i){
            o.createButton(t,e.label,150*i-225,r,130,48,(function(){
                o.selectedUnitId=e.id,o.rebuildPanel()
            }),!1,o.selectedUnitId===e.id)
        })),r-=64,this.createButton(t,"铺满当前单位",-160,r,290,52,(function(){
            return o.fillBoard(o.selectedUnitId)
        })),this.createButton(t,"随机布阵",160,r,290,52,(function(){
            return o.randomFill()
        })),r-=64,this.createButton(t,"画笔放置",-210,r,180,50,(function(){
            return o.startPainting("place")
        }),!1,!1,L),this.createButton(t,"橡皮擦",0,r,180,50,(function(){
            return o.startPainting("erase")
        })),this.createButton(t,"清空单位",210,r,180,50,(function(){
            return o.clearUnits()
        }),!1,!1,E),r-=68,this.createButton(t,"全体升一级",-160,r,290,52,(function(){
            return o.upgradeAll(!1)
        })),this.createButton(t,"全体满级",160,r,290,52,(function(){
            return o.upgradeAll(!0)
        })),r-=64,this.createButton(t,"开启全部地块",-160,r,290,52,(function(){
            return o.openAllCells()
        })),this.createButton(t,"撤销上一步",160,r,290,52,(function(){
            return o.undo()
        })),r-=64,this.createButton(t,"恢复进入时状态",-160,r,290,52,(function(){
            return o.restoreInitial()
        })),this.createButton(t,"开始拍摄",160,r,290,52,(function(){
            return o.startRecording()
        }),!1,!1,L),r-=64,this.createButton(t,"保存方案",-160,r,290,50,(function(){
            return o.saveScenario()
        })),this.createButton(t,"载入方案",160,r,290,50,(function(){
            return o.loadScenario()
        })),this.createLabel(t,"所有改动只保存在当前创作会话，不写入玩家进度",0,-n/2+30,18,T,600,32)
    }
    buildHeroTab(t,e,i,n) {
        var o=this,r=this.getOptions("hero"),s=Math.max(1,Math.ceil(r.length/8));
        this.heroPage=Math.max(0,Math.min(s-1,this.heroPage));
        var a=r.slice(8*this.heroPage,8*(this.heroPage+1));
        this.createLabel(t,"选择英雄后可单格放置，也可一键铺满",0,e,21,T,580,40);
        var l=e-58;
        a.forEach((function(e,i){
            var n=i%2,r=Math.floor(i/2);
            o.createButton(t,e.name,0===n?-160:160,l-62*r,290,50,(function(){
                o.selectedUnitId=e.id,o.rebuildPanel()
            }),!1,o.selectedUnitId===e.id)
        })),l-=260,this.createButton(t,"上一页",-210,l,170,48,(function(){
            o.heroPage=Math.max(0,o.heroPage-1),o.rebuildPanel()
        })),this.createLabel(t,this.heroPage+1+" / "+s,0,l,21,M,100,42),this.createButton(t,"下一页",210,l,170,48,(function(){
            o.heroPage=Math.min(s-1,o.heroPage+1),o.rebuildPanel()
        })),l-=68,this.createButton(t,"画笔放英雄",-160,l,290,52,(function(){
            return o.startPainting("place")
        }),!1,!1,L),this.createButton(t,"铺满该英雄",160,l,290,52,(function(){
            return o.fillBoard(o.selectedUnitId)
        })),l-=66,this.createButton(t,"随机英雄阵",0,l,610,52,(function(){
            return o.randomHeroFill()
        })),this.createLabel(t,"创作模式允许英雄直接放置，不要求先组成文字",0,-n/2+30,18,T,600,32)
    }
    buildMapTab(t,e,i,n) {
        var o=this,r=e;
        this.createLabel(t,"用画笔开启或封闭地块；核心、出生点和怪物路线已保护",0,r,20,T,610,44),r-=66,this.createButton(t,"开启地块画笔",-160,r,290,54,(function(){
            return o.startPainting("open_cell")
        }),!1,!1,L),this.createButton(t,"封闭地块画笔",160,r,290,54,(function(){
            return o.startPainting("close_cell")
        }),!1,!1,E),r-=72,this.createButton(t,"全部开启",-160,r,290,52,(function(){
            return o.openAllCells()
        })),this.createButton(t,"全部封闭",160,r,290,52,(function(){
            return o.closeAllCells()
        })),r-=66,this.createButton(t,"随机地图",-160,r,290,52,(function(){
            return o.randomizeMap()
        })),this.createButton(t,"反选地块",160,r,290,52,(function(){
            return o.invertMap()
        })),r-=66,this.createButton(t,"设置我方核心",-160,r,290,52,(function(){
            return o.startPainting("set_player_core")
        })),this.createButton(t,"设置敌人出生点",160,r,290,52,(function(){
            return o.startPainting("set_enemy_spawn")
        })),r-=66,this.createButton(t,"手绘敌人路线",0,r,610,52,(function(){
            return o.startPainting("draw_enemy_route")
        }),!1,!1,w),r-=66,this.createButton(t,"清空单位",-160,r,290,52,(function(){
            return o.clearUnits()
        }),!1,!1,E),this.createButton(t,"恢复原地图",160,r,290,52,(function(){
            return o.restoreInitial()
        })),this.createLabel(t,"路线会自动补齐相邻格，并保护核心和出生点",0,-n/2+30,18,T,600,32)
    }
    buildBattleTab(t,e,i,n) {
        var o=this,r=e;
        this.createLabel(t,"敌人血量",-245,r,21,T,120,42),[1,5,20].forEach((function(e,i){
            o.createButton(t,e+"倍",160*i-90,r,140,46,(function(){
                o.enemyHpMultiplier=e,o.rebuildPanel()
            }),!1,o.enemyHpMultiplier===e)
        })),r-=62,this.createButton(t,"召唤10只怪",-210,r,180,50,(function(){
            return o.spawnMonsters(10)
        })),this.createButton(t,"召唤30只怪",0,r,180,50,(function(){
            return o.spawnMonsters(30)
        })),this.createButton(t,"清空敌人",210,r,180,50,(function(){
            return o.clearEnemies()
        }),!1,!1,E),r-=64;
        var s=this.port.getBossOptions(),a=Math.max(1,Math.ceil(s.length/3));
        this.bossPage=Math.max(0,Math.min(a-1,this.bossPage)),s.slice(3*this.bossPage,3*(this.bossPage+1)).forEach((function(e,i){
            o.createButton(t,e.name,210*i-210,r,190,48,(function(){
                o.selectedBossId=e.id,o.rebuildPanel()
            }),!1,o.selectedBossId===e.id)
        })),r-=60,this.createButton(t,"上批Boss",-210,r,170,46,(function(){
            o.bossPage=Math.max(0,o.bossPage-1),o.rebuildPanel()
        })),this.createButton(t,"召唤所选 Boss",0,r,230,46,(function(){
            return o.spawnBoss()
        })),this.createButton(t,"下批Boss",210,r,170,46,(function(){
            o.bossPage=Math.min(a-1,o.bossPage+1),o.rebuildPanel()
        })),r-=64,this.createButton(t,"立即下一波",-210,r,180,48,(function(){
            return o.startNextWave()
        })),this.createButton(t,"无限粮草",0,r,180,48,(function(){
            return o.grantUnlimitedRice()
        })),this.createButton(t,this.playerCoreInvincible?"核心无敌：开":"核心无敌：关",210,r,180,48,(function(){
            return o.toggleCoreInvincible()
        }),!1,this.playerCoreInvincible),r-=64,this.createLabel(t,"我方伤害",-245,r,20,T,120,42),[1,3,10].forEach((function(e,i){
            o.createButton(t,e+"倍",160*i-90,r,140,44,(function(){
                return o.setAttackMultiplier(e)
            }),!1,o.playerAttackMultiplier===e)
        })),r-=58,this.createLabel(t,"怪物速度",-245,r,20,T,120,42),[.5,1,2].forEach((function(e,i){
            o.createButton(t,e+"倍",160*i-90,r,140,44,(function(){
                return o.setMonsterSpeed(e)
            }),!1,o.monsterSpeedMultiplier===e)
        })),this.createLabel(t,"这些参数只作用于当前创作战斗",0,-n/2+30,18,T,600,32)
    }
    buildPresetTab(t,e,i,n) {
        var o=this;
        ["万箭齐发","刀兵人海","全英雄登场","随机大乱斗","孙悟空军团","一级兵挑战Boss","四格极限生存","Boss车轮战","心形英雄阵","满屏最高级单位"].forEach((function(i,n){
            var r=n%2,s=Math.floor(n/2);
            o.createButton(t,i,0===r?-160:160,e-62*s,290,50,(function(){
                return o.applyPreset(i)
            }),!1,!1,s%2==0?P:w)
        })),this.createLabel(t,"预设会同时调整地图、阵容和必要的战斗参数",0,-n/2+30,18,T,600,32)
    }
    startPainting(t) {
        "place"!==t||this.findOption(this.selectedUnitId)||(this.selectedUnitId="blade_lv"+this.selectedLevel),this.tool=t,this.routeDraft=[],this.gestureSnapshotTaken=!1,this.panel&&(this.panel.active=!1),this.paintLayer&&(this.paintLayer.active=!0),this.setLaunchText("完成"),this.showToast(this.getToolHint(t))
    }
    stopPainting() {
        this.tool="none",this.lastPaintCellKey="",this.gestureSnapshotTaken=!1,this.routeDraft=[],this.paintLayer&&(this.paintLayer.active=!1)
    }
    onPaintStart(t) {
        this.gestureSnapshotTaken=!1,this.lastPaintCellKey="","draw_enemy_route"===this.tool&&(this.routeDraft=[]),this.paintAtEvent(t)
    }
    onPaintMove(t) {
        this.paintAtEvent(t)
    }
    onPaintEnd() {
        if("draw_enemy_route"===this.tool&&this.routeDraft.length>0){
            var t=this.port.getMapTopology();
            this.port.applyMapTopology(e({

            },t,{
                enemyRoute:this.routeDraft.map((function(t){
                    return e({

                    },t)
                }))
            })),this.showToast("敌人路线已更新")
        }this.lastPaintCellKey="",this.gestureSnapshotTaken=!1,this.routeDraft=[]
    }
    paintAtEvent(t) {
        var i=t.getUILocation(),n=this.port.getCellAtUiLocation(i.x,i.y),o="set_player_core"===this.tool||"set_enemy_spawn"===this.tool||"draw_enemy_route"===this.tool;
        if(n&&(o?this.isInsideMap(n):this.isEditableCell(n))){
            var r=v.key(n);
            if(r!==this.lastPaintCellKey)if(this.gestureSnapshotTaken||(this.pushUndo(),this.gestureSnapshotTaken=!0),this.lastPaintCellKey=r,"place"===this.tool)this.port.placeUnit(this.selectedUnitId,n);
            else if("erase"===this.tool)this.port.removeUnitAt(n);
            else if("open_cell"===this.tool)this.port.setCellEnabled(n,!0);
            else if("close_cell"===this.tool)this.port.removeUnitAt(n),this.port.setCellEnabled(n,!1);
            else if("set_player_core"===this.tool){
                var s=this.port.getMapTopology();
                this.port.applyMapTopology(e({

                },s,{
                    playerCoreCell:e({

                    },n)
                }))
            }else if("set_enemy_spawn"===this.tool){
                var a=this.port.getMapTopology();
                this.port.applyMapTopology(e({

                },a,{
                    enemySpawnCell:e({

                    },n)
                }))
            }else"draw_enemy_route"===this.tool&&this.routeDraft.push(e({

            },n))
        }
    }
    fillBoard(t) {
        var e=this;
        this.findOption(t)?this.runAction((function(){
            return e.fillBoardRaw(t)
        }),"布阵完成"):this.showToast("未找到这个单位")
    }
    randomFill() {
        var t=this;
        this.runAction((function(){
            var e=t.port.getEditableCells(),i=t.getOptions("soldier").filter((function(e){
                return e.level===t.selectedLevel
            })),n=t.getOptions("hero");
            t.fillRandomRaw(e,[].concat(i,n))
        }),"随机阵容已生成")
    }
    randomHeroFill() {
        var t=this;
        this.runAction((function(){
            var e=t.port.getEditableCells();
            t.fillRandomRaw(e,t.getOptions("hero"))
        }),"随机英雄阵已生成")
    }
    upgradeAll(t) {
        var e=this;
        this.runAction((function(){
            return e.port.upgradeAllUnits(t)
        }),t?"全部单位已满级":"全部单位已升级")
    }
    spawnMonsters(t) {
        this.port.spawnMonsters(t,this.enemyHpMultiplier),this.showToast("已召唤 "+t+" 只怪")
    }
    spawnBoss() {
        this.port.spawnBoss(this.selectedBossId,this.enemyHpMultiplier),this.showToast("Boss 已登场")
    }
    clearEnemies() {
        this.port.clearEnemies(),this.showToast("敌人已清空")
    }
    startNextWave() {
        this.port.startNextWave(),this.showToast("下一波已启动")
    }
    grantUnlimitedRice() {
        this.port.grantUnlimitedRice(),this.showToast("已补充大量粮草")
    }
    toggleCoreInvincible() {
        this.playerCoreInvincible=!this.playerCoreInvincible,this.port.setPlayerCoreInvincible(this.playerCoreInvincible),this.rebuildPanel()
    }
    setAttackMultiplier(t) {
        this.playerAttackMultiplier=t,this.port.setPlayerAttackMultiplier(t),this.rebuildPanel()
    }
    setMonsterSpeed(t) {
        this.monsterSpeedMultiplier=t,this.port.setMonsterSpeedMultiplier(t),this.rebuildPanel()
    }
    clearUnits() {
        var t=this;
        this.runAction((function(){
            return t.removeAllUnits()
        }),"单位已清空")
    }
    openAllCells() {
        var t=this;
        this.runAction((function(){
            return t.port.setCellsEnabled(t.port.getEditableCells(),!0)
        }),"地块已全部开启")
    }
    closeAllCells() {
        var t=this;
        this.runAction((function(){
            t.removeAllUnits(),t.port.setCellsEnabled(t.port.getEditableCells(),!1)
        }),"可编辑地块已全部封闭")
    }
    randomizeMap() {
        var t=this;
        this.runAction((function(){
            for(var e,n=t.port.getEditableCells(),o=new Set(n.filter((function(){
                return Math.random()>=.38
            })).map(v.key)),r=t.port.getPlayerUnits(),s=i(r); !(e=s()).done;
            ){
                var a=e.value;
                o.has(v.key(a.cell))||t.port.removeUnitAt(a.cell)
            }t.port.setCellsEnabled(n,!1),t.port.setCellsEnabled(n.filter((function(t){
                return o.has(v.key(t))
            })),!0)
        }),"随机地图已生成")
    }
    invertMap() {
        var t=this;
        this.runAction((function(){
            for(var e,n=t.port.getEditableCells(),o=n.filter((function(e){
                return!t.port.isCellEnabled(e)
            })),r=n.filter((function(e){
                return t.port.isCellEnabled(e)
            })),s=function(){
                var i=e.value; r.some((function(t){
                    return v.sameCell(t,i.cell)
                }))&&t.port.removeUnitAt(i.cell)
            },a=i(t.port.getPlayerUnits());
            !(e=a()).done;
            )s();
            t.port.setCellsEnabled(r,!1),t.port.setCellsEnabled(o,!0)
        }),"地块已反选")
    }
    applyPreset(t) {
        var e=this;
        this.runAction((function(){
            var n=e.port.getEditableCells(),o=e.getOptions("hero"),r=e.getOptions("soldier").filter((function(t){
                return 5===t.level
            }));
            if("万箭齐发"===t)return e.fillBoardRaw("bow_lv5"),e.port.setPlayerAttackMultiplier(3),e.playerAttackMultiplier=3,e.port.clearEnemies(),void e.port.spawnMonsters(30,5);
            if("刀兵人海"===t)return e.fillBoardRaw("blade_lv5"),e.port.clearEnemies(),void e.port.spawnMonsters(30,3);
            if("全英雄登场"!==t){
                if("随机大乱斗"===t)return e.fillRandomRaw(n,[].concat(r,o)),e.port.clearEnemies(),void e.port.spawnMonsters(30,5);
                if("孙悟空军团"===t)return e.fillBoardRaw("hero_wukong"),e.port.clearEnemies(),void e.port.spawnBoss(e.selectedBossId,10);
                if("一级兵挑战Boss"===t){
                    var s=e.getOptions("soldier").filter((function(t){
                        return 1===t.level
                    }));
                    return e.fillRandomRaw(n,s),e.port.clearEnemies(),e.port.setPlayerAttackMultiplier(1),e.playerAttackMultiplier=1,void e.port.spawnBoss(e.selectedBossId,Math.max(1,e.enemyHpMultiplier))
                }if("四格极限生存"===t){
                    var a=e.port.getMapTopology(),l=[].concat(n).sort((function(t,e){
                        return v.distance(t,a.playerCoreCell)-v.distance(e,a.playerCoreCell)
                    })).slice(0,4);
                    return e.removeAllUnits(),e.port.setCellsEnabled(n,!1),e.port.setCellsEnabled(l,!0),l.forEach((function(t,i){
                        e.port.placeUnit(i%2==0?"bow_lv5":"blade_lv5",t)
                    })),e.port.setPlayerCoreInvincible(!1),e.playerCoreInvincible=!1,e.port.clearEnemies(),void e.port.spawnMonsters(30,5)
                }if("Boss车轮战"===t)return e.port.clearEnemies(),void e.port.spawnBossSequence(e.port.getBossOptions().slice(0,6).map((function(t){
                    return t.id
                })),Math.max(1,e.enemyHpMultiplier));
                if("心形英雄阵"===t){
                    var h=e.port.getAllCells(),u=Math.max.apply(Math,[1].concat(h.map((function(t){
                        return t.x
                    })))),c=Math.max.apply(Math,[1].concat(h.map((function(t){
                        return t.y
                    })))),p=n.filter((function(t){
                        var e=t.x/u*2.4-1.2,i=(c-t.y)/c*2.4-1.1,n=e*e+i*i-1;
                        return n*n*n-e*e*i*i*i<=0
                    }));
                    return e.removeAllUnits(),e.port.setCellsEnabled(n,!1),e.port.setCellsEnabled(p,!0),void p.forEach((function(t,i){
                        var n=o[i%Math.max(1,o.length)];
                        n&&!e.isCellOccupied(t)&&e.port.placeUnit(n.id,t)
                    }))
                }e.fillRandomRaw(n,r),e.port.clearEnemies(),e.port.spawnBoss(e.selectedBossId,20)
            }else{
                e.port.setCellsEnabled(n,!0),e.removeAllUnits();
                for(var d,f=0,g=i(o); !(d=g()).done;
                )for(var b=d.value; f<n.length;
                ){
                    var m=n[f];
                    if(f+=1,!e.isCellOccupied(m)&&e.port.placeUnit(b.id,m))break
                }
            }
        }),t+" 已生成")
    }
    fillBoardRaw(t) {
        var e=this.port.getEditableCells();
        this.port.setCellsEnabled(e,!0),this.removeAllUnits();
        for(var n,o=i(e); !(n=o()).done;
        ){
            var r=n.value;
            this.isCellOccupied(r)||this.port.placeUnit(t,r)
        }
    }
    fillRandomRaw(t,e) {
        this.port.setCellsEnabled(t,!0),this.removeAllUnits();
        for(var n,o=i(t); !(n=o()).done;
        ){
            var r=n.value;
            if(!this.isCellOccupied(r)){
                var s=e[Math.floor(Math.random()*e.length)];
                s&&this.port.placeUnit(s.id,r)
            }
        }
    }
    isCellOccupied(t) {
        return this.port.getPlayerUnits().some((function(e){
            return v.sameCell(e.cell,t)
        }))
    }
    startRecording() {
        this.stopPainting(),this.panel&&(this.panel.active=!1),this.recording=!0,this.port.setRecordingUiHidden(!0),this.port.setPaused(!1),this.setLaunchButtonRecordingPosition(!0),this.setLaunchText("编辑"),this.showToast("已进入拍摄模式")
    }
    saveScenario() {
        try{
            g.setItem(y,JSON.stringify(this.captureScenario())),this.showToast("方案已保存到浏览器")
        }catch(t){
            console.warn("[CreatorStudio] Failed to save scenario.",t),this.showToast("保存失败")
        }
    }
    loadScenario() {
        try{
            var t=g.getItem(y),e=t?JSON.parse(t):null;
            if(!e||1!==e.version)return void this.showToast("没有可载入的方案");
            if(e.mapId!==this.port.getMapId())return void this.showToast("方案地图与当前关卡不一致");
            this.pushUndo(),this.restoreScenario(e),this.showToast("方案已载入")
        }catch(t){
            console.warn("[CreatorStudio] Failed to load scenario.",t),this.showToast("方案数据无效")
        }
    }
    restoreInitial() {
        this.initialScenario&&(this.pushUndo(),this.restoreScenario(this.initialScenario),this.showToast("已恢复进入时状态"))
    }
    undo() {
        var t=this.undoStack.pop();
        t?(this.restoreScenario(t),this.showToast("已撤销")):this.showToast("没有可以撤销的操作")
    }
    runAction(t,e) {
        this.pushUndo(),t(),this.showToast(e)
    }
    pushUndo() {
        this.undoStack.push(this.captureScenario()),this.undoStack.length>20&&this.undoStack.shift()
    }
    captureScenario() {
        var t=this;
        return{
            version:1,mapId:this.port.getMapId(),disabledCellKeys:this.port.getEditableCells().filter((function(e){
                return!t.port.isCellEnabled(e)
            })).map(v.key),units:this.port.getPlayerUnits().map((function(t){
                return{
                    configId:t.configId,cell:e({

                    },t.cell)
                }
            })),topology:this.port.getMapTopology()
        }
    }
    restoreScenario(t) {
        t.topology&&this.port.applyMapTopology(t.topology);
        var e=this.port.getEditableCells(),n=new Set(t.disabledCellKeys);
        this.removeAllUnits(),this.port.setCellsEnabled(e,!0),this.port.setCellsEnabled(e.filter((function(t){
            return n.has(v.key(t))
        })),!1);
        for(var o,r=i(t.units); !(o=r()).done;
        ){
            var s=o.value;
            !n.has(v.key(s.cell))&&this.isEditableCell(s.cell)&&this.port.placeUnit(s.configId,s.cell)
        }
    }
    removeAllUnits() {
        for(var t,e=i(this.port.getPlayerUnits()); !(t=e()).done;
        ){
            var n=t.value;
            this.port.removeUnitAt(n.cell)
        }
    }
    isEditableCell(t) {
        return this.port.getEditableCells().some((function(e){
            return v.sameCell(e,t)
        }))
    }
    isInsideMap(t) {
        return this.port.getAllCells().some((function(e){
            return v.sameCell(e,t)
        }))
    }
    getOptions(t) {
        return this.port.getUnitOptions().filter((function(e){
            return e.kind===t
        }))
    }
    findOption(t) {
        return this.port.getUnitOptions().find((function(e){
            return e.id===t
        }))
    }
    getToolHint(t) {
        var e,i;
        return"place"===t?"拖动地图放置："+(null!=(e=null==(i=this.findOption(this.selectedUnitId))?void 0:i.name)?e:"当前单位"):"erase"===t?"拖动地图删除单位":"open_cell"===t?"拖动地图开启地块":"set_player_core"===t?"点击地图设置我方核心位置":"set_enemy_spawn"===t?"点击地图设置敌人出生点":"draw_enemy_route"===t?"在地图上拖动绘制路线，松手后自动连通":"拖动地图封闭地块"
    }
    showToast(t) {
        var e,i;
        if(null!=(e=this.root)&&e.isValid){
            var n=this.root.getChildByName("CreatorToast");
            n||(n=this.createNode("CreatorToast",this.root,0,-a.getVisibleSize().height/2+100,500,58),this.drawPanel(n,500,58,new o(20,18,15,225),B,14),this.createLabel(n,"",0,0,21,M,470,50)),n.active=!0;
            var r=null==(i=n.getChildByName("Label"))?void 0:i.getComponent(u);
            r&&(r.string=t),n.setSiblingIndex(this.root.children.length-1),s.stopAllByTarget(n),c(n).delay(1.8).call((function(){
                var t;
                null!=(t=n)&&t.isValid&&(n.active=!1)
            })).start()
        }
    }
    setLaunchText(t) {
        this.launchLabel&&(this.launchLabel.string=t)
    }
    setLaunchButtonRecordingPosition(t) {
        if(r(this.launchButton,!0)){
            var e=a.getVisibleSize(),i=e.width/2-46-12,n=t?e.height/2-27-12:e.height/2-185;
            this.launchButton.setPosition(i,n,0)
        }
    }
    createButton(t,e,i,n,r,s,a,l,u,c) {
        void 0===l&&(l=!1),void 0===u&&(u=!1);
        var d=this.createNode("Button_"+e,t,i,n,r,s),f=null!=c?c:u?w:P;
        return this.drawPanel(d,r,s,f,u?new o(255,205,100,255):B,l?16:10),d.addComponent(p),d.on(h.EventType.TOUCH_END,(function(){
            return a()
        })),this.createLabel(d,e,0,0,l?22:21,M,r-12,s-4).node.name="Label",d
    }
    createNode(t,e,i,n,o,r) {
        var s=new h(t);
        s.layer=e.layer;
        var a=s.addComponent(d);
        return a.setContentSize(o,r),a.setAnchorPoint(.5,.5),s.setPosition(i,n,0),e.addChild(s),s
    }
    createLabel(t,e,i,n,r,s,a,l) {
        var h=this.createNode("Label",t,i,n,a,l).addComponent(u);
        return h.string=e,h.fontSize=r,h.lineHeight=Math.max(r+5,l-4),h.color=s,h.horizontalAlign=u.HorizontalAlign.CENTER,h.verticalAlign=u.VerticalAlign.CENTER,h.overflow=u.Overflow.SHRINK,h.enableOutline=!0,h.outlineColor=new o(22,18,14,255),h.outlineWidth=2,h
    }
    drawPanel(t,e,i,n,o,r) {
        var s=t.addComponent(f);
        s.fillColor=n,s.strokeColor=o,s.lineWidth=2,s.roundRect(-e/2,-i/2,e,i,r),s.fill(),s.stroke()
    }
}

const t = CreatorStudioController;

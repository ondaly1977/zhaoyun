// @ts-nocheck
// 逆向生成自 chunks:///_virtual/CreatorBattleIntegration.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { BattleGridRules } from './BattleGridRules';
import { HAND_ROOT_NODE } from './BattleHandController';
import { CreatorBattleBridge } from './CreatorBattleBridge';
import { CreatorStudioController } from './CreatorStudioController';

const t = extendsHelper;
const n = createForOfIteratorHelperLoose;
const l = cclegacy;
const r = BattleGridRules;
const i = HAND_ROOT_NODE;
const o = CreatorBattleBridge;
const a = CreatorStudioController;

export class CreatorBattleIntegration {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.blockedCellKeys=new Set,this.recordingNodeStates=new Map,this.baseBlockedCells=[],this.baseStartingEmptyCells=[],this.appliedAttackMultiplier=1,this.appliedMonsterSpeedMultiplier=1,this.studio=null,this.deps=e
    }
    mount() {
        var e,n,l,r=this;
        if(!this.studio){
            var i=this.deps.getMap();
            this.baseBlockedCells=null!=(e=null==i?void 0:i.blockedCells.map((function(e){
                return t({

                },e)
            })))?e:[],this.baseStartingEmptyCells=null!=(n=null==i||null==(l=i.startingEmptyCells)?void 0:l.map((function(e){
                return t({

                },e)
            })))?n:[];
            var s=new o({
                configs:this.deps.configs,getMap:this.deps.getMap,getPlayerUnits:function(){
                    var e,t;
                    return null!=(e=null==(t=r.deps.getSimulator())?void 0:t.getSnapshot().units.filter((function(e){
                        return"player"===e.side
                    })))?e:[]
                },getCellAtUiLocation:this.deps.getCellAtUiLocation,isCellEnabled:function(e){
                    var t;
                    return!0===(null==(t=r.deps.getSimulator())?void 0:t.isPlayerCellEnabled(e))
                },setCellEnabled:function(e,t){
                    return r.setCellsEnabled([e],t)
                },setCellsEnabled:function(e,t){
                    return r.setCellsEnabled(e,t)
                },placeUnit:function(e,t){
                    var n,l;
                    return null!=(n=null==(l=r.deps.getSimulator())?void 0:l.placePlayerUnitFromHand(e,t))?n:null
                },removeUnit:function(e){
                    return r.removeUnit(e)
                },getMapTopology:function(){
                    return r.getMapTopology()
                },applyMapTopology:function(e){
                    return r.applyMapTopology(e)
                },upgradeAllUnits:function(e){
                    return r.upgradeAllUnits(e)
                },spawnMonsters:function(e,t){
                    return r.spawnMonsters(e,t)
                },spawnBoss:function(e,t){
                    return r.spawnMonsters(1,t,e)
                },spawnBossSequence:function(e,t){
                    return r.spawnBossSequence(e,t)
                },clearEnemies:function(){
                    return r.clearEnemies()
                },startNextWave:function(){
                    var e;
                    null==(e=r.deps.getSimulator())||e.forceNextWave()
                },grantUnlimitedRice:function(){
                    var e;
                    null==(e=r.deps.getSimulator())||e.grantRice(999999)
                },setPlayerAttackMultiplier:function(e){
                    var t,n=e/Math.max(.01,r.appliedAttackMultiplier);
                    null==(t=r.deps.getSimulator())||t.applyPlayerStatBuff({
                        attackMultiplier:n,durationSeconds:1e9
                    }),r.appliedAttackMultiplier=e
                },setMonsterSpeedMultiplier:function(e){
                    var t,n=e/Math.max(.01,r.appliedMonsterSpeedMultiplier);
                    null==(t=r.deps.getSimulator())||t.applyGlobalMonsterSpeedMultiplier(n),r.appliedMonsterSpeedMultiplier=e
                },setPlayerCoreInvincible:function(e){
                    var t;
                    null==(t=r.deps.getSimulator())||t.setRuntimePlayerCoreInvincible(e)
                },setPaused:this.deps.setPaused,setRecordingUiHidden:function(e){
                    return r.setRecordingUiHidden(e)
                }
            });
            this.studio=a.attach(this.deps.pageRoot,s)
        }
    }
    dispose() {
        var e;
        null==(e=this.studio)||e.dispose(),this.studio=null,this.blockedCellKeys.clear(),this.recordingNodeStates.clear(),this.baseBlockedCells=[],this.baseStartingEmptyCells=[],this.appliedAttackMultiplier=1,this.appliedMonsterSpeedMultiplier=1
    }
    setCellsEnabled(e,t) {
        var l=this.deps.getSimulator();
        if(l){
            l.setRuntimePlayerCellsBlocked(e,!t);
            for(var i,o=n(e); !(i=o()).done;
            ){
                var a=i.value,s=r.key(a);
                t?this.blockedCellKeys.delete(s):this.blockedCellKeys.add(s)
            }this.deps.boardView.setRuntimeBlockedCells(Array.from(this.blockedCellKeys).map((function(e){
                return r.parseKey(e)
            })))
        }
    }
    removeUnit(e) {
        var t,n;
        return!!(null!=(t=null==(n=this.deps.getSimulator())?void 0:n.removePlayerUnitToHand(e))?t:null)&&(this.deps.boardView.removeUnit(e),this.deps.refreshHeroes(),!0)
    }
    getMapTopology() {
        var e,n,l,i,o,a,s=this.deps.getMap(),u=t({

        },null!=(e=null==s?void 0:s.playerCoreCell)?e:{
            x:0,y:0
        }),p=t({

        },null!=(n=null!=(l=null==s?void 0:s.enemySpawnCells[0])?l:null==s?void 0:s.enemyCoreCell)?n:{
            x:0,y:0
        }),d=null!=(i=null!=(o=null==s||null==(a=s.enemyRoutePaths)||null==(a=a.find((function(e){
            return r.sameCell(e.spawnCell,p)
        })))?void 0:a.cells)?o:null==s?void 0:s.guaranteedRoute)?i:[];
        return{
            playerCoreCell:u,enemySpawnCell:p,enemyRoute:d.map((function(e){
                return t({

                },e)
            }))
        }
    }
    applyMapTopology(e) {
        var l=this.deps.getMap(),i=this.deps.getSimulator();
        if(l&&i){
            this.clearEnemies();
            var o=function(e){
                return{
                    x:Math.max(0,Math.min(l.width-1,Math.floor(e.x))),y:Math.max(0,Math.min(l.height-1,Math.floor(e.y)))
                }
            },a=o(e.enemySpawnCell),s=o(e.playerCoreCell);
            r.sameCell(a,s)&&(s=a.x<l.width/2?{
                x:l.width-1,y:l.height-1-a.y
            }:{
                x:0,y:l.height-1-a.y
            });
            var u=this.buildContinuousRoute([a].concat(e.enemyRoute.map(o),[s])),p=new Set(u.map(r.key));
            p.add(r.key(a)),p.add(r.key(s));
            for(var d,c=n(i.getSnapshot().units.filter((function(e){
                return"player"===e.side
            }))); !(d=c()).done;
            ){
                var h=d.value;
                p.has(r.key(h.cell))&&this.removeUnit(h.uid)
            }l.playerCoreCell.x=s.x,l.playerCoreCell.y=s.y,l.playerCoreCells=[t({

            },s)],l.enemyCoreCell.x=a.x,l.enemyCoreCell.y=a.y,l.enemySpawnCells=[t({

            },a)],l.guaranteedRoute=u.map((function(e){
                return t({

                },e)
            })),l.enemyRoutePaths=[{
                spawnCell:t({

                },a),targetCell:t({

                },s),cells:u.map((function(e){
                    return t({

                    },e)
                }))
            }],l.blockedCells=this.baseBlockedCells.filter((function(e){
                return!p.has(r.key(e))
            })),l.startingEmptyCells=this.baseStartingEmptyCells.filter((function(e){
                return!p.has(r.key(e))
            }));
            var f=Array.from(p).map((function(e){
                return r.parseKey(e)
            }));
            i.setRuntimePlayerCellsBlocked(f,!1);
            for(var m,y=n(p); !(m=y()).done;
            ){
                var g=m.value;
                this.blockedCellKeys.delete(g)
            }this.deps.boardView.setRuntimeMapTopology(l),this.deps.boardView.setRuntimeBlockedCells(Array.from(this.blockedCellKeys).map((function(e){
                return r.parseKey(e)
            })))
        }
    }
    buildContinuousRoute(e) {
        var l=[],i=function(e){
            l.some((function(t){
                return r.sameCell(t,e)
            }))||l.push(t({

            },e))
        },o=e[0];
        if(!o)return l;
        i(o);
        for(var a,s=t({

        },o),u=n(e.slice(1)); !(a=u()).done;
        ){
            for(var p=a.value; s.x!==p.x;
            )i(s={
                x:s.x+Math.sign(p.x-s.x),y:s.y
            });
            for(; s.y!==p.y;
            )i(s={
                x:s.x,y:s.y+Math.sign(p.y-s.y)
            })
        }return l
    }
    upgradeAllUnits(e) {
        var t=this.deps.getSimulator();
        if(t)for(var l,r=n(t.getSnapshot().units.filter((function(e){
            return"player"===e.side
        }))); !(l=r()).done;
        )for(var i=l.value.uid,o=e?8:1,a=0; a<o;
        a+=1){
            var s=t.upgradePlayerUnit(i);
            if(!s)break;
            i=s.uid
        }
    }
    clearEnemies() {
        for(var e,t,l=this.deps.getSimulator(),r=null!=(e=null==l?void 0:l.getSnapshot().units.filter((function(e){
            return"monster"===e.side
        })).map((function(e){
            return e.uid
        })))?e:[],i=n(r); !(t=i()).done;
        ){
            var o=t.value;
            null==l||l.removeRuntimeUnit(o),this.deps.boardView.removeUnit(o)
        }
    }
    spawnMonsters(e,t,n) {
        var l=this.deps.getSimulator(),r=this.deps.getMap();
        if(l&&r)for(var i=n?"monster_boss_001":"monster_wolf_01",o=this.deps.configs.getMonster(i),a=this.createSpawnEvent(i,Math.max(1,Math.min(100,Math.floor(e))),t,n),s=r.enemySpawnCells.length>0?r.enemySpawnCells:[r.enemyCoreCell],u=0; u<a.count;
        u+=1)a.stats.hp=Math.max(1,Math.floor(o.hp*Math.max(.1,t))),l.spawnRuntimeMonsterEvent(a,s[u%s.length])
    }
    spawnBossSequence(e,t) {
        var n,l=this,r=e.slice(0,12).filter((function(e){
            return!!l.deps.configs.getBoss(e)
        }));
        if(0!==r.length){
            var i=this.createSpawnEvent("monster_boss_001",r.length,t,r[0]);
            i.intervalMs=2500,i.spawnSequence=r.map((function(e){
                return{
                    bossId:e
                }
            })),null==(n=this.deps.getSimulator())||n.replaceRuntimeWave(i)
        }
    }
    createSpawnEvent(e,n,l,r) {
        var i=this.deps.configs.getMonster(e);
        return t({
            time:0,monsterId:e,count:n,intervalMs:0,spawnGroup:"player_side"
        },r?{
            bossId:r
        }:{

        },{
            stats:t({
                hp:Math.max(1,Math.floor(i.hp*Math.max(.1,l))),coreDamage:i.coreDamage,moveSpeedPercent:Math.max(1,Math.floor(100*i.moveSpeed)),riceReward:i.riceReward
            },r?{
                label:"boss"
            }:{

            }),notes:r?"创作模式 Boss "+r:"创作模式怪物 x"+n
        })
    }
    setRecordingUiHidden(e) {
        for(var t=0,n=["TopHudRoot","PantaoRoot",i,"RealmIconRoot","SummonButtonRoot","SkillRoot"]; t<n.length;
        t++){
            var l,r=n[t],o=this.deps.pageRoot.getChildByName(r);
            if(o)if(e)this.recordingNodeStates.set(r,o.active),o.active=!1;
            else o.active=null!=(l=this.recordingNodeStates.get(r))?l:o.active
        }e||this.recordingNodeStates.clear()
    }
}

const e = CreatorBattleIntegration;

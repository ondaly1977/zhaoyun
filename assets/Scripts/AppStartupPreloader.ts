// @ts-nocheck
// 逆向生成自 chunks:///_virtual/AppStartupPreloader.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, SpriteFrame, Prefab, JsonAsset } from 'cc';
import { UIPrefabPaths } from './UIPrefabPaths';
import { GameAssetBundles } from './GameAssetBundles';
import { ResourceLoadCache } from './ResourceLoadCache';

const t = createForOfIteratorHelperLoose;
const r = asyncToGenerator;
const a = regeneratorRuntime;
const n = cclegacy;
const o = SpriteFrame;
const s = Prefab;
const i = JsonAsset;
const u = UIPrefabPaths;
const l = GameAssetBundles;
const p = ResourceLoadCache;

var d = [{id:"lobby-background-top",label:"准备大厅背景",path:"textures/backgrounds/loby_top/spriteFrame",type:o,weight:1,required:!1},{id:"lobby-background-bottom",label:"准备大厅背景",path:"textures/backgrounds/loby_bottom/spriteFrame",type:o,weight:1,required:!1},{id:"lobby-page",label:"准备大厅",path:u.pages.lobby,type:s,weight:6,required:!0}];
var c = [{id:"battle-page",label:"准备第一关",path:u.pages.battle,type:s,weight:8,required:!0},{id:"adventure-trials",label:"读取关卡",path:"configs/adventure/eighty_one_trials",type:i,weight:1,required:!1}].concat(["battle_maps","battle_units","battle_hero_chars","battle_hero_recipes","battle_hand_draw_pools","battle_test_hand_draw_pools","battle_monsters","battle_bosses","battle_monster_skills","battle_dynamic_waves","battle_layout","huaguoshan_defense"].map((function(e){return{id:"battle-config-"+e,label:"读取战斗配置",path:"configs/battle/"+e,type:i,weight:1,required:!0}})),[{id:"first-battle-background",label:"准备战斗背景",path:"textures/backgrounds/bg_battle01/spriteFrame",type:o,weight:2,required:!1},{id:"first-wave-monster",label:"准备第一波怪物",path:"textures/battle/units/enemy_01/spriteFrame",type:o,weight:2,required:!0}]);
var h = [{id:"huaguoshan-level-intro-background",label:"准备花果山入场背景",path:"textures/backgrounds/bg_battle04/spriteFrame",type:o,weight:2,required:!1},{id:"huaguoshan-battle-background",label:"准备花果山战斗背景",path:"textures/backgrounds/bg_battle_hgs/spriteFrame",type:o,weight:2,required:!1},{id:"huaguoshan-level-intro-runner",label:"准备花果山入场角色",path:"textures/battle/units_hgs/houzi_run/spriteFrame",type:o,weight:1,required:!1},{id:"huaguoshan-level-intro-chaser-bing",label:"准备花果山入场追兵",path:"textures/battle/units_hgs/xg_04/spriteFrame",type:o,weight:1,required:!1},{id:"huaguoshan-level-intro-chaser-chong",label:"准备花果山入场追兵",path:"textures/battle/units_hgs/xg_03/spriteFrame",type:o,weight:1,required:!1}];
var b = [{id:"common-ad-icon",label:"准备广告入口",path:"textures/ui/common/icon_ad/spriteFrame",type:o,weight:1,required:!1},{id:"shop-popup",label:"准备商店",path:u.popups.shop,type:s,weight:1,required:!1},{id:"audio-config",label:"准备音频",path:"configs/ui/audio_bgm",type:i,weight:1,required:!1}];

export class AppStartupPreloader {
    [key: string]: any;
    static [key: string]: any;
    static preloadCritical(e,t) {
        var r="battle"===e?c:d,a=r.filter((function(e){
            return e.required
        })),n=r.filter((function(e){
            return!e.required
        }));
        var s=this;
        return this.startOpportunisticLoads(n),"lobby"===e?l.ensureBundle("battle").then((function(){
            return s.loadTasks(a,t)
        })):this.loadTasks(a,t)
    }
    static preloadBattleEntry() {
        var e=this;
        if(this.battleEntryPreloadPromise)return this.battleEntryPreloadPromise;
        var t=this.preloadCritical("battle").catch((function(r){
            throw e.battleEntryPreloadPromise===t&&(e.battleEntryPreloadPromise=null),r
        }));
        return this.battleEntryPreloadPromise=t,t
    }
    static preloadHuaguoshanBattleEntry() {
        var e=this;
        if(this.huaguoshanEntryPreloadPromise)return this.huaguoshanEntryPreloadPromise;
        var t=Promise.all([this.preloadBattleEntry(),this.loadTasks(h)]).then((function(){

        })).catch((function(r){
            throw e.huaguoshanEntryPreloadPromise===t&&(e.huaguoshanEntryPreloadPromise=null),r
        }));
        return this.huaguoshanEntryPreloadPromise=t,t
    }
    static preloadDeferred(_a0) {
        var e=r(a().mark((function e(t){
            return a().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if("lobby"===t){
                        e.next=2;
                        break
                    }return e.abrupt("return");
                    case 2:return e.next=4,this.loadTasks(b,void 0,!0);
                    case 4:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static releaseUnusedTargetAssets(e) {
        if("battle"===e)for(var t=0,r=d; t<r.length;
        t++){
            var a=r[t];
            this.releaseLoadedTask(a)
        }
    }
    static loadTasks(_a0,_a1,_a2) {
        var e=r(a().mark((function e(t,n,o){
            var s,i,u,l,p=this;
            return a().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return void 0===o&&(o=!1),i=t.reduce((function(e,t){
                        return e+t.weight
                    }),0),u=0,l=null,null==n||n(0,null==(s=t[0])?void 0:s.label),e.next=7,Promise.all(t.map(r(a().mark((function e(t){
                        var r;
                        return a().wrap((function(e){
                            for(; ;
                            )switch(e.prev=e.next){
                                case 0:if(e.prev=0,!o){
                                    e.next=6;
                                    break
                                }return e.next=4,p.preloadResource(t.path,t.type);
                                case 4:e.next=8;
                                break;
                                case 6:return e.next=8,p.loadResource(t.path,t.type);
                                case 8:e.next=14;
                                break;
                                case 10:e.prev=10,e.t0=e.catch(0),r="[AppStartupPreloader] Failed to preload "+t.id+": "+t.path,t.required?(console.error(r,e.t0),l||(l=e.t0)):console.warn(r,e.t0);
                                case 14:return e.prev=14,u+=t.weight,null==n||n(i>0?u/i:1,t.label),e.finish(14);
                                case 18:case"end":return e.stop()
                            }
                        }),e,null,[[0,10,14,18]])
                    })))));
                    case 7:if(!l){
                        e.next=9;
                        break
                    }throw l;
                    case 9:case"end":return e.stop()
                }
            }),e)
        })));

        return e.apply(this,arguments)
    }
    static startOpportunisticLoads(e) {
        for(var r,a=this,n=function(){
            var e=r.value; a.loadResource(e.path,e.type).catch((function(t){
                console.warn("[AppStartupPreloader] Optional preload failed "+e.id+": "+e.path,t)
            }))
        },o=t(e);
        !(r=o()).done;
        )n()
    }
    static releaseLoadedTask(e) {
        e.type!==s?e.type!==o?e.type===i&&p.releaseJsonAsset(e.path):p.releaseSpriteFrame(e.path):p.releasePrefab(e.path)
    }
    static preloadResource(e,t) {
        return new Promise((function(r,a){
            l.preload(e,t,(function(e){
                e?a(e):r()
            }))
        }))
    }
    static loadResource(e,t) {
        return new Promise((function(r,a){
            var n=function(t,n){
                !t&&n?r(n):a(null!=t?t:new Error("Resource not found: "+e))
            };
            t!==o?t!==s?t!==i?a(new Error("Unsupported preload resource type: "+e)):p.loadJsonAsset(e,n):p.loadPrefab(e,n):p.loadSpriteFrame(e,n)
        }))
    }
}

const e = AppStartupPreloader;

AppStartupPreloader.battleEntryPreloadPromise=null,AppStartupPreloader.huaguoshanEntryPreloadPromise=null

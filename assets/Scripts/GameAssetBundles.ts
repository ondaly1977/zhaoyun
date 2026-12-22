// @ts-nocheck
// 逆向生成自 chunks:///_virtual/GameAssetBundles.ts（System.register 反编译，局部变量名已混淆）
import { asyncToGenerator, regeneratorRuntime, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, assetManager, resources } from 'cc';

const t = asyncToGenerator;
const r = regeneratorRuntime;
const n = createForOfIteratorHelperLoose;
const s = cclegacy;
const u = assetManager;
const a = resources;

var o = ["resources","lobby","battle","audio","font","ui"];
var i = new Map;

export class GameAssetBundles {
    [key: string]: any;
    static [key: string]: any;
    static load(e,t,r) {
        var n=this;
        this.resolveBundle(e,t).then((function(n){
            n.load(e,t,r)
        })).catch((function(t){
            return r(n.asError(t,e),null)
        }))
    }
    static preload(e,t,r) {
        var n=this;
        this.resolveBundle(e,t).then((function(n){
            n.preload(e,t,r)
        })).catch((function(t){
            return r(n.asError(t,e))
        }))
    }
    static loadDir(e,t,r) {
        var n=this;
        this.resolveBundleForDir(e,t).then((function(n){
            n.loadDir(e,t,r)
        })).catch((function(t){
            return r(n.asError(t,e),[])
        }))
    }
    static release(e,t) {
        for(var r=0,n=o; r<n.length;
        r++){
            var s=n[r],u=this.getLoadedBundle(s);
            if(u&&u.getInfoWithPath(e,t))return void u.release(e,t)
        }
    }
    static ensureBundle(e) {
        var t=this,r=this.getLoadedBundle(e);
        if(r)return this.ensureBundleDependencies(r);
        var n=i.get(e);
        if(n)return n;
        var s=new Promise((function(t,r){
            u.loadBundle(e,(function(n,s){
                !n&&s?t(s):r(null!=n?n:new Error("[GameAssetBundles] Bundle not found: "+e))
            }))
        })).then((function(e){
            return t.ensureBundleDependencies(e)
        }));
        return i.set(e,s),s.catch((function(){
            return i.delete(e)
        })),s
    }
    static resolveBundle(_a0,_a1) {
        var e=t(r().mark((function e(t,s){
            var u,a,o,i,c;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(t){
                        e.next=2;
                        break
                    }throw new Error("[GameAssetBundles] Empty resource path.");
                    case 2:if(!(u=this.findLoadedBundleWithPath(t,s))){
                        e.next=5;
                        break
                    }return e.abrupt("return",this.ensureBundleDependencies(u));
                    case 5:a=n(this.preferredBundles(t));
                    case 6:if((o=a()).done){
                        e.next=15;
                        break
                    }return i=o.value,e.next=10,this.ensureBundle(i);
                    case 10:if(!(c=e.sent).getInfoWithPath(t,s)){
                        e.next=13;
                        break
                    }return e.abrupt("return",c);
                    case 13:e.next=6;
                    break;
                    case 15:throw new Error("[GameAssetBundles] Resource not found in any bundle: "+t);
                    case 16:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static resolveBundleForDir(_a0,_a1) {
        var e=t(r().mark((function e(t,s){
            var u,a,o,i;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(t){
                        e.next=2;
                        break
                    }throw new Error("[GameAssetBundles] Empty resource directory.");
                    case 2:u=n(this.preferredBundles(t));
                    case 3:if((a=u()).done){
                        e.next=12;
                        break
                    }return o=a.value,e.next=7,this.ensureBundle(o);
                    case 7:if(!((i=e.sent).getDirWithPath(t,s).length>0)){
                        e.next=10;
                        break
                    }return e.abrupt("return",i);
                    case 10:e.next=3;
                    break;
                    case 12:throw new Error("[GameAssetBundles] Resource directory not found in any bundle: "+t);
                    case 13:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static findLoadedBundleWithPath(e,t) {
        for(var r=0,n=o; r<n.length;
        r++){
            var s=n[r],u=this.getLoadedBundle(s);
            if(null!=u&&u.getInfoWithPath(e,t))return u
        }return null
    }
    static ensureBundleDependencies(_a0) {
        var e=t(r().mark((function e(t){
            var n,s=this;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return n=t.deps.filter((function(e){
                        return o.includes(e)
                    })),e.next=3,Promise.all(n.map((function(e){
                        return s.ensureBundle(e)
                    })));
                    case 3:return e.abrupt("return",t);
                    case 4:case"end":return e.stop()
                }
            }),e)
        })));

        return e.apply(this,arguments)
    }
    static preferredBundles(e) {
        return e.startsWith("audio/")||e.startsWith("configs/ui/audio_")?["resources","audio"]:e.startsWith("fonts/")?["resources","font"]:e.startsWith("configs/ui/")?["resources","ui"]:"prefabs/ui/pages/LobbyPage"===e||e.startsWith("textures/backgrounds/loby_")||"textures/backgrounds/bird/spriteFrame"===e||e.startsWith("textures/backgrounds/run/")||e.startsWith("textures/run/")||e.startsWith("textures/ui/common/logo_")||"textures/ui/common/loby_btn/spriteFrame"===e||"textures/ui/common/icon_bag/spriteFrame"===e||"textures/ui/common/icon_shop/spriteFrame"===e||"textures/ui/common/icon_wheel/spriteFrame"===e||"textures/ui/common/icon_shenyou/spriteFrame"===e||"textures/ui/common/add/spriteFrame"===e||"textures/ui/common/yaoqianshu/spriteFrame"===e||"textures/ui/common/ts_loby1/spriteFrame"===e?["resources","lobby","ui"]:"prefabs/ui/pages/BattlePage"===e||"prefabs/ui/pages/ResultPage"===e||e.startsWith("prefabs/battle/")||e.startsWith("configs/battle/")||e.startsWith("configs/adventure/")||e.startsWith("configs/economy/")||e.startsWith("textures/battle/")||e.startsWith("textures/ui/skill/")||e.startsWith("textures/backgrounds/bg_battle")||e.startsWith("textures/backgrounds/bg_lose")||e.startsWith("textures/backgrounds/ending")||e.startsWith("textures/backgrounds/leitai")?["resources","battle","ui"]:e.startsWith("prefabs/ui/")||e.startsWith("textures/")?["resources","lobby","ui","battle"]:o
    }
    static getLoadedBundle(e) {
        return"resources"===e?a:u.getBundle(e)
    }
    static asError(e,t) {
        return e instanceof Error?e:new Error("[GameAssetBundles] Failed to resolve "+t+": "+String(e))
    }
}

const e = GameAssetBundles;

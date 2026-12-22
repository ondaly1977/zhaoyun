// @ts-nocheck
// 逆向生成自 chunks:///_virtual/ResourceLoadCache.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Prefab, SpriteFrame, AudioClip, sp, Font, JsonAsset } from 'cc';
import { GameAssetBundles } from './GameAssetBundles';

const n = extendsHelper;
const a = createForOfIteratorHelperLoose;
const t = cclegacy;
const i = Prefab;
const s = SpriteFrame;
const r = AudioClip;
const o = sp;
const l = Font;
const h = JsonAsset;
const d = GameAssetBundles;

var c = {released:0,invalidatedPending:0};

export class ResourceLoadCache {
    [key: string]: any;
    static [key: string]: any;
    static loadPrefab(e,n) {
        this.loadCached(e,i,this.prefabCache,this.prefabPending,this.prefabGenerations,n)
    }
    static loadSpriteFrame(e,n) {
        this.loadCached(e,s,this.spriteFrameCache,this.spriteFramePending,this.spriteFrameGenerations,n)
    }
    static loadRetainedSpriteFrame(e,n) {
        var a=this;
        this.loadSpriteFrame(e,(function(t,i){
            if(!t&&i){
                var s,r=null!=(s=a.retainedSpriteFrameCounts.get(e))?s:0;
                a.retainedSpriteFrameCounts.set(e,r+1)
            }n(t,i)
        }))
    }
    static loadAudioClip(e,n) {
        this.loadCached(e,r,this.audioClipCache,this.audioClipPending,this.audioClipGenerations,n)
    }
    static loadSpineSkeletonData(e,n) {
        var a=null==o?void 0:o.SkeletonData;
        a?this.loadCached(e,a,this.spineSkeletonDataCache,this.spineSkeletonDataPending,this.spineSkeletonDataGenerations,n):n(new Error("Spine runtime is unavailable in the current build."),null)
    }
    static loadFont(e,n) {
        this.loadCached(e,l,this.fontCache,this.fontPending,this.fontGenerations,n)
    }
    static loadJsonAsset(e,n) {
        this.loadCached(e,h,this.jsonAssetCache,this.jsonAssetPending,this.jsonAssetGenerations,n)
    }
    static releasePrefab(e) {
        this.releaseCached(e,i,this.prefabCache,this.prefabPending,this.prefabGenerations)
    }
    static releaseSpriteFrame(e) {
        var n;
        (null!=(n=this.retainedSpriteFrameCounts.get(e))?n:0)>0||this.releaseCached(e,s,this.spriteFrameCache,this.spriteFramePending,this.spriteFrameGenerations)
    }
    static releaseRetainedSpriteFrame(e) {
        var n,a=null!=(n=this.retainedSpriteFrameCounts.get(e))?n:0;
        a<=0||(a>1?this.retainedSpriteFrameCounts.set(e,a-1):(this.retainedSpriteFrameCounts.delete(e),this.releaseCached(e,s,this.spriteFrameCache,this.spriteFramePending,this.spriteFrameGenerations)))
    }
    static releaseAudioClip(e) {
        this.releaseCached(e,r,this.audioClipCache,this.audioClipPending,this.audioClipGenerations)
    }
    static releaseSpineSkeletonData(e) {
        var n=null==o?void 0:o.SkeletonData;
        n&&this.releaseCached(e,n,this.spineSkeletonDataCache,this.spineSkeletonDataPending,this.spineSkeletonDataGenerations)
    }
    static releaseFont(e) {
        this.releaseCached(e,l,this.fontCache,this.fontPending,this.fontGenerations)
    }
    static releaseJsonAsset(e) {
        this.releaseCached(e,h,this.jsonAssetCache,this.jsonAssetPending,this.jsonAssetGenerations)
    }
    static releaseByPrefixes(e) {
        var a=this,t=e.filter((function(e){
            return!!e
        }));
        if(t.length<=0)return n({

        },c);
        var d=n({

        },c);
        this.mergeReleaseSummary(d,this.releaseMatchingCached(t,i,this.prefabCache,this.prefabPending,this.prefabGenerations)),this.mergeReleaseSummary(d,this.releaseMatchingCached(t,s,this.spriteFrameCache,this.spriteFramePending,this.spriteFrameGenerations,(function(e){
            var n;
            return(null!=(n=a.retainedSpriteFrameCounts.get(e))?n:0)<=0
        }))),this.mergeReleaseSummary(d,this.releaseMatchingCached(t,r,this.audioClipCache,this.audioClipPending,this.audioClipGenerations));
        var ResourceLoadCache=null==o?void 0:o.SkeletonData;
        return ResourceLoadCache&&this.mergeReleaseSummary(d,this.releaseMatchingCached(t,ResourceLoadCache,this.spineSkeletonDataCache,this.spineSkeletonDataPending,this.spineSkeletonDataGenerations)),this.mergeReleaseSummary(d,this.releaseMatchingCached(t,l,this.fontCache,this.fontPending,this.fontGenerations)),this.mergeReleaseSummary(d,this.releaseMatchingCached(t,h,this.jsonAssetCache,this.jsonAssetPending,this.jsonAssetGenerations)),d
    }
    static loadCached(e,n,t,i,s,r) {
        var o;
        if(e){
            var l=t.get(e);
            if(l)r(null,l);
            else{
                var h=null!=(o=s.get(e))?o:0,c=i.get(e);
                if((null==c?void 0:c.generation)!==h){
                    var ResourceLoadCache={
                        generation:h,callbacks:[r]
                    };
                    i.set(e,ResourceLoadCache),d.load(e,n,(function(r,o){
                        var l,h=i.get(e),c=h===ResourceLoadCache,p=ResourceLoadCache.generation!==(null!=(l=s.get(e))?l:0);
                        if(c&&(i.delete(e),s.delete(e)),c&&!p)if(!r&&o){
                            t.set(e,o);
                            for(var f,C=a(ResourceLoadCache.callbacks); !(f=C()).done;
                            ){
                                (0,f.value)(null,o)
                            }
                        }else for(var g,m=a(ResourceLoadCache.callbacks); !(g=m()).done;
                        ){
                            (0,g.value)(null!=r?r:new Error("[ResourceLoadCache] Resource not found: "+e),null)
                        }else{
                            !o||h&&h!==ResourceLoadCache||t.has(e)||d.release(e,n);
                            for(var S,v=null!=r?r:new Error("[ResourceLoadCache] Resource load invalidated: "+e),F=a(ResourceLoadCache.callbacks); !(S=F()).done;
                            ){
                                (0,S.value)(v,null)
                            }
                        }
                    }))
                }else c.callbacks.push(r)
            }
        }else r(new Error("[ResourceLoadCache] Empty resource path."),null)
    }
    static releaseCached(e,a,t,i,s) {
        if(!e)return n({

        },c);
        var r,o=i.has(e);
        o&&s.set(e,(null!=(r=s.get(e))?r:0)+1);
        var l=t.delete(e);
        return l&&d.release(e,a),{
            released:l?1:0,invalidatedPending:o?1:0
        }
    }
    static releaseMatchingCached(e,t,i,s,r,o) {
        var l=this;
        void 0===o&&(o=function(){
            return!0
        });
        for(var h,d=new Set([].concat(i.keys(),s.keys())),ResourceLoadCache=n({

        },c),p=function(){
            var n=h.value; if(!e.some((function(e){
                return n.startsWith(e)
            }))||!o(n))return 1;
            l.mergeReleaseSummary(ResourceLoadCache,l.releaseCached(n,t,i,s,r))
        },f=a(d);
        !(h=f()).done;
        )p();
        return ResourceLoadCache
    }
    static mergeReleaseSummary(e,n) {
        e.released+=n.released,e.invalidatedPending+=n.invalidatedPending
    }
}

const e = ResourceLoadCache;

ResourceLoadCache.prefabCache=new Map,ResourceLoadCache.prefabPending=new Map,ResourceLoadCache.prefabGenerations=new Map,ResourceLoadCache.spriteFrameCache=new Map,ResourceLoadCache.spriteFramePending=new Map,ResourceLoadCache.spriteFrameGenerations=new Map,ResourceLoadCache.retainedSpriteFrameCounts=new Map,ResourceLoadCache.audioClipCache=new Map,ResourceLoadCache.audioClipPending=new Map,ResourceLoadCache.audioClipGenerations=new Map,ResourceLoadCache.spineSkeletonDataCache=new Map,ResourceLoadCache.spineSkeletonDataPending=new Map,ResourceLoadCache.spineSkeletonDataGenerations=new Map,ResourceLoadCache.fontCache=new Map,ResourceLoadCache.fontPending=new Map,ResourceLoadCache.fontGenerations=new Map,ResourceLoadCache.jsonAssetCache=new Map,ResourceLoadCache.jsonAssetPending=new Map,ResourceLoadCache.jsonAssetGenerations=new Map

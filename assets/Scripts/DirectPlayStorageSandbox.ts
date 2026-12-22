// @ts-nocheck
// 逆向生成自 chunks:///_virtual/DirectPlayStorageSandbox.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, sys } from 'cc';

const t = extendsHelper;
const r = createForOfIteratorHelperLoose;
const n = cclegacy;
const i = sys;

export class DirectPlayStorageSandbox {
    [key: string]: any;
    static [key: string]: any;
    static enter() {
        this.ensureInstalled(),this.reinstallProxyReferenceIfNeeded(),this.cleared=!1,this.overlay.clear(),this.sandboxed=!0
    }
    static discard() {
        this.sandboxed=!1,this.cleared=!1,this.overlay.clear()
    }
    static abort() {
        this.ensureInstalled(),this.reinstallProxyReferenceIfNeeded(),this.cleared=!1,this.overlay.clear(),this.sandboxed=!0
    }
    static isSandboxed() {
        return this.sandboxed
    }
    static getItem(e) {
        this.ensureBackingStorage();
        var t=this.normalizeKey(e);
        if(this.sandboxed){
            var r;
            if(this.overlay.has(t))return null!=(r=this.overlay.get(t))?r:null;
            if(this.cleared)return null
        }return this.toNullableString(this.callOriginal("getItem",t))
    }
    static setItem(e,t) {
        this.ensureBackingStorage();
        var r=this.normalizeKey(e);
        this.sandboxed?this.overlay.set(r,String(t)):this.callOriginal("setItem",r,String(t))
    }
    static removeItem(e) {
        this.ensureBackingStorage();
        var t=this.normalizeKey(e);
        this.sandboxed?this.overlay.set(t,null):this.callOriginal("removeItem",t)
    }
    static clear() {
        if(this.ensureBackingStorage(),this.sandboxed)return this.cleared=!0,void this.overlay.clear();
        this.callOriginal("clear")
    }
    static key(e) {
        var t;
        this.ensureBackingStorage();
        var r=Math.floor(Number(e));
        return!Number.isFinite(r)||r<0?null:this.sandboxed?null!=(t=this.getVisibleKeys()[r])?t:null:this.toNullableString(this.callOriginal("key",r))
    }
    static getLength() {
        return this.ensureBackingStorage(),this.sandboxed?this.getVisibleKeys().length:this.getOriginalLength()
    }
    static ensureInstalled() {
        if(!this.installed){
            var e=this.ensureBackingStorage();
            if(e){
                var r=i,n=this.createProxy(e.storage);
                n&&this.replaceStorageReference(r,n)?this.installed=t({

                },e,{
                    usedProxy:!0,proxy:n
                }):this.patchStorageObject(e.storage)?this.installed=t({

                },e,{
                    usedProxy:!1
                }):console.warn("[DirectPlayStorageSandbox] localStorage cannot be patched; GameLocalStorage will keep direct-play writes in memory.")
            }else console.warn("[DirectPlayStorageSandbox] localStorage methods unavailable; GameLocalStorage will remain in-memory only.")
        }
    }
    static ensureBackingStorage() {
        if(this.backing)return this.backing;
        var e=i.localStorage;
        if(!e)return null;
        var t=this.captureMethods(e);
        return t?(this.backing={
            storage:e,methods:t
        },this.backing):null
    }
    static captureMethods(e) {
        var r=e.getItem,n=e.setItem,i=e.removeItem,DirectPlayStorageSandbox=e.clear,l=e.key;
        if("function"!=typeof r||"function"!=typeof n||"function"!=typeof i||"function"!=typeof DirectPlayStorageSandbox||"function"!=typeof l)return null;
        var o=this.captureLengthReader(e);
        return t({
            getItem:r.bind(e),setItem:n.bind(e),removeItem:i.bind(e),clear:DirectPlayStorageSandbox.bind(e),key:l.bind(e)
        },o?{
            getLength:o
        }:{

        })
    }
    static captureLengthReader(e) {
        for(var t,r=e,n=function(){
            var t=Object.getOwnPropertyDescriptor(r,"length"); if(null!=t&&t.get){
                var n=t.get;
                return{
                    v:function(){
                        return Number(n.call(e))
                    }
                }
            }r=Object.getPrototypeOf(r)
        };
        r;
        )if(t=n())return t.v;
        return null
    }
    static createProxy(e) {
        var t=this;
        if("undefined"==typeof Proxy)return null;
        var r=Object.getOwnPropertyDescriptor(e,"length");
        if(r&&!r.configurable&&"value"in r&&!1===r.writable)return null;
        try{
            return new Proxy(e,{
                get:function(e,r,n){
                    return"getItem"===r?function(e){
                        return t.getItem(e)
                    }:"setItem"===r?function(e,r){
                        return t.setItem(e,r)
                    }:"removeItem"===r?function(e){
                        return t.removeItem(e)
                    }:"clear"===r?function(){
                        return t.clear()
                    }:"key"===r?function(e){
                        return t.key(e)
                    }:"length"===r?t.getLength():Reflect.get(e,r,n)
                }
            })
        }catch(e){
            return null
        }
    }
    static replaceStorageReference(e,t) {
        try{
            return e.localStorage=t,e.localStorage===t
        }catch(e){
            return!1
        }
    }
    static patchStorageObject(e) {
        var t=this;
        if(!this.canPatchStorageObject(e))return!1;
        try{
            return Object.defineProperties(e,{
                getItem:{
                    configurable:!0,writable:!0,value:function(e){
                        return t.getItem(e)
                    }
                },setItem:{
                    configurable:!0,writable:!0,value:function(e){
                        function t(t,r){
                            return e.apply(this,arguments)
                        }return t.toString=function(){
                            return e.toString()
                        },t
                    }((function(e,r){
                        return t.setItem(e,r)
                    }))
                },removeItem:{
                    configurable:!0,writable:!0,value:function(e){
                        return t.removeItem(e)
                    }
                },clear:{
                    configurable:!0,writable:!0,value:function(){
                        return t.clear()
                    }
                },key:{
                    configurable:!0,writable:!0,value:function(e){
                        return t.key(e)
                    }
                },length:{
                    configurable:!0,get:function(){
                        return t.getLength()
                    }
                }
            }),!0
        }catch(e){
            return!1
        }
    }
    static canPatchStorageObject(e) {
        try{
            if(!Object.isExtensible(e))return!1;
            return["getItem","setItem","removeItem","clear","key","length"].every((function(t){
                var r=Object.getOwnPropertyDescriptor(e,t);
                return!r||!0===r.configurable
            }))
        }catch(e){
            return!1
        }
    }
    static reinstallProxyReferenceIfNeeded() {
        var e=this.installed;
        if(null!=e&&e.usedProxy&&e.proxy){
            var t=i;
            try{
                t.localStorage!==e.proxy&&(t.localStorage=e.proxy)
            }catch(e){

            }
        }
    }
    static getVisibleKeys() {
        var e=[],t=new Set;
        if(!this.cleared)for(var n=this.getOriginalLength(),i=0; i<n;
        i+=1){
            var DirectPlayStorageSandbox=this.toNullableString(this.callOriginal("key",i));
            null===DirectPlayStorageSandbox||t.has(DirectPlayStorageSandbox)||null===this.overlay.get(DirectPlayStorageSandbox)||(t.add(DirectPlayStorageSandbox),e.push(DirectPlayStorageSandbox))
        }for(var l,o=r(this.overlay); !(l=o()).done;
        ){
            var u=l.value,c=u[0];
            null===u[1]||t.has(c)||(t.add(c),e.push(c))
        }return e
    }
    static getOriginalLength() {
        var e=this.backing;
        if(!e)return 0;
        if(e.methods.getLength)try{
            var t=Math.max(0,Math.floor(Number(e.methods.getLength())||0));
            if(t>0||null===e.methods.key(0))return t
        }catch(e){

        }var r=0;
        try{
            for(; r<1e5&&null!==e.methods.key(r);
            )r+=1
        }catch(e){
            return r
        }return r
    }
    static callOriginal(e) {
        var t=this.backing;
        if(!t)return"getItem"===e||"key"===e?null:void 0;
        try{
            for(var r,n=arguments.length,i=new Array(n>1?n-1:0),DirectPlayStorageSandbox=1; DirectPlayStorageSandbox<n;
            DirectPlayStorageSandbox++)i[DirectPlayStorageSandbox-1]=arguments[DirectPlayStorageSandbox];
            return(r=t.methods)[e].apply(r,i)
        }catch(t){
            return"getItem"===e||"key"===e?null:void 0
        }
    }
    static normalizeKey(e) {
        return String(e)
    }
    static toNullableString(e) {
        return"string"==typeof e?e:null
    }
}

const e = DirectPlayStorageSandbox;

DirectPlayStorageSandbox.sandboxed=!1,DirectPlayStorageSandbox.cleared=!1,DirectPlayStorageSandbox.backing=null,DirectPlayStorageSandbox.installed=null,DirectPlayStorageSandbox.overlay=new Map

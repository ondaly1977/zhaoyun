// @ts-nocheck
// 逆向生成自 chunks:///_virtual/GameViewAdapter.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, view, macro, ResolutionPolicy, screen } from 'cc';

const t = cclegacy;
const n = view;
const i = macro;
const o = ResolutionPolicy;
const r = screen;

var s = 1280;
var a = .5625;
var u = ["pc","desktop"];
var c = ["phone","mobile","tablet","pad"];
var m = ["windows","win32","mac","macos","os x","linux"];
var l = ["android","ios","iphone","ipad","ipod","harmony","openharmony","phone","mobile","tablet","pad"];

export class GameViewAdapter {
    [key: string]: any;
    static [key: string]: any;
    static applyDefault() {
        var e=this.resolveRuntimeMode();
        return"pc"===e?(n.setOrientation(i.ORIENTATION_LANDSCAPE),n.setDesignResolutionSize(720,s,o.FIXED_HEIGHT),e):(n.setOrientation(i.ORIENTATION_PORTRAIT),n.setDesignResolutionSize(720,s,this.resolveMobileResolutionPolicy()),e)
    }
    static resolveRuntimeMode() {
        return this.isPcRuntime()?"pc":"mobile"
    }
    static isPcRuntime() {
        return this.isPcMiniGameHost("wx")||this.isPcMiniGameHost("tt")
    }
    static isPcMiniGameHost(e) {
        var t=globalThis[e];
        if(null==t||!t.getSystemInfoSync)return!1;
        try{
            var n=t.getSystemInfoSync();
            return this.hasPcSystemInfo(n)
        }catch(t){
            return console.warn("[GameViewAdapter] Failed to detect "+e+" runtime system info.",t),!1
        }
    }
    static hasPcSystemInfo(e) {
        var t=this;
        if(!e)return!1;
        var n=this.normalizeSystemInfoValue(e.deviceType);
        if(n){
            if(this.matchesAnyKeyword(n,u))return!0;
            if(this.matchesAnyKeyword(n,c))return!1
        }var i=this.normalizeSystemInfoValue(e.platform);
        if("devtools"===i)return!1;
        var o=[i,e.system,e.model].map((function(e){
            return t.normalizeSystemInfoValue(e)
        })).filter((function(e){
            return e.length>0
        }));
        return!o.some((function(e){
            return t.matchesAnyKeyword(e,l)
        }))&&o.some((function(e){
            return t.matchesAnyKeyword(e,m)
        }))
    }
    static normalizeSystemInfoValue(e) {
        return"string"==typeof e?e.trim().toLowerCase():""
    }
    static matchesAnyKeyword(e,t) {
        return t.some((function(t){
            return e.includes(t)
        }))
    }
    static resolveMobileResolutionPolicy() {
        return this.getCurrentFrameAspectRatio()>a?o.FIXED_HEIGHT:o.FIXED_WIDTH
    }
    static getCurrentFrameAspectRatio() {
        var e=r.windowSize;
        if(e.width>0&&e.height>0)return e.width/e.height;
        var t=n.getVisibleSize();
        return t.width>0&&t.height>0?t.width/t.height:a
    }
}

const e = GameViewAdapter;

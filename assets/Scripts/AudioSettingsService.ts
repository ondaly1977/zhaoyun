// @ts-nocheck
// 逆向生成自 chunks:///_virtual/AudioSettingsService.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { GameLocalStorage } from './GameLocalStorage';

const u = extendsHelper;
const n = cclegacy;
const s = GameLocalStorage;

var i = "cdyyg_audio_settings_v1";
var t = {musicEnabled:!0,sfxEnabled:!0,musicVolume:1,sfxVolume:1};

function o(e,u){var n=Number(e);return Number.isFinite(n)?Math.max(0,Math.min(1,n)):u}
function c(){try{var e=s.getItem(i);if(!e)return u({},t);var n=JSON.parse(e),c=!1!==n.musicEnabled,l=!1!==n.sfxEnabled;return{musicEnabled:c,sfxEnabled:l,musicVolume:o(n.musicVolume,c?1:0),sfxVolume:o(n.sfxVolume,l?1:0)}}catch(e){return u({},t)}}
function l(e){s.setItem(i,JSON.stringify(e))}

export class AudioSettingsService {
    [key: string]: any;
    static [key: string]: any;
    static isMusicEnabled() {
        var e=c();
        return l(e),e.musicEnabled&&e.musicVolume>0
    }
    static setMusicEnabled(e) {
        var n=c();
        l(u({

        },n,{
            musicEnabled:e,musicVolume:e&&n.musicVolume<=0?1:n.musicVolume
        }))
    }
    static getMusicVolume() {
        var e=c();
        return l(e),e.musicEnabled?e.musicVolume:0
    }
    static setMusicVolume(e) {
        var n=o(e,t.musicVolume),s=c();
        l(u({

        },s,{
            musicEnabled:n>0,musicVolume:n
        }))
    }
    static isSfxEnabled() {
        var e=c();
        return l(e),e.sfxEnabled&&e.sfxVolume>0
    }
    static setSfxEnabled(e) {
        var n=c();
        l(u({

        },n,{
            sfxEnabled:e,sfxVolume:e&&n.sfxVolume<=0?1:n.sfxVolume
        }))
    }
    static getSfxVolume() {
        var e=c();
        return l(e),e.sfxEnabled?e.sfxVolume:0
    }
    static setSfxVolume(e) {
        var n=o(e,t.sfxVolume),s=c();
        l(u({

        },s,{
            sfxEnabled:n>0,sfxVolume:n
        }))
    }
}

const e = AudioSettingsService;

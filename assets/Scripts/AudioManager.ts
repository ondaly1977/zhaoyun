// @ts-nocheck
// 逆向生成自 chunks:///_virtual/AudioManager.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Node, AudioSource, game, Game, Button } from 'cc';
import { ResourceLoadCache } from './ResourceLoadCache';
import { AudioSettingsService } from './AudioSettingsService';
import { HAND_ATTACK_SFX_CONFIG } from './HandAttackSfxConfig';
import { getNodeChildren } from './NodeChildren';
import { scheduleRuntimeDelay } from './RuntimeTimer';

const o = createForOfIteratorHelperLoose;
const i = cclegacy;
const n = Node;
const t = AudioSource;
const a = game;
const s = Game;
const r = Button;
const l = ResourceLoadCache;
const u = AudioSettingsService;
const h = HAND_ATTACK_SFX_CONFIG;
const c = getNodeChildren;
const d = scheduleRuntimeDelay;

var p;
var f = {lobby:{path:"audio/bgm/bgm_loby",volume:.75},battle:{path:"audio/bgm/bgm_battle",volume:.85},huaguoshanDefense:{path:"audio/bgm/bgm_hgs",volume:.85}};
var g = {win:["audio/bgm/sound_win","audio/sfx/sound_win"],lose:["audio/bgm/sound_lose","audio/sfx/sound_lose"]};
var m = ["audio/bgm/hgs_end"];
var S = ["audio/bgm/coins"];
var y = {di:"audio/bgm/dijiejiban",tian:"audio/bgm/tianjiejiban",youming:"audio/bgm/youmingjiejiban"};
var V = ["audio/hero/wk_fight01","audio/hero/wk_fight02","audio/hero/wk_fight_03"];
var C = ["audio/hero/ce01","audio/hero/ce02","audio/hero/ce03"];
var v = {hero_di_bajie:["audio/hero/bj","audio/hero/wn01"],hero_di_shaseng:["audio/hero/ss","audio/hero/wj01"],hero_di_weizheng:["audio/hero/wz"]};
var _ = {hero_di_lijing:["audio/hero/lj"],hero_tian_change:["audio/hero/ce"],hero_tian_nezha:["audio/hero/nz"],hero_tian_yangjian:["audio/hero/yj"]};
var k = {hero_youming_yanwang:["audio/hero/yw"],hero_youming_mengpo:["audio/hero/mp"],hero_youming_mamian:["audio/hero/mm"],hero_youming_niutou:["audio/hero/nt"]};
var x = {hero_niuma:["audio/hero/niuma01","audio/hero/niuma02"],hero_wangpo:["audio/hero/wp_laugh"]};
var b = ["audio/hero/amtf"];
var H = ["audio/hero/wp01","audio/hero/wp02"];
var w = ["audio/hero/common_fight_man01","audio/hero/common_fight_man02","audio/hero/common_fight_man03","audio/hero/common_fight_man05"];
var E = ["audio/hero/common_man_combat_01","audio/hero/common_man_combat_02","audio/hero/common_man_combat_03","audio/hero/common_man_combat_04","audio/hero/common_man_combat_05"];
var B = ["audio/hero/common_boss01","audio/hero/common_boss02","audio/hero/common_boss03","audio/hero/common_boss05"];
var I = ["audio/hero/common_boss01_woman","audio/hero/common_boss02_woman"];
var A = [].concat(B,I);
var P = [].concat(w,E);
var D = ["audio/hero/wp_laugh"];
var R = w;
var L = {hero_tian_change:C,hero_youming_mengpo:I,hero_wangpo:D};
var M = {hero_wukong:["audio/hero/wk01","audio/hero/wk02","audio/hero/wk03","audio/hero/wk04"],hero_di_bajie:v.hero_di_bajie,hero_di_shaseng:v.hero_di_shaseng,hero_di_weizheng:v.hero_di_weizheng,hero_di_lijing:_.hero_di_lijing,hero_tian_change:_.hero_tian_change,hero_tian_nezha:_.hero_tian_nezha,hero_tian_yangjian:_.hero_tian_yangjian,hero_youming_yanwang:k.hero_youming_yanwang,hero_youming_mengpo:k.hero_youming_mengpo,hero_youming_mamian:k.hero_youming_mamian,hero_youming_niutou:k.hero_youming_niutou,hero_niuma:x.hero_niuma,hero_wangpo:x.hero_wangpo,hero_hgs_tangseng:b};
var N = {hero_wangpo:H};
var F = ["audio/hero/ghost01","audio/hero/ghost02","audio/hero/ghost03","audio/hero/ghost04"];
var T = {hero_wukong:V,hero_di_bajie:E,hero_di_shaseng:E,hero_di_weizheng:E,hero_di_lijing:E,hero_tian_change:["audio/hero/cebisha"].concat(C),hero_tian_nezha:E,hero_tian_yangjian:E,hero_youming_yanwang:[].concat(F,B),hero_youming_mengpo:[].concat(F,I),hero_youming_mamian:[].concat(F,B),hero_youming_niutou:[].concat(F,B),hero_niuma:E,hero_wangpo:H};
var U = {hero_wukong:V,hero_di_bajie:w,hero_di_shaseng:w,hero_di_weizheng:w,hero_di_lijing:w,hero_tian_change:C,hero_tian_nezha:w,hero_tian_yangjian:w,hero_youming_yanwang:B,hero_youming_mengpo:I,hero_youming_mamian:B,hero_youming_niutou:B,hero_niuma:w,hero_wangpo:D};
var O = "configs/ui/audio_events";
var q = "ui.click";
var Y = .15;
var j = {"audio/hero/wk04":1.7,"audio/hero/wk_fight01":.55,"audio/hero/wk_fight02":1.2,"audio/hero/lj01":2.3,"audio/hero/nz02":2.3,"audio/hero/ghost01":9.55,"audio/hero/ghost02":5,"audio/hero/nt01":2.75};
var W = {"battle.item.zhaohun":3.2};
var G = {hero_niuma:{linePaths:x.hero_niuma,effortPaths:R},hero_wangpo:{linePaths:H,effortPaths:D}};

export class AudioManager {
    [key: string]: any;
    static [key: string]: any;
    static init() {
        var e,o;
        if(null==(e=this.root)||!e.isValid||null==(o=this.source)||!o.isValid){
            this.root=new n("AudioManager"),this.source=this.root.addComponent(t),this.source.playOnAwake=!1,this.source.loop=!0,this.putonChannel=this.root.addComponent(t),this.putonChannel.loop=!1,this.putonChannel.playOnAwake=!1,this.heroVoiceChannel=this.root.addComponent(t),this.heroVoiceChannel.loop=!1,this.heroVoiceChannel.playOnAwake=!1,this.heroComposeVoiceChannel=this.root.addComponent(t),this.heroComposeVoiceChannel.loop=!1,this.heroComposeVoiceChannel.playOnAwake=!1,this.hyakkiYagyoLoopChannel=this.root.addComponent(t),this.hyakkiYagyoLoopChannel.loop=!0,this.hyakkiYagyoLoopChannel.playOnAwake=!1,this.preloadPutonClip(),this.sfxChannels=[];
            for(var i=0; i<this.SFX_CHANNEL_COUNT;
            i+=1){
                var s=this.root.addComponent(t);
                s.loop=!1,s.playOnAwake=!1,this.sfxChannels.push(s)
            }a.addPersistRootNode(this.root),this.loadAudioEventConfig((function(){

            })),this.applyMusicEnabled(),this.applySfxEnabled(),this.bindBrowserAudioUnlock(),this.bindLifecycleAudioRecovery()
        }
    }
    static playBgmForScene(e) {
        var o=this;
        this.init(),this.currentScene=e;
        var i=f[e];
        this.currentBgmBaseVolume=i.volume;
        var n=this.source;
        if(n)if(n.volume=this.getMusicOutputVolume(i.volume),u.isMusicEnabled())if(this.currentPath===i.path&&n.clip)n.playing||this.playSourceOrWaitForGesture(n);
        else{
            var t=++this.requestVersion;
            this.mainAudioSessionVersion+=1,n.stop(),l.loadAudioClip(i.path,(function(e,n){
                t===o.requestVersion&&(!e&&n&&o.source?(o.currentPath=i.path,o.source.clip=n,o.source.loop=!0,o.currentBgmBaseVolume=i.volume,o.source.volume=o.getMusicOutputVolume(i.volume),u.isMusicEnabled()?o.playSourceOrWaitForGesture(o.source):o.source.stop()):console.error("[AudioManager] Failed to load BGM.",i.path,e))
            }))
        }else n.stop()
    }
    static setMusicEnabled(e) {
        this.init(),u.setMusicEnabled(e),this.applyMusicEnabled()
    }
    static setMusicVolume(e) {
        this.init(),u.setMusicVolume(e),this.applyMusicEnabled()
    }
    static beginExternalAudioInterruption() {
        0===this.activeExternalAudioInterruptionIds.size&&(this.pendingSceneBgmRecovery=null);
        var e={
            id:++this.externalAudioInterruptionSerial
        };
        this.activeExternalAudioInterruptionIds.add(e.id);
        var o=this.captureSceneBgmForExternalInterruption();
        if(o&&(this.pendingSceneBgmRecovery=o,o.source.playing))try{
            o.source.pause()
        }catch(e){
            console.warn("[AudioManager] Failed to pause BGM for external audio interruption.",e)
        }return e
    }
    static endExternalAudioInterruption(e) {
        this.activeExternalAudioInterruptionIds.delete(e.id)&&(this.activeExternalAudioInterruptionIds.size>0||this.schedulePendingSceneBgmRecovery())
    }
    static setSfxEnabled(e) {
        this.init(),u.setSfxEnabled(e),this.applySfxEnabled()
    }
    static setSfxVolume(e) {
        this.init(),u.setSfxVolume(e),this.applySfxEnabled()
    }
    static playResultSfx(e) {
        this.playResultBgmFromCandidates(g[e],e)
    }
    static playHuaguoshanResultSfx() {
        this.stopHeroVoice(),this.stopHyakkiYagyoLoopSfx(),this.playResultBgmFromCandidates(m,null)
    }
    static playResultBgmFromCandidates(e,o) {
        this.mainAudioSessionVersion+=1;
        var i=this.source;
        if(i)if(u.isMusicEnabled()){
            i.loop=!1,this.currentBgmBaseVolume=.9,i.volume=this.getMusicOutputVolume(this.currentBgmBaseVolume),this.currentPath=null,i.stop();
            var n=++this.resultRequestVersion;
            this.playBgmFromCandidates(i,e,n,0,o)
        }else i.stop()
    }
    static playBgmFromCandidates(e,o,i,n,t) {
        var a=this;
        if(n>=o.length)return console.warn("[AudioManager] Failed to load result BGM.",{
            requestVersion:i,candidates:o
        }),void(t&&this.playResultSfxFallback(t));
        var s=o[n];
        l.loadAudioClip(s,(function(s,r){
            i===a.resultRequestVersion&&(!s&&r?(e.clip=r,e.loop=!1,e.volume=a.getMusicOutputVolume(a.currentBgmBaseVolume),u.isMusicEnabled()?e.play():e.stop()):a.playBgmFromCandidates(e,o,i,n+1,t))
        }))
    }
    static playResultSfxFallback(e) {
        var o="win"===e?"sound_win":"sound_lose";
        this.playSfxFromCandidates(this.getEventCandidates(o),this.nextSfxRequestVersion(),0,!1,!1)
    }
    static playHandAttackSfx(e) {
        var o,i=e.trim();
        if(i){
            var n=null!=(o=h[i])?o:"audio/sfx/hit_"+i;
            this.shouldSkipCrowdedHandAttackSfx(n)||this.playSfx(n,this.randomRange(.88,1))
        }
    }
    static playHeroWeaponSpearSfx() {
        this.playSfx("audio/sfx/hit_spear")
    }
    static playEvent(e,o) {
        var i,n=this;
        void 0===o&&(o=1);
        var t=e.trim();
        t&&(t===q&&this.shouldSkipDuplicateDefaultClick()||(this.blockHeroIdleVoice(null!=(i=W[t])?i:0),this.loadAudioEventConfig((function(){
            var e,i=null==(e=n.audioEventConfig)?void 0:e[t];
            i&&n.playSfxFromEventValue(i,o)
        }))))
    }
    static bindDefaultButtonClickSounds(e) {
        if(null!=e&&e.isValid){
            this.bindDefaultButtonClickSound(e);
            for(var i,n=o(c(e)); !(i=n()).done;
            ){
                var t=i.value;
                this.bindDefaultButtonClickSounds(t)
            }
        }
    }
    static skipDefaultButtonClickSound(e) {
        null!=e&&e.isValid&&this.skipDefaultClickNodes.add(e)
    }
    static playClickSfx() {
        this.playEvent("ui.click")
    }
    static playLevelupSfx() {
        this.playEvent("battle.hand.merge")
    }
    static playDaojuSfx() {
        this.playEvent("battle.item.use")
    }
    static playTangSengAttackSfx() {
        this.playEvent("battle.tangseng.attack")
    }
    static playTangSengSkillCastVoice() {
        var e=Date.now()/1e3;
        if(!this.canPlayTangSengAmitabhaVoice(e))return!0;
        var o=this.playHeroVoice(b[0],1.1);
        return o&&(this.lastTangSengAmitabhaVoiceSeconds=e),o
    }
    static playHuaguoshanCoreDamageSfx() {
        this.playSfx("audio/bgm/hgs_attack")
    }
    static playTangSengAlertSfx() {
        this.playEvent("battle.tangseng.alert")
    }
    static playFanpaiSfx() {
        this.playEvent("battle.tool.shovel.dig")
    }
    static playPutonSfx() {
        this.init(),this.playPutonSfxDirect()
    }
    static warmupPutonSfx() {
        this.init(),this.preloadPutonClip()
    }
    static playShoupaiSfx() {
        this.playEvent("battle.hand.gain")
    }
    static playCoinsSfx() {
        this.playEvent("ui.reward.claim")
    }
    static playReadySfx() {
        this.playEvent("battle.summon.ready")
    }
    static playMonsterSpawnSfx(e) {
        this.playEvent("妖"===e||"boss"===e?"battle.monster.spawn.boss":"battle.monster.spawn.normal")
    }
    static playHyakkiYagyoWarningSfx() {
        this.blockHeroIdleVoice(2.5),this.playSfx("audio/hero/baigui")
    }
    static startHyakkiYagyoLoopSfx() {
        this.hyakkiYagyoLoopRequested=!0,this.playHyakkiYagyoLoopSfxDirect()
    }
    static stopHyakkiYagyoLoopSfx() {
        var e;
        this.hyakkiYagyoLoopRequested=!1,null!=(e=this.hyakkiYagyoLoopChannel)&&e.playing&&this.hyakkiYagyoLoopChannel.stop()
    }
    static playShandianSfx() {
        this.playEvent("battle.deity.select")
    }
    static playFactionSynergySfx(e) {
        this.playSfx(y[e])
    }
    static playEmergencyKnockbackSfx() {
        this.playSfx("audio/hero/back")
    }
    static playCallOutBossAngerSfx() {
        var e=this;
        this.blockHeroIdleVoice(1.2);
        for(var o=0; o<3;
        o+=1){
            var i=function(){
                return e.playSfx("audio/hero/common_man_combat_03")
            };
            0===o?i():d(i,.22*o)
        }
    }
    static playMonkeyKingComposeVoice() {
        this.playHeroComposeVoice("hero_wukong")
    }
    static playHeroComposeVoice(e) {
        var o=e.trim();
        if(o){
            var i=M[o];
            if(i&&0!==i.length){
                var n="hero_hgs_tangseng"===o,t=Date.now()/1e3;
                if(!n||this.canPlayTangSengAmitabhaVoice(t)){
                    var a=i[Math.floor(Math.random()*i.length)];
                    (this.playHeroComposeVoiceDirect(a,2.5)||this.queueHeroComposeVoice(a,2.5))&&n&&(this.lastTangSengAmitabhaVoiceSeconds=t)
                }
            }
        }
    }
    static playHeroLevelUpVoice(e) {
        var o=e.trim();
        if(o){
            var i=this.getHeroLevelUpVoicePaths(o);
            if(0!==i.length){
                var n="hero_hgs_tangseng"===o,t=Date.now()/1e3;
                if(!n||this.canPlayTangSengAmitabhaVoice(t)){
                    var a=i[Math.floor(Math.random()*i.length)];
                    (this.playHeroComposeVoiceDirect(a,1.25)||this.queueHeroComposeVoice(a,1.25))&&n&&(this.lastTangSengAmitabhaVoiceSeconds=t)
                }
            }
        }
    }
    static hasHeroIdleVoice(e) {
        return this.getHeroIdleVoicePaths(e).length>0
    }
    static canPlayHeroIdleVoice() {
        var e,o;
        if(this.init(),!u.isSfxEnabled())return!1;
        var i=Date.now()/1e3;
        return!(i<this.heroVoiceBusyUntilSeconds||i<this.heroIdleVoiceBlockedUntilSeconds)&&(!(i<this.heroComposeVoiceBusyUntilSeconds||!0===(null==(e=this.heroComposeVoiceChannel)?void 0:e.playing))&&(!this.hyakkiYagyoLoopRequested&&!0!==(null==(o=this.heroVoiceChannel)?void 0:o.playing)))
    }
    static playHeroIdleVoice(e) {
        if(!this.canPlayHeroIdleVoice())return!1;
        var o=e.trim(),i=this.getHeroIdleVoicePaths(o);
        if(0===i.length)return!1;
        var n=this.playHeroVoice(i[Math.floor(Math.random()*i.length)],2.5),t=G[o];
        return n&&t&&this.scheduleNextSparseHeroSkillCastLine(o,t,Date.now()/1e3),n
    }
    static stopHeroVoice() {
        var e,o;
        this.heroVoiceRequestVersion+=1,this.heroComposeVoiceRequestVersion+=1,this.heroVoiceBusyUntilSeconds=-Number.POSITIVE_INFINITY,this.heroComposeVoiceBusyUntilSeconds=-Number.POSITIVE_INFINITY,this.lastTangSengAmitabhaVoiceSeconds=-Number.POSITIVE_INFINITY,this.clearPendingHeroComposeVoice(),this.clearHeroVoiceDuck(),this.clearSparseHeroSkillCastVoiceState(),null!=(e=this.heroVoiceChannel)&&e.playing&&this.heroVoiceChannel.stop(),null!=(o=this.heroComposeVoiceChannel)&&o.playing&&this.heroComposeVoiceChannel.stop()
    }
    static playHeroSkillCastVoice(e) {
        var o=e.trim();
        if(!o)return!1;
        var i=G[o];
        if(i)return this.playSparseHeroSkillCastVoice(o,i);
        var n=T[o];
        if(!n||0===n.length)return!1;
        var t=Date.now()/1e3;
        if(t-this.lastHeroSkillCastVoiceSeconds<.6)return!0;
        var a=n[Math.floor(Math.random()*n.length)];
        return!!this.playHeroVoice(a,1.1)&&(this.lastHeroSkillCastVoiceSeconds=t,!0)
    }
    static playBossSkillCastVoice() {
        if(0!==A.length){
            var e=Date.now()/1e3;
            e<this.heroVoiceBusyUntilSeconds||e-this.lastBossSkillCastVoiceSeconds<2.5||this.playHeroVoice(A[Math.floor(Math.random()*A.length)],1.3)&&(this.lastBossSkillCastVoiceSeconds=e)
        }
    }
    static playHeroFightVoice(e) {
        var o,i,n=e.trim();
        if(n){
            var t=Date.now()/1e3;
            if(!(t<this.heroVoiceBusyUntilSeconds))if(!(t-(null!=(o=this.heroFightVoiceLastPlayedSeconds.get(n))?o:-Number.POSITIVE_INFINITY)<3)){
                var a=null!=(i=U[n])?i:P;
                0!==a.length&&this.playHeroVoice(a[Math.floor(Math.random()*a.length)],1.3)&&this.heroFightVoiceLastPlayedSeconds.set(n,t)
            }
        }
    }
    static getHeroLevelUpVoicePaths(e) {
        var o,i;
        return"hero_hgs_tangseng"===e?b:null!=(o=null!=(i=L[e])?i:U[e])?o:w
    }
    static warmupCoinsSfx() {
        this.init(),l.loadAudioClip(S[0],(function(){

        }))
    }
    static playPutonSfxDirect() {
        var e=this;
        if(u.isSfxEnabled()){
            var o=this.putonChannel;
            o&&this.preloadPutonClip((function(){
                u.isSfxEnabled()&&e.putonClip&&(o.playing&&o.stop(),o.clip=e.putonClip,o.loop=!1,o.volume=u.getSfxVolume(),o.play())
            }))
        }
    }
    static playSfxFromEventValue(e,o) {
        void 0===o&&(o=1);
        var i=e.trim();
        if(i){
            var n=this.nextSfxRequestVersion();
            this.playSfxFromCandidates(this.getEventCandidates(i),n,0,!1,!0,o)
        }
    }
    static getEventCandidates(e) {
        return e.startsWith("audio/")?[e]:["audio/sfx/"+e,"audio/bgm/"+e,"audio/hero/"+e]
    }
    static preloadPutonClip(e) {
        this.putonClip?e&&e():(e&&this.putonClipWaiters.push(e),this.putonClipLoading||(this.putonClipLoading=!0,this.loadPutonClip()))
    }
    static loadPutonClip() {
        var e=this,o="audio/bgm/puton";
        l.loadAudioClip(o,(function(i,n){
            if(i||!n){
                console.error("[AudioManager] Failed to load puton SFX.",o,i),e.putonClipLoading=!1;
                var t=e.putonClipWaiters.slice();
                return e.putonClipWaiters=[],void t.forEach((function(e){
                    return e()
                }))
            }e.putonClip=n,e.putonChannel&&(e.putonChannel.clip=n),e.putonClipLoading=!1;
            var a=e.putonClipWaiters.slice();
            e.putonClipWaiters=[],a.forEach((function(e){
                return e()
            }))
        }))
    }
    static playSfx(e,o) {
        var i=this;
        if(void 0===o&&(o=1),this.init(),u.isSfxEnabled()){
            var n=this.nextSfxChannel();
            n&&(this.shouldSkipCrowdedSfx()||this.loadSfxClip(e,(function(t){
                u.isSfxEnabled()&&(t?i.playClipOnSource(n,t,o):console.error("[AudioManager] Failed to load SFX.",e))
            })))
        }
    }
    static playHeroVoice(e,o) {
        var i,n=this;
        if(this.init(),!u.isSfxEnabled())return!1;
        var t=this.heroVoiceChannel;
        if(!t)return!1;
        var a=Date.now()/1e3;
        if(t.playing||a<this.heroVoiceBusyUntilSeconds||!0===(null==(i=this.heroComposeVoiceChannel)?void 0:i.playing)||a<this.heroComposeVoiceBusyUntilSeconds)return!1;
        var s=this.nextHeroVoiceRequestVersion();
        return this.markHeroVoiceBusy(o),this.loadSfxClip(e,(function(i){
            var a;
            if(s===n.heroVoiceRequestVersion&&u.isSfxEnabled())if(i){
                var r=Date.now()/1e3;
                if(!(!0===(null==(a=n.heroComposeVoiceChannel)?void 0:a.playing)||r<n.heroComposeVoiceBusyUntilSeconds)){
                    t.clip=i,t.loop=!1,t.volume=n.getHeroVoiceOutputVolume(),t.play();
                    var l=n.resolveHeroVoiceEffectiveDurationSeconds(e,i,o);
                    n.markHeroVoiceBusy(n.resolveHeroVoiceBusySeconds(l,o)),n.stopHeroVoiceAfterSilentTail(t,i,(function(){
                        return s===n.heroVoiceRequestVersion
                    }),l)
                }
            }else console.error("[AudioManager] Failed to load hero voice.",e)
        })),!0
    }
    static playHyakkiYagyoLoopSfxDirect() {
        var e=this;
        if(this.init(),this.hyakkiYagyoLoopRequested&&u.isSfxEnabled()){
            var o=this.hyakkiYagyoLoopChannel;
            o&&!o.playing&&this.loadSfxClip("audio/hero/baigui2",(function(i){
                e.hyakkiYagyoLoopRequested&&u.isSfxEnabled()&&i&&(o.clip=i,o.loop=!0,o.volume=u.getSfxVolume(),o.play())
            }))
        }
    }
    static playSfxFromCandidates(e,o,i,n,t,a) {
        var s=this;
        if(void 0===i&&(i=0),void 0===n&&(n=!1),void 0===t&&(t=!0),void 0===a&&(a=1),this.init(),u.isSfxEnabled())if(i>=e.length)t&&console.warn("[AudioManager] Failed to load SFX.",{
            requestVersion:o,candidates:e
        });
        else{
            var r=this.nextSfxChannel();
            if(r&&(n||!this.shouldSkipCrowdedSfx())){
                var l=e[i];
                this.loadSfxClip(l,(function(n){
                    n?u.isSfxEnabled()&&s.playClipOnSource(r,n,a):s.playSfxFromCandidates(e,o,i+1,!0,t,a)
                }))
            }
        }
    }
    static isMusicEnabled() {
        return u.isMusicEnabled()
    }
    static getMusicVolume() {
        return u.getMusicVolume()
    }
    static isSfxEnabled() {
        return u.isSfxEnabled()
    }
    static getSfxVolume() {
        return u.getSfxVolume()
    }
    static applyMusicEnabled() {
        var e=this.source;
        e&&(e.volume=this.getMusicOutputVolume(this.currentBgmBaseVolume),u.isMusicEnabled()?e.clip&&!e.playing&&this.playSourceOrWaitForGesture(e):e.stop())
    }
    static isCurrentSceneBgm(e) {
        var o=this.currentScene,i=this.currentPath;
        return Boolean(e.isValid&&o&&i&&e.clip&&e.loop&&i===f[o].path)
    }
    static captureSceneBgmForExternalInterruption() {
        var e=this.source;
        return null!=e&&e.isValid&&u.isMusicEnabled()&&this.isCurrentSceneBgm(e)&&(e.playing||e.state===t.AudioState.PAUSED||e.state===t.AudioState.INTERRUPTED||e.state===t.AudioState.STOPPED)&&this.currentScene&&this.currentPath&&e.clip?{
            scene:this.currentScene,path:this.currentPath,sessionVersion:this.mainAudioSessionVersion,source:e,clip:e.clip
        }:null
    }
    static schedulePendingSceneBgmRecovery() {
        var e=this,o=this.pendingSceneBgmRecovery;
        o&&d((function(){
            e.tryRestoreSceneBgmAfterExternalInterruption(o)
        }),.2)
    }
    static tryRestoreSceneBgmAfterExternalInterruption(e) {
        if(this.pendingSceneBgmRecovery===e&&this.gameVisible&&!(this.activeExternalAudioInterruptionIds.size>0)){
            var o=this.source;
            null!=o&&o.isValid&&u.isMusicEnabled()&&this.currentScene===e.scene&&this.currentPath===e.path&&this.mainAudioSessionVersion===e.sessionVersion&&o===e.source&&o.clip===e.clip&&this.isCurrentSceneBgm(o)?o.playing?this.pendingSceneBgmRecovery=null:(this.pendingSceneBgmRecovery=null,this.playSourceOrWaitForGesture(o)):this.pendingSceneBgmRecovery=null
        }
    }
    static bindLifecycleAudioRecovery() {
        this.lifecycleAudioRecoveryBound||(this.lifecycleAudioRecoveryBound=!0,a.on(s.EVENT_HIDE,this.onGameHide),a.on(s.EVENT_SHOW,this.onGameShow))
    }
    static bindBrowserAudioUnlock() {
        if(!this.browserAudioUnlockBound&&"undefined"!=typeof window){
            this.browserAudioUnlockBound=!0;
            var e={
                capture:!0,passive:!0
            };
            window.addEventListener("pointerdown",this.browserAudioUnlockHandler,e),window.addEventListener("touchend",this.browserAudioUnlockHandler,e),window.addEventListener("mousedown",this.browserAudioUnlockHandler,e),window.addEventListener("keydown",this.browserAudioUnlockHandler,e)
        }
    }
    static unbindBrowserAudioUnlock() {
        if(this.browserAudioUnlockBound&&"undefined"!=typeof window){
            this.browserAudioUnlockBound=!1;
            var e={
                capture:!0
            };
            window.removeEventListener("pointerdown",this.browserAudioUnlockHandler,e),window.removeEventListener("touchend",this.browserAudioUnlockHandler,e),window.removeEventListener("mousedown",this.browserAudioUnlockHandler,e),window.removeEventListener("keydown",this.browserAudioUnlockHandler,e)
        }
    }
    static playSourceOrWaitForGesture(e) {
        try{
            e.play()
        }catch(e){
            console.warn("[AudioManager] BGM playback is waiting for user gesture.",e)
        }e.playing?this.unbindBrowserAudioUnlock():this.bindBrowserAudioUnlock()
    }
    static resumeCurrentBgmAfterUserGesture() {
        if(u.isMusicEnabled()){
            var e=this.source;
            e&&(e.clip?e.playing||this.playSourceOrWaitForGesture(e):this.currentScene&&this.playBgmForScene(this.currentScene))
        }else this.unbindBrowserAudioUnlock()
    }
    static applySfxEnabled() {
        var e=u.getSfxVolume();
        if(this.putonChannel&&(this.putonChannel.volume=e),this.heroVoiceChannel&&(this.heroVoiceChannel.volume=this.getHeroVoiceOutputVolume()),this.heroComposeVoiceChannel&&(this.heroComposeVoiceChannel.volume=e),this.hyakkiYagyoLoopChannel&&(this.hyakkiYagyoLoopChannel.volume=e),u.isSfxEnabled())this.hyakkiYagyoLoopRequested&&this.playHyakkiYagyoLoopSfxDirect();
        else{
            this.heroVoiceRequestVersion+=1,this.heroComposeVoiceRequestVersion+=1,this.heroVoiceBusyUntilSeconds=-Number.POSITIVE_INFINITY,this.heroComposeVoiceBusyUntilSeconds=-Number.POSITIVE_INFINITY;
            for(var i,n=o(this.sfxChannels); !(i=n()).done;
            ){
                var t=i.value;
                t.playing&&t.stop()
            }this.putonChannel&&this.putonChannel.playing&&this.putonChannel.stop(),this.heroVoiceChannel&&this.heroVoiceChannel.playing&&this.heroVoiceChannel.stop(),this.heroComposeVoiceChannel&&this.heroComposeVoiceChannel.playing&&this.heroComposeVoiceChannel.stop(),this.clearPendingHeroComposeVoice(),this.clearHeroVoiceDuck(),this.clearSparseHeroSkillCastVoiceState(),this.hyakkiYagyoLoopChannel&&this.hyakkiYagyoLoopChannel.playing&&this.hyakkiYagyoLoopChannel.stop()
        }
    }
    static nextSfxChannel() {
        0===this.sfxChannels.length&&this.init();
        var e=this.sfxChannels[this.sfxChannelIndex%this.sfxChannels.length];
        return this.sfxChannelIndex+=1,e
    }
    static nextSfxRequestVersion() {
        return this.sfxRequestVersion+=1,this.sfxRequestVersion
    }
    static nextHeroVoiceRequestVersion() {
        return this.heroVoiceRequestVersion+=1,this.heroVoiceRequestVersion
    }
    static nextHeroComposeVoiceRequestVersion() {
        return this.heroComposeVoiceRequestVersion+=1,this.heroComposeVoiceRequestVersion
    }
    static getHeroIdleVoicePaths(e) {
        var o,i,n=e.trim();
        return n&&null!=(o=null!=(i=N[n])?i:M[n])?o:[]
    }
    static blockHeroIdleVoice(e) {
        e<=0||(this.heroIdleVoiceBlockedUntilSeconds=Math.max(this.heroIdleVoiceBlockedUntilSeconds,Date.now()/1e3+e))
    }
    static playSparseHeroSkillCastVoice(e,o) {
        var i=Date.now()/1e3;
        return!!this.tryPlaySparseHeroSkillCastLine(e,o,i)||this.tryPlaySparseHeroSkillCastEffort(e,o,i)
    }
    static tryPlaySparseHeroSkillCastLine(e,o,i) {
        var n=o.linePaths;
        if(0===n.length)return!1;
        var t=this.heroSkillCastLineReadyAtSeconds.get(e);
        return void 0===t?(this.scheduleNextSparseHeroSkillCastLine(e,o,i),!1):!(i<t)&&(!!this.playHeroVoice(n[Math.floor(Math.random()*n.length)],1.1)&&(this.scheduleNextSparseHeroSkillCastLine(e,o,i),this.blockHeroIdleVoice(this.getSparseHeroSkillCastLineCooldownBounds(o).minSeconds),!0))
    }
    static tryPlaySparseHeroSkillCastEffort(e,o,i) {
        var n,t,a=o.effortPaths;
        if(0===a.length)return!1;
        var s=null!=(n=o.effortCooldownSeconds)?n:4;
        return!(i-(null!=(t=this.heroSkillCastEffortLastPlayedSeconds.get(e))?t:-Number.POSITIVE_INFINITY)<s)&&(!!this.playHeroVoice(a[Math.floor(Math.random()*a.length)],.9)&&(this.heroSkillCastEffortLastPlayedSeconds.set(e,i),!0))
    }
    static scheduleNextSparseHeroSkillCastLine(e,o,i) {
        var n=this.getSparseHeroSkillCastLineCooldownBounds(o),t=n.minSeconds,a=n.maxSeconds;
        this.heroSkillCastLineReadyAtSeconds.set(e,i+this.randomRange(t,a))
    }
    static getSparseHeroSkillCastLineCooldownBounds(e) {
        var o,i,n=null!=(o=e.lineCooldownMinSeconds)?o:30,t=null!=(i=e.lineCooldownMaxSeconds)?i:60;
        return{
            minSeconds:Math.min(n,t),maxSeconds:Math.max(n,t)
        }
    }
    static clearSparseHeroSkillCastVoiceState() {
        this.heroSkillCastEffortLastPlayedSeconds.clear(),this.heroSkillCastLineReadyAtSeconds.clear()
    }
    static loadSfxClip(e,i) {
        var n=this,t=this.sfxClipCache.get(e);
        if(t)i(t);
        else{
            var a=this.sfxClipLoadingCallbacks.get(e);
            a?a.push(i):(this.sfxClipLoadingCallbacks.set(e,[i]),l.loadAudioClip(e,(function(i,t){
                var a,s=null!=(a=n.sfxClipLoadingCallbacks.get(e))?a:[];
                if(n.sfxClipLoadingCallbacks.delete(e),!i&&t){
                    n.sfxClipCache.set(e,t);
                    for(var r,l=o(s); !(r=l()).done;
                    ){
                        (0,r.value)(t)
                    }
                }else for(var u,h=o(s); !(u=h()).done;
                ){
                    (0,u.value)(null)
                }
            })))
        }
    }
    static playClipOnSource(e,o,i) {
        void 0===i&&(i=1),e.loop=!1,e.volume=1,e.playOneShot(o,i*u.getSfxVolume())
    }
    static getMusicOutputVolume(e) {
        return e*u.getMusicVolume()
    }
    static loadAudioEventConfig(e) {
        var o=this;
        this.audioEventConfig?e():(this.audioEventConfigWaiters.push(e),this.audioEventConfigLoading||(this.audioEventConfigLoading=!0,l.loadJsonAsset(O,(function(e,i){
            o.audioEventConfigLoading=!1,e||!i?(console.error("[AudioManager] Failed to load audio event config.",O,e),o.audioEventConfig={

            }):o.audioEventConfig=i.json,o.audioEventConfigWaiters.splice(0,o.audioEventConfigWaiters.length).forEach((function(e){
                return e()
            }))
        }))))
    }
    static bindDefaultButtonClickSound(e) {
        var o=this;
        !e.getComponent(r)||this.defaultClickBoundNodes.has(e)||this.skipDefaultClickNodes.has(e)||(this.defaultClickBoundNodes.add(e),e.on(r.EventType.CLICK,(function(){
            return o.playEvent(q)
        })))
    }
    static shouldSkipDuplicateDefaultClick() {
        var e=Date.now()/1e3;
        return e-this.lastDefaultClickSeconds<.05||(this.lastDefaultClickSeconds=e,!1)
    }
    static shouldSkipCrowdedHandAttackSfx(e) {
        for(var o,i=Date.now()/1e3,n=null!=(o=this.handAttackSfxPlayedSecondsByPath.get(e))?o:[],t=i-.08,a=0,s=0; s<n.length;
        s+=1){
            var r=n[s];
            r>=t&&(n[a]=r,a+=1)
        }return n.length=a,n.length>=3?(this.handAttackSfxPlayedSecondsByPath.set(e,n),!0):(n.push(i),this.handAttackSfxPlayedSecondsByPath.set(e,n),!1)
    }
    static shouldSkipCrowdedSfx() {
        for(var e=Date.now()/1e3,o=e-.1,i=0,n=0; n<this.sfxPlayedSeconds.length;
        n+=1){
            var t=this.sfxPlayedSeconds[n];
            t>=o&&(this.sfxPlayedSeconds[i]=t,i+=1)
        }return this.sfxPlayedSeconds.length=i,this.sfxPlayedSeconds.length>=5||(this.sfxPlayedSeconds.push(e),!1)
    }
    static randomRange(e,o) {
        return e+Math.random()*(o-e)
    }
    static canPlayTangSengAmitabhaVoice(e) {
        return e-this.lastTangSengAmitabhaVoiceSeconds>=60
    }
    static markHeroVoiceBusy(e) {
        this.heroVoiceBusyUntilSeconds=Math.max(this.heroVoiceBusyUntilSeconds,Date.now()/1e3+e)
    }
    static markHeroComposeVoiceBusy(e) {
        this.heroComposeVoiceBusyUntilSeconds=Math.max(this.heroComposeVoiceBusyUntilSeconds,Date.now()/1e3+e)
    }
    static playHeroComposeVoiceDirect(e,o) {
        var i=this;
        if(this.init(),!u.isSfxEnabled())return!1;
        var n=this.heroComposeVoiceChannel;
        if(!n)return!1;
        var t=Date.now()/1e3;
        if(n.playing||t<this.heroComposeVoiceBusyUntilSeconds)return!1;
        var a=this.nextHeroComposeVoiceRequestVersion();
        return this.markHeroComposeVoiceBusy(o),this.loadSfxClip(e,(function(t){
            if(a===i.heroComposeVoiceRequestVersion&&u.isSfxEnabled())if(t){
                n.clip=t,n.loop=!1,n.volume=u.getSfxVolume(),n.play();
                var s=i.resolveHeroVoiceEffectiveDurationSeconds(e,t,o),r=i.resolveHeroVoiceBusySeconds(s,o);
                i.markHeroComposeVoiceBusy(r),i.duckHeroVoiceFor(r),i.stopHeroVoiceAfterSilentTail(n,t,(function(){
                    return a===i.heroComposeVoiceRequestVersion
                }),s,(function(){
                    i.clearHeroVoiceDuck(),i.schedulePendingHeroVoiceDrain()
                })),i.schedulePendingHeroVoiceDrain()
            }else console.error("[AudioManager] Failed to load hero compose voice.",e)
        })),!0
    }
    static queueHeroComposeVoice(e,o) {
        return this.init(),!!u.isSfxEnabled()&&(this.pendingHeroComposeVoice={
            path:e,busySeconds:o
        },this.schedulePendingHeroVoiceDrain(),!0)
    }
    static clearPendingHeroComposeVoice() {
        this.pendingHeroComposeVoice=null,this.pendingHeroVoiceDrainHandle&&(this.pendingHeroVoiceDrainHandle.cancel(),this.pendingHeroVoiceDrainHandle=null)
    }
    static schedulePendingHeroVoiceDrain() {
        var e,o=this;
        if(this.pendingHeroComposeVoice){
            this.pendingHeroVoiceDrainHandle&&(this.pendingHeroVoiceDrainHandle.cancel(),this.pendingHeroVoiceDrainHandle=null);
            var i=Date.now()/1e3,n=!0===(null==(e=this.heroComposeVoiceChannel)?void 0:e.playing)&&i>=this.heroComposeVoiceBusyUntilSeconds?.25:Math.max(.05,this.heroComposeVoiceBusyUntilSeconds-i+.05);
            this.pendingHeroVoiceDrainHandle=d((function(){
                o.pendingHeroVoiceDrainHandle=null,o.playPendingHeroComposeVoice()
            }),n)
        }
    }
    static playPendingHeroComposeVoice() {
        var e=this.pendingHeroComposeVoice;
        e&&(u.isSfxEnabled()?(this.pendingHeroComposeVoice=null,this.playHeroComposeVoiceDirect(e.path,e.busySeconds)||(this.pendingHeroComposeVoice=e,this.schedulePendingHeroVoiceDrain())):this.clearPendingHeroComposeVoice())
    }
    static duckHeroVoiceFor(e) {
        var o=this;
        e<=0||(this.heroVoiceDuckRestoreHandle&&(this.heroVoiceDuckRestoreHandle.cancel(),this.heroVoiceDuckRestoreHandle=null),this.heroVoiceChannel&&(this.heroVoiceChannel.volume=this.getHeroVoiceOutputVolume(!0)),this.heroVoiceDuckRestoreHandle=d((function(){
            o.heroVoiceDuckRestoreHandle=null,o.restoreHeroVoiceVolume()
        }),e))
    }
    static clearHeroVoiceDuck() {
        this.heroVoiceDuckRestoreHandle&&(this.heroVoiceDuckRestoreHandle.cancel(),this.heroVoiceDuckRestoreHandle=null),this.restoreHeroVoiceVolume()
    }
    static restoreHeroVoiceVolume() {
        this.heroVoiceChannel&&(this.heroVoiceChannel.volume=this.getHeroVoiceOutputVolume(!1))
    }
    static getHeroVoiceOutputVolume(e) {
        return void 0===e&&(e=this.isHeroVoiceDucked()),u.getSfxVolume()*(e?.35:1)
    }
    static isHeroVoiceDucked() {
        var e;
        return null!==this.heroVoiceDuckRestoreHandle||!0===(null==(e=this.heroComposeVoiceChannel)?void 0:e.playing)||Date.now()/1e3<this.heroComposeVoiceBusyUntilSeconds
    }
    static resolveHeroVoiceEffectiveDurationSeconds(e,o,i) {
        var n=j[e];
        if(Number.isFinite(n)&&n>0)return n;
        var t=o.getDuration();
        return!Number.isFinite(t)||t<=0?i:t
    }
    static resolveHeroVoiceBusySeconds(e,o) {
        return Math.max(o,e+Y)
    }
    static stopHeroVoiceAfterSilentTail(e,o,i,n,t) {
        var a=o.getDuration();
        !Number.isFinite(a)||a-n<=Y||d((function(){
            i()&&e.clip===o&&e.playing&&(e.stop(),t&&t())
        }),n+Y)
    }
}

const e = AudioManager;

p=AudioManager,AudioManager.root=null,AudioManager.source=null,AudioManager.sfxChannels=[],AudioManager.putonChannel=null,AudioManager.heroVoiceChannel=null,AudioManager.heroComposeVoiceChannel=null,AudioManager.hyakkiYagyoLoopChannel=null,AudioManager.putonClip=null,AudioManager.hyakkiYagyoLoopRequested=!1,AudioManager.putonClipLoading=!1,AudioManager.putonClipWaiters=[],AudioManager.sfxChannelIndex=0,AudioManager.currentScene=null,AudioManager.currentPath=null,AudioManager.currentBgmBaseVolume=1,AudioManager.requestVersion=0,AudioManager.mainAudioSessionVersion=0,AudioManager.sfxRequestVersion=0,AudioManager.resultRequestVersion=0,AudioManager.heroVoiceRequestVersion=0,AudioManager.heroComposeVoiceRequestVersion=0,AudioManager.sfxClipCache=new Map,AudioManager.sfxClipLoadingCallbacks=new Map,AudioManager.audioEventConfig=null,AudioManager.audioEventConfigLoading=!1,AudioManager.audioEventConfigWaiters=[],AudioManager.defaultClickBoundNodes=new WeakSet,AudioManager.skipDefaultClickNodes=new WeakSet,AudioManager.lastDefaultClickSeconds=-Number.POSITIVE_INFINITY,AudioManager.heroVoiceBusyUntilSeconds=-Number.POSITIVE_INFINITY,AudioManager.heroComposeVoiceBusyUntilSeconds=-Number.POSITIVE_INFINITY,AudioManager.heroIdleVoiceBlockedUntilSeconds=-Number.POSITIVE_INFINITY,AudioManager.pendingHeroComposeVoice=null,AudioManager.pendingHeroVoiceDrainHandle=null,AudioManager.heroVoiceDuckRestoreHandle=null,AudioManager.heroFightVoiceLastPlayedSeconds=new Map,AudioManager.heroSkillCastEffortLastPlayedSeconds=new Map,AudioManager.heroSkillCastLineReadyAtSeconds=new Map,AudioManager.handAttackSfxPlayedSecondsByPath=new Map,AudioManager.sfxPlayedSeconds=[],AudioManager.lastHeroSkillCastVoiceSeconds=-Number.POSITIVE_INFINITY,AudioManager.lastBossSkillCastVoiceSeconds=-Number.POSITIVE_INFINITY,AudioManager.lastTangSengAmitabhaVoiceSeconds=-Number.POSITIVE_INFINITY,AudioManager.browserAudioUnlockBound=!1,AudioManager.lifecycleAudioRecoveryBound=!1,AudioManager.gameVisible=!0,AudioManager.externalAudioInterruptionSerial=0,AudioManager.activeExternalAudioInterruptionIds=new Set,AudioManager.pendingSceneBgmRecovery=null,AudioManager.browserAudioUnlockHandler=function(){p.resumeCurrentBgmAfterUserGesture()},AudioManager.onGameHide=function(){p.gameVisible=!1;var e=p.captureSceneBgmForExternalInterruption();e&&(p.pendingSceneBgmRecovery=e)},AudioManager.onGameShow=function(){p.gameVisible=!0,p.schedulePendingSceneBgmRecovery()},AudioManager.SFX_CHANNEL_COUNT=4

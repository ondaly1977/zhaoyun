// @ts-nocheck
// 逆向生成自 chunks:///_virtual/AvatarService.ts（System.register 反编译，局部变量名已混淆）
import { createClass, extendsHelper, createForOfIteratorHelperLoose, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, SpriteFrame } from 'cc';
import { isAvatarSystemEnabled, isAvatarDropEnabled } from './ReleaseFeatureFlags';
import { GlobalEventBus } from './EventBus';
import { GameAssetBundles } from './GameAssetBundles';
import { PlayerRecordService } from './PlayerRecordService';
import { PlayerSaveService } from './PlayerSaveService';

const t = createClass;
const r = extendsHelper;
const n = createForOfIteratorHelperLoose;
const a = asyncToGenerator;
const i = regeneratorRuntime;
const s = cclegacy;
const d = SpriteFrame;
const u = isAvatarSystemEnabled;
const c = isAvatarDropEnabled;
const o = GlobalEventBus;
const l = GameAssetBundles;
const v = PlayerRecordService;
const f = PlayerSaveService;

var h = "cdyyg_avatar_system_v1";
var m = "textures/headicon";
var k = "001";
var S = "005";
var I = Array.from({length:24},(function(e,t){return String(t+1).padStart(3,"0")}));
var g = Array.from({length:6},(function(e,t){return String(t+1).padStart(3,"0")}));
var A = new Set(["001","002","003","005","017","018","019","020","021","022","023","024"]);
var p = {"002":20,"003":40,"005":60};
var b = new Set([k].concat(Object.keys(p)));
var y = "avatar-system:changed";
var M = {"001":"悟空","002":"八戒","003":"沙僧","004":"李靖","005":"魏征","006":"嫦娥","007":"哪吒","008":"杨戬","009":"阎王","010":"马面","011":"孟婆","012":"牛头","017":"杨戬","018":"杨戬","019":"哪吒","020":"哪吒","021":"嫦娥","022":"嫦娥","023":"李靖","024":"李靖"};
var x = {"001":{name:"灰面行者",subtitle:"默认头像 · 初入取经路",description:"原是山脚破庙里守夜的小妖，胆子不大，鼻子却灵。它总能先闻到风里藏着的妖气，也总能在最危险的时候躲到石像背后。后来被取经队伍的热闹吸引，偷偷跟了一路，把见过的山川妖影都记在破布册子上。"},"002":{name:"石耳童",subtitle:"初阶小妖 · 山石成灵",description:"石耳童从古道旁的卧石里醒来，生来爱听人间故事。它不擅争斗，却能分辨脚步轻重，知道哪条路有商队，哪片林子藏着埋伏。收集它的碎片，就像拾起一颗颗被风磨圆的山石记忆。"},"003":{name:"厚角山魁",subtitle:"初阶小妖 · 守坡蛮力",description:"厚角山魁守着一段陡坡，最爱用牛角般的头盔吓退路人。它其实只是怕自己的洞府被人发现，才把脸摆得凶狠。传说它每次战败都会把角磨得更亮，等着下一次重新站到山路中央。"},"004":{name:"白面狸判",subtitle:"林野游怪 · 夜判迷踪",description:"白面狸判常在月夜披着旧官袍出没，手里没有判笔，却喜欢给过路妖怪排座次。它说世间万物都有章法，连迷路也该迷得体面。得到它的头像，像得到一张写满岔路的夜行判帖。"},"005":{name:"三眼黑童",subtitle:"林野游怪 · 暗处窥路",description:"三眼黑童藏在灌木最深处，三只眼睛轮流眨动，能同时盯住三条山径。它不爱说话，只会在树影里发出低笑。越靠近妖气浓重的地方，越容易看见它的影子贴在石壁上。"},"006":{name:"黑熊龇牙",subtitle:"林野游怪 · 林中悍卒",description:"黑熊龇牙原本是巡山小卒，因为总把敌人吓跑，被洞主赏了一副铁牙面具。它最得意的是自己笑起来足够可怕，哪怕其实常常被树枝绊倒。头像碎片里还留着它巡山时踩碎枯叶的响声。"},"007":{name:"白骨书吏",subtitle:"洞府妖卒 · 旧卷成魂",description:"白骨书吏守着一柜发霉妖籍，日夜替洞府记录来客名册。它的骨指很细，翻页却极快，据说能从一行墨迹里看出人的胆气。解锁它，像从尘封账册里翻出一段被忘掉的妖怪履历。"},"008":{name:"夜蛛灯奴",subtitle:"洞府妖卒 · 悬丝探影",description:"夜蛛灯奴吊在洞顶，以蛛丝牵着一盏幽灯。它不直接拦路，只把影子拉长，让人误以为前方站满妖兵。它的碎片常带一点冷光，像被蛛网网住的月色。"},"009":{name:"吞山毛魈",subtitle:"洞府妖卒 · 怪吼震谷",description:"吞山毛魈长着一张能吞下风声的大口，每次吼叫都能让谷底回声乱作一团。它不是真的能吞山，只是很会吹牛。越往后的关卡越常听见它的吼声混在鼓点里，提醒旅人山路不好走。"},"010":{name:"裂牙恶尉",subtitle:"洞府妖卒 · 崖口守卫",description:"裂牙恶尉守在悬崖窄口，脸上裂纹像被雷劈过的山岩。它信奉一条规矩：来者若不怕它，就算有资格继续前行。许多碎片都散在崖边风里，带着铁锈和野草的味道。"},"011":{name:"灰皮洞卒",subtitle:"巡山妖兵 · 洞门前哨",description:"灰皮洞卒是洞门前最勤快的守卫，盔甲破旧，却把每一颗铆钉擦得发亮。它总说小妖也要有小妖的威风，于是把腰杆挺得笔直。它的头像代表那些不起眼却难缠的山门关卡。"},"012":{name:"赤鬃煞童",subtitle:"巡山妖兵 · 火鬃急先锋",description:"赤鬃煞童跑得极快，头顶红鬃像一簇不肯熄灭的火。它喜欢第一个冲出来，也常第一个被打回去，但从不觉得丢脸。每一枚碎片都像它掉落的火星，越攒越亮。"},"013":{name:"金角守山",subtitle:"巡山妖兵 · 铜甲小将",description:"金角守山披着沉重甲片，最爱站在高处摆出大将姿态。它还没有真正统领过妖兵，却已经学会了如何喊号令。传闻它的双角会记录战斗次数，角纹越深，说明它离妖将越近。"},"014":{name:"墨盔鬼将",subtitle:"山门妖将 · 阴兵旧部",description:"墨盔鬼将从废弃战场的黑甲里生出灵识，沉默、固执，只认战鼓声。它不问来路，只守阵门，像一截不肯倒下的旧旗杆。得到它的头像，便像带上了一点古战场的肃杀。"},"015":{name:"青面寨主",subtitle:"山门妖将 · 笑里藏刃",description:"青面寨主坐在山寨高门后，笑声洪亮，心思却细。它懂得用酒席拖住敌人，也懂得在杯盏落地时翻脸。许多旅人记不清它说过什么，只记得那张笑得过分热闹的脸。"},"016":{name:"铜铃巡使",subtitle:"山门妖将 · 铃声传令",description:"铜铃巡使腰间挂满小铃，每走一步都像在给群妖传信。它负责巡查洞府边界，能从铃声变化里判断敌人距离。收齐它的碎片，耳边仿佛会响起一串急促的铜铃。"},"017":{name:"长舌灯奴",subtitle:"深山异兽 · 怪灯引路",description:"长舌灯奴举着一盏歪灯，总在雾最厚的地方招手。它说自己是在给人指路，可被它指过的路往往通向更深的洞穴。它的头像有种滑稽又诡异的气质，越看越像在偷笑。"},"018":{name:"玄甲鳖妖",subtitle:"深山异兽 · 古潭重壳",description:"玄甲鳖妖沉在古潭多年，背壳上长满苔痕和符纹。它行动缓慢，却记得每一次水面倒映过的月亮。只有耐心很好的旅人，才能从层层碎片里拼出它完整的旧梦。"},"019":{name:"三印老道",subtitle:"深山异兽 · 符印旁门",description:"三印老道自称半仙，其实是偷学符术的老妖。它额前三枚印记分别代表贪、惧、痴，越是危险时越亮。它喜欢用正经口吻说荒唐话，骗得小妖们以为它真懂天机。"},"020":{name:"焚岩狮魁",subtitle:"妖王余党 · 火岩怒相",description:"焚岩狮魁从火山裂缝里爬出，鬃毛像烧红的岩石。它不轻易开口，一旦低吼，周围石块都会发烫。它曾是妖王座前护卫，碎片稀少，只有穿过更险的战斗才可能得到。"},"021":{name:"福耳雾童",subtitle:"妖王余党 · 云雾迷童",description:"福耳雾童看似憨厚，最擅把路人引进白雾深处。它手里藏着一枚小小云珠，能把山谷变成无边迷宫。它的笑脸越温和，越说明前方有看不见的机关。"},"022":{name:"月影狐仙",subtitle:"传说妖灵 · 月下化形",description:"月影狐仙很少现身，只在月光洒满石阶时留下脚印。它不属于任何洞府，也不听妖王号令，只收集旅人最坚定的一念。它的头像碎片像薄霜，越到后期越难遇见。"},"023":{name:"花冠灵童",subtitle:"传说妖灵 · 山花寄梦",description:"花冠灵童生在山巅一株无名花里，眼神总像刚从梦中醒来。它能听见草木互相传话，也能把一场恶战记成一首轻轻的歌。想解锁它，需要足够漫长的旅途和一点好运。"},"024":{name:"镇岳鬼王",subtitle:"传说妖灵 · 群山终影",description:"镇岳鬼王是群山阴影凝成的最后守望者，传说只有见过无数妖怪的人，才能看清它真正的脸。它不急着出手，只在远处观察取经者的胆魄。它的碎片极少，每一枚都像一段终局传闻。"}};
var F = {"001":{name:"取经僧衣",subtitle:"默认皮肤",description:"唐僧踏上取经路时的常用僧衣。"},"002":{name:"青衫行者",subtitle:"清旅皮肤",description:"轻便青衫，适合长途跋涉时使用。"},"003":{name:"玄衣法师",subtitle:"夜行皮肤",description:"沉稳玄衣，行于妖雾之间更显肃穆。"},"004":{name:"银甲圣僧",subtitle:"护法皮肤",description:"披挂护身轻甲的唐僧皮肤。"},"005":{name:"赤霞袈裟",subtitle:"霞光皮肤",description:"赤霞色袈裟，带有取经路上的风尘气。"},"006":{name:"幽蓝禅衣",subtitle:"禅修皮肤",description:"幽蓝禅衣，适合沉静克制的造型。"}};

function w(e){if("string"!=typeof e)return"";var t=e.trim(),r=new RegExp("^(?:tx_)?(\\d{1,4})$").exec(t);if(!r)return"";var n=Math.max(0,Math.floor(Number(r[1])||0));return n>0?String(n).padStart(3,"0"):""}
function P(e){var t=w(e);return!!t&&A.has(t)}
function B(e){var t=w(e);return g.includes(t)?t:""}
function U(e){var t=[];return e.forEach((function(e){return t.push(e)})),t.sort()}
function E(e){var t=new Set;return e.forEach((function(e){return t.add(e)})),U(t)}
function q(e){return m+"/tx_"+e+"/spriteFrame"}
function T(e){var t,r;return M[e]?M[e]:null!=(t=null==(r=x[e])?void 0:r.name)?t:"头像"+e}
function R(e){var t,r;return M[e]?Number(e)<=12?"武将头像":"武将名字":null!=(t=null==(r=x[e])?void 0:r.subtitle)?t:"妖怪头像"}
function C(e){var t,r,n=M[e];return n?Number(e)<=12?n+"的武将头像，可在头像界面选择使用。":n+"的武将名字头像，可在头像界面选择使用。":null!=(t=null==(r=x[e])?void 0:r.description)?t:"取经路上偶然遇见的妖怪头像，碎片散落在一次次战斗之后。继续挑战关卡，就能慢慢拼回它的完整模样。"}
function N(e,t){if(e<=1)return 0;var r=Math.max(1,t-1),n=r<=1?1:(e-2)/(r-1);return Math.max(20,Math.min(100,Math.round(20+80*n)))}
function _(e,t,r){var n=p[e];return{id:e,name:T(e),subtitle:R(e),description:C(e),iconPath:q(e),requiredFragments:b.has(e)?0:N(t,r),unlockTrialOrder:n,order:t}}
function O(){var e=I.filter((function(e){return P(e)}));return e.map((function(t,r){return _(t,r+1,e.length)}))}
function H(e,t){var r,n,a,i=F[e];return{id:e,name:null!=(r=null==i?void 0:i.name)?r:"皮肤"+t,subtitle:null!=(n=null==i?void 0:i.subtitle)?n:1===t?"默认皮肤":"取经装扮",description:null!=(a=null==i?void 0:i.description)?a:1===t?"默认开启的角色皮肤。":"收集皮肤碎片后可解锁使用。",runSheetPath:"textures/run/run"+String(t).padStart(2,"0")+"/spriteFrame",requiredFragments:1===t?0:20,order:t}}
function D(){return g.map((function(e,t){return H(e,t+1)}))}
function L(e){var t=e,r={};if(null!=t&&t.fragmentsByAvatarId&&"object"==typeof t.fragmentsByAvatarId)for(var n=0,a=Object.entries(t.fragmentsByAvatarId);n<a.length;n++){var i=a[n],s=i[0],d=i[1],u=w(s);u&&(r[u]=Math.max(0,Math.floor(Number(d)||0)))}var c=new Set([k]);Array.isArray(null==t?void 0:t.unlockedAvatarIds)&&t.unlockedAvatarIds.forEach((function(e){var t=w(e);t&&c.add(t)}));var o=w(null==t?void 0:t.selectedAvatarId)||k;c.has(o)||c.add(k);var l=new Set([S]);Array.isArray(null==t?void 0:t.unlockedSkinIds)&&t.unlockedSkinIds.forEach((function(e){var t=B(e);t&&l.add(t)}));var v=B(null==t?void 0:t.selectedSkinId)||S;v="001"===v&&"001"!==S?S:v;return{version:Math.max(0,Math.floor(Number(null==t?void 0:t.version)||0)),selectedAvatarId:c.has(o)?o:k,selectedSkinId:l.has(v)?v:S,fragmentsByAvatarId:r,unlockedAvatarIds:U(c),unlockedSkinIds:U(l)}}
function j(e){return{selectedAvatarId:e.selectedAvatarId,selectedSkinId:e.selectedSkinId,fragmentsByAvatarId:r({},e.fragmentsByAvatarId),unlockedAvatarIds:[].concat(e.unlockedAvatarIds),unlockedSkinIds:[].concat(e.unlockedSkinIds)}}
function G(e,t){if(t<=1)return 0;var r=Number.isFinite(e)?e:Math.random();return Math.max(0,Math.min(t-1,Math.floor(Math.max(0,Math.min(.999999,r))*t)))}

export const AVATAR_SYSTEM_CHANGED_EVENT = "avatar-system:changed";

export class AvatarService {
    [key: string]: any;
    static [key: string]: any;
    static getSelectedAvatarId() {
        if(!u())return k;
        var e=this.readSave();
        return P(e.selectedAvatarId)?e.selectedAvatarId:k
    }
    static getSelectedAvatarIconPath() {
        return q(this.getSelectedAvatarId())
    }
    static getSelectedSkinId() {
        return u()&&this.readSave().selectedSkinId||S
    }
    static getSelectedSkinRunSheetPath() {
        var e,t=this,r=D().find((function(e){
            return e.id===t.getSelectedSkinId()
        }));
        return null!=(e=null==r?void 0:r.runSheetPath)?e:H(S,1).runSheetPath
    }
    static getProgressList() {
        var e=a(i().mark((function e(){
            var t,r,n=this;
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(u()){
                        e.next=2;
                        break
                    }return e.abrupt("return",[]);
                    case 2:return e.next=4,this.loadCatalog();
                    case 4:return t=e.sent,r=this.readSave(),this.reconcileUnlocks(r,t)&&this.writeSave(r),e.abrupt("return",t.map((function(e){
                        return n.createProgress(e,r)
                    })));
                    case 9:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static getSkinProgressList() {
        var e=this;
        if(!u())return[];
        var t=this.readSave();
        return this.reconcileSkinUnlocks(t)&&this.writeSave(t),D().map((function(r){
            return e.createSkinProgress(r,t)
        }))
    }
    static selectAvatar(e) {
        if(!u())return!1;
        var t=w(e);
        if(!t||!P(t))return!1;
        var r=this.readSave();
        return!!this.isAvatarUnlocked(r,t)&&(r.selectedAvatarId===t||(r.selectedAvatarId=t,this.writeSave(r)),!0)
    }
    static selectSkin(e) {
        if(!u())return!1;
        var t=B(e);
        if(!t)return!1;
        var r=this.readSave();
        return!!this.isSkinUnlocked(r,t)&&(r.selectedSkinId===t||(r.selectedSkinId=t,this.writeSave(r)),!0)
    }
    static unlockSkin(e) {
        if(!u())return!1;
        var t=B(e);
        if(!t)return!1;
        var r=this.readSave();
        return r.unlockedSkinIds.includes(t)||(r.unlockedSkinIds.push(t),r.unlockedSkinIds=E(r.unlockedSkinIds)),r.selectedSkinId=t,this.writeSave(r),!0
    }
    static grantSuccessfulBattleFragment(_a0) {
        var e=a(i().mark((function e(t){
            var r,n,a,s,d,o,l,v,f,h,m=this;
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(void 0===t&&(t=Math.random),u()&&c()){
                        e.next=3;
                        break
                    }return e.abrupt("return",null);
                    case 3:return e.next=5,this.loadCatalog();
                    case 5:if(n=e.sent,a=this.readSave(),s=this.reconcileUnlocks(a,n),0!==(d=n.filter((function(e){
                        return m.canDropAvatarFragments(e)&&!m.isAvatarUnlocked(a,e.id)
                    }))).length){
                        e.next=12;
                        break
                    }return s&&this.writeSave(a),e.abrupt("return",null);
                    case 12:return o=d[G(t(),d.length)],l=Math.min(o.requiredFragments,Math.max(0,Math.floor(null!=(r=a.fragmentsByAvatarId[o.id])?r:0))),v=Math.min(o.requiredFragments,l+1),a.fragmentsByAvatarId[o.id]=v,f=Math.max(0,v-l),h=!1,v>=o.requiredFragments&&!this.isAvatarUnlocked(a,o.id)&&(a.unlockedAvatarIds.push(o.id),a.unlockedAvatarIds=E(a.unlockedAvatarIds),h=!0),this.writeSave(a),e.abrupt("return",{
                        avatarId:o.id,avatarName:o.name,iconPath:o.iconPath,fragmentsAdded:f,currentFragments:v,requiredFragments:o.requiredFragments,unlocked:h
                    });
                    case 21:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static getCloudSave() {
        return u()?j(this.readSave()):j({
            version:1,selectedAvatarId:k,selectedSkinId:S,fragmentsByAvatarId:{

            },unlockedAvatarIds:[k],unlockedSkinIds:[S]
        })
    }
    static mergeCloudSave(e,t) {
        if(void 0===t&&(t=!0),!u()||!e)return this.getCloudSave();
        for(var r=L({
            version:1,selectedAvatarId:e.selectedAvatarId,selectedSkinId:e.selectedSkinId,fragmentsByAvatarId:e.fragmentsByAvatarId,unlockedAvatarIds:e.unlockedAvatarIds,unlockedSkinIds:e.unlockedSkinIds
        }),n=this.readSave(),a=!1,i=0,s=Object.entries(r.fragmentsByAvatarId); i<s.length;
        i++){
            var d,c=s[i],o=c[0],l=c[1];
            l>Math.max(0,Math.floor(null!=(d=n.fragmentsByAvatarId[o])?d:0))&&(n.fragmentsByAvatarId[o]=l,a=!0)
        }var v=new Set(n.unlockedAvatarIds);
        r.unlockedAvatarIds.forEach((function(e){
            w(e)&&!v.has(e)&&(v.add(e),a=!0)
        })),n.unlockedAvatarIds=U(v);
        var f=new Set(n.unlockedSkinIds);
        return r.unlockedSkinIds.forEach((function(e){
            B(e)&&!f.has(e)&&(f.add(e),a=!0)
        })),n.unlockedSkinIds=U(f),P(r.selectedAvatarId)&&this.isAvatarUnlocked(n,r.selectedAvatarId)&&n.selectedAvatarId!==r.selectedAvatarId&&(n.selectedAvatarId=r.selectedAvatarId,a=!0),this.isSkinUnlocked(n,r.selectedSkinId)&&n.selectedSkinId!==r.selectedSkinId&&(n.selectedSkinId=r.selectedSkinId,a=!0),a&&(n.version=Math.max(1,n.version,r.version),this.writeSave(n,t)),this.getCloudSave()
    }
    static loadCatalog() {
        var e=this;
        return this.catalog?Promise.resolve(this.catalog):(this.catalogPromise||(this.catalogPromise=new Promise((function(t){
            l.loadDir(m,d,(function(r,n){
                if(r||!Array.isArray(n)||0===n.length)return r&&console.warn("[AvatarService] Failed to load avatar icon catalog.",r),e.catalog=O(),void t(e.catalog);
                var a=E(n.map((function(e){
                    return w(e.name)
                })).filter((function(e){
                    return P(e)
                }))).sort((function(e,t){
                    return Number(e)-Number(t)
                }));
                e.catalog=a.length>0?a.map((function(e,t){
                    return _(e,t+1,a.length)
                })):O(),t(e.catalog)
            }))
        }))),this.catalogPromise)
    }
    static createProgress(e,t) {
        var n,a=this.isAvatarUnlocked(t,e.id),i=Math.max(0,Math.floor(null!=(n=t.fragmentsByAvatarId[e.id])?n:0)),s=a?Math.max(i,e.requiredFragments):Math.min(i,e.requiredFragments);
        return r({

        },e,{
            currentFragments:s,unlocked:a,selected:t.selectedAvatarId===e.id
        })
    }
    static createSkinProgress(e,t) {
        var n=this.isSkinUnlocked(t,e.id);
        return r({

        },e,{
            currentFragments:n?e.requiredFragments:0,unlocked:n,selected:t.selectedSkinId===e.id
        })
    }
    static isAvatarUnlocked(e,t) {
        if(t===k)return!0;
        var r=p[t];
        return void 0!==r?this.getReachedTrialOrder()>=r:e.unlockedAvatarIds.includes(t)
    }
    static isSkinUnlocked(e,t) {
        return t===S||e.unlockedSkinIds.includes(t)
    }
    static reconcileSkinUnlocks(e) {
        var t=!1;
        return e.unlockedSkinIds.includes(S)||(e.unlockedSkinIds.push(S),t=!0),this.isSkinUnlocked(e,e.selectedSkinId)||(e.selectedSkinId=S,t=!0),t&&(e.unlockedSkinIds=E(e.unlockedSkinIds)),t
    }
    static reconcileUnlocks(e,t) {
        var r=!1,a=new Set(t.map((function(e){
            return e.id
        })));
        e.unlockedAvatarIds.includes(k)||(e.unlockedAvatarIds.push(k),r=!0);
        for(var i,s=n(t); !(i=s()).done;
        ){
            var d,u=i.value;
            if(this.isTrialUnlockedAvatar(u.id))this.isAvatarUnlocked(e,u.id)&&!e.unlockedAvatarIds.includes(u.id)&&(e.unlockedAvatarIds.push(u.id),r=!0);
            else if(!(u.requiredFragments<=0))Math.max(0,Math.floor(null!=(d=e.fragmentsByAvatarId[u.id])?d:0))>=u.requiredFragments&&!e.unlockedAvatarIds.includes(u.id)&&(e.unlockedAvatarIds.push(u.id),r=!0)
        }return a.has(e.selectedAvatarId)&&this.isAvatarUnlocked(e,e.selectedAvatarId)||(e.selectedAvatarId=k,r=!0),r&&(e.unlockedAvatarIds=E(e.unlockedAvatarIds)),r
    }
    static canDropAvatarFragments(e) {
        return e.requiredFragments>0&&!this.isTrialUnlockedAvatar(e.id)
    }
    static isTrialUnlockedAvatar(e) {
        return e===k||void 0!==p[e]
    }
    static getReachedTrialOrder() {
        return Math.max(1,Math.floor(v.getHighestTrialOrder()||1),Math.floor(v.getHighestClearedTrialOrder()||0))
    }
    static readSave() {
        var e=L(f.readPermanent(h,null));
        return e.version<1&&(e.version=1,this.writeSave(e)),e
    }
    static writeSave(e,t) {
        void 0===t&&(t=!0);
        var r=L(e);
        f.writePermanent(h,r),t&&o.emit(y,j(r))
    }
    static get defaultAvatarId() {
        return k
    }
}

const e = AvatarService;

AvatarService.catalog=null,AvatarService.catalogPromise=null

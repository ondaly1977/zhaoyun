// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleItemTipsData.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { HAMMER_STUN_SECONDS, HAMMER_STUN_CHANCE, HAMMER_LEVEL6_STUN_CHANCE_BONUS, HAMMER_SPAWN_ZONE_DAMAGE_MULTIPLIER } from './BattleConstants';
import { BattleHandRules } from './BattleHandRules';
import { HERO_COMPOSE_HUAGUOSHAN_MAX_LEVEL, HERO_COMPOSE_MAINLINE_MAX_LEVEL, getHeroComposeExpRequirement, HERO_COMPOSE_HERO_CHAR_FEED_EXP } from './BattleHeroComposeExpTracker';
import { resolveHeroCombatStatsFromConfig, calculateHeroSkillDamage } from './HeroCombatStatsResolver';
import { getHeroWeaponAttackBonus, getHeroWeaponAttackSpeedMultiplier, getHeroWeaponRangeBonus, getHeroWeaponPierceBonus, getHeroWeaponSplashRadiusBonus, getHeroWeaponCritChanceBonus, getHeroWeaponCritMultiplierBonus, getHeroWeaponSkillDamageMultiplier, getHeroWeaponDotDamageMultiplier, getHeroWeaponCooldownMultiplier, getHeroWeaponControlDurationBonus } from './HeroWeaponStats';
import { getDefaultBattleWeaponIdForHero, getBattleWeaponDefinition } from './BattleWeaponCatalog';
import { getFactionSynergyTipSummary } from './BattleFactionSynergySystem';
import { getWeaponSkillEntriesByHero } from './HeroWeaponSkillRegistry';
import { filterEnabledBattleItemIds } from './ReleaseFeatureFlags';

const t = extendsHelper;
const a = createForOfIteratorHelperLoose;
const n = cclegacy;
const l = HAMMER_STUN_SECONDS;
const i = HAMMER_STUN_CHANCE;
const r = HAMMER_LEVEL6_STUN_CHANCE_BONUS;
const o = HAMMER_SPAWN_ZONE_DAMAGE_MULTIPLIER;
const u = BattleHandRules;
const s = HERO_COMPOSE_HUAGUOSHAN_MAX_LEVEL;
const c = HERO_COMPOSE_MAINLINE_MAX_LEVEL;
const p = getHeroComposeExpRequirement;
const h = HERO_COMPOSE_HERO_CHAR_FEED_EXP;
const m = resolveHeroCombatStatsFromConfig;
const g = calculateHeroSkillDamage;
const d = getHeroWeaponAttackBonus;
const f = getHeroWeaponAttackSpeedMultiplier;
const v = getHeroWeaponRangeBonus;
const _ = getHeroWeaponPierceBonus;
const b = getHeroWeaponSplashRadiusBonus;
const y = getHeroWeaponCritChanceBonus;
const M = getHeroWeaponCritMultiplierBonus;
const S = getHeroWeaponSkillDamageMultiplier;
const k = getHeroWeaponDotDamageMultiplier;
const w = getHeroWeaponCooldownMultiplier;
const x = getHeroWeaponControlDurationBonus;
const W = getDefaultBattleWeaponIdForHero;
const P = getBattleWeaponDefinition;
const D = getFactionSynergyTipSummary;
const H = getWeaponSkillEntriesByHero;
const C = filterEnabledBattleItemIds;

var I = {blue:"地界蓝",purple:"幽冥紫",orange:"天界橙",red:"红色"};
var T = {di:"地界",tian:"天界",youming:"幽冥界"};
var E = {di:"blue",tian:"orange",youming:"purple"};
var B = {di:["hero_wukong","hero_di_bajie","hero_di_shaseng","hero_di_weizheng"],tian:["hero_di_lijing","hero_tian_change","hero_tian_nezha","hero_tian_yangjian"],youming:["hero_youming_yanwang","hero_youming_mengpo","hero_youming_mamian","hero_youming_niutou"]};
var F = {hero_wukong:"金箍棒齐射，定时打击多名妖怪。",hero_di_bajie:"范围重砸并击退妖怪，控场很强。",hero_di_shaseng:"流沙穿线伤害，并沿路击退妖怪。",hero_di_weizheng:"天降箭雨伤害，并短暂眩晕妖怪。",hero_di_lijing:"箭雨锁定多名妖怪，造成连续打击。",hero_tian_change:"月影坠落轰击，优先打击密集妖怪。",hero_tian_nezha:"风火轮沿路灼烧，多段穿行伤害。",hero_tian_yangjian:"神枪天降重击，爆发伤害最高。",hero_youming_yanwang:"符咒追击多名妖怪，造成持续压制。",hero_youming_mengpo:"孟婆汤飞射，削弱并伤害多名妖怪。",hero_youming_mamian:"鬼火连射多名妖怪，持续压低血量。",hero_youming_niutou:"地狱火轰击多名妖怪，伤害更稳定。",hero_niuma:"在线加班，连续发射键盘弹压制妖怪。",hero_wangpo:"王婆卖瓜，在路线埋下西瓜延迟爆破。"};
var j = {blade:"木棍",spear:"长枪",bow:"角弓",hammer:"铁锤",shove:"工具"};
var R = {hero_wukong:"weapon_long_gray_00",hero_di_bajie:"weapon_heavy_gray_01",hero_di_shaseng:"weapon_long_gray_00",hero_di_lijing:"weapon_ranged_gray_01",hero_di_weizheng:"weapon_ranged_gray_01",hero_tian_change:"weapon_magic_gray_01",hero_tian_nezha:"weapon_long_gray_00",hero_tian_yangjian:"weapon_long_gray_00",hero_youming_yanwang:"weapon_magic_gray_01",hero_youming_mengpo:"weapon_magic_gray_01",hero_youming_mamian:"weapon_magic_gray_01",hero_youming_niutou:"weapon_heavy_gray_01",hero_niuma:"nm_01",hero_wangpo:"wp_01",hero_hgs_tangseng:"tangseng_muyu_01"};
var z = {projectileBurst:{action:"向周围扫射",rangeMode:"skill",targetMode:"directions"},bajieOrbitSlam:{action:"向周围旋转扫击",rangeMode:"skill",targetMode:"directions"},shasengQuicksandFlow:{action:"沿怪物路线卷起流沙",rangeMode:"none",targetMode:"path",fullScreen:!0},shasengWavePath:{action:"沿怪物路线卷起流沙",rangeMode:"none",targetMode:"path",fullScreen:!0},weizhengArrowRain:{action:"从天而降的剑雨",rangeMode:"none",targetMode:"maxTargets",fullScreen:!0},yangjianSpearRain:{action:"从天而降的枪雨",rangeMode:"none",targetMode:"maxTargets",fullScreen:!0},changeMoonfall:{action:"月影从天坠落",rangeMode:"none",targetMode:"maxTargets",fullScreen:!0},nezhaFireWheelPath:{action:"风火轮沿路线穿行",rangeMode:"none",targetMode:"maxTargets",fullScreen:!0},lijingArrowRain:{action:"从天而降的箭雨",rangeMode:"none",targetMode:"maxTargets",fullScreen:!0},yanwangTalismanCurse:{action:"符咒追击",rangeMode:"none",targetMode:"maxTargets",fullScreen:!0},mengpoSoupCurse:{action:"孟婆汤飞射",rangeMode:"none",targetMode:"maxTargets",fullScreen:!0},mamianGhostFireCurse:{action:"鬼火扫射",rangeMode:"none",targetMode:"maxTargets",fullScreen:!0},niutouHellfireCurse:{action:"地狱火轰击",rangeMode:"none",targetMode:"maxTargets",fullScreen:!0},niumaKeyboardOvertime:{action:"键盘360度扫射",rangeMode:"none",targetMode:"maxTargets"},wangpoWatermelonBombs:{action:"路线埋瓜爆破",rangeMode:"none",targetMode:"maxTargets"}};
var U = {weapon_long_gray_00:{name:"默认长兵",effect:"技能伤害：随英雄攻击力提升。"},weapon_heavy_gray_01:{name:"默认重兵",effect:"技能伤害：随英雄攻击力提升。"},weapon_ranged_gray_01:{name:"默认远射",effect:"技能伤害：随英雄攻击力提升。"},weapon_magic_gray_01:{name:"默认法器",effect:"技能伤害：随英雄攻击力提升。"},tangseng_muyu_01:{name:"木鱼",effect:"技能伤害：随唐僧攻击力提升。"},wk_1:{name:"如意金箍棒",effect:"技能伤害：随英雄攻击力提升。"},bj_1:{name:"九齿钉耙",effect:"技能伤害：随英雄攻击力提升。"},ss_1:{name:"降妖宝杖",effect:"技能伤害：随英雄攻击力提升。"},wz_1:{name:"破邪神弓",effect:"技能伤害：随英雄攻击力提升。"},lj_1:{name:"玲珑神弓",effect:"技能伤害：随英雄攻击力提升。"},ce_1:{name:"月华法器",effect:"技能伤害：随英雄攻击力提升。"},nz_1:{name:"火尖枪",effect:"技能伤害：随英雄攻击力提升。"},yj_1:{name:"三尖两刃刀",effect:"技能伤害：随英雄攻击力提升。"},yw_1:{name:"阎罗判令",effect:"技能伤害：随英雄攻击力提升。"},mp_1:{name:"忘川汤盏",effect:"技能伤害：随英雄攻击力提升。"},mm_1:{name:"幽冥魂链",effect:"技能伤害：随英雄攻击力提升。"},nt_1:{name:"镇魂重斧",effect:"技能伤害：随英雄攻击力提升。"},weapon_long_blue_01:{name:"乌木棍",effect:"技能伤害：随英雄攻击力提升。"},weapon_long_purple_01:{name:"玄铁降妖棍",effect:"技能伤害：随英雄攻击力提升。"},weapon_long_orange_01:{name:"盘龙镇海棍",effect:"技能伤害：随英雄攻击力提升。"},weapon_heavy_blue_01:{name:"青铜钝锤",effect:"技能伤害：随英雄攻击力提升。"},weapon_heavy_purple_01:{name:"玄铁伏魔锤",effect:"技能伤害：随英雄攻击力提升。"},weapon_heavy_orange_01:{name:"混元震山锤",effect:"技能伤害：随英雄攻击力提升。"},weapon_ranged_blue_01:{name:"竹胎弓",effect:"技能伤害：随英雄攻击力提升。"},weapon_ranged_purple_01:{name:"破邪硬弓",effect:"技能伤害：随英雄攻击力提升。"},weapon_ranged_orange_01:{name:"穿云伏妖弓",effect:"技能伤害：随英雄攻击力提升。"},weapon_magic_blue_01:{name:"桃木符令",effect:"技能伤害：随英雄攻击力提升。"},weapon_magic_purple_01:{name:"朱砂镇妖令",effect:"技能伤害：随英雄攻击力提升。"},weapon_magic_orange_01:{name:"太乙镇魔印",effect:"技能伤害：随英雄攻击力提升。"},weapon_swk_jgb:{name:"如意金箍棒",effect:"技能伤害：随英雄攻击力提升。"},weapon_high_spear01:{name:"玄铁降妖棍",effect:"技能伤害：随英雄攻击力提升。"},weapon_normal_spear01:{name:"乌木棍",effect:"技能伤害：随英雄攻击力提升。"}};
var q = {active_hyb:{title:"八卦炉",subtitle:"回收手牌，按等级获得蟠桃。",iconPath:"textures/ui/skill/active_hyb/spriteFrame",quality:"red",stats:[{label:"类型",value:"拖拽道具",tone:"white"},{label:"目标",value:"手牌 / 战场牌",tone:"blue"},{label:"回收收益",value:"按手牌等级",tone:"orange"},{label:"可回收",value:"基础牌 / 文字牌",tone:"orange"}],description:"可将手牌拖入八卦炉，或从道具栏拖八卦炉到手牌和战场己方单位上。按被回收牌等级获得蟠桃。"},active_yzyjp:{title:"玉净瓶",subtitle:"刷新当前手牌，冷却 56 秒。",iconPath:"textures/ui/skill/active_yzyjp/spriteFrame",quality:"purple",stats:[{label:"类型",value:"主动道具",tone:"white"},{label:"目标",value:"全部手牌",tone:"blue"},{label:"冷却时间",value:"56 秒",tone:"orange"},{label:"刷新规则",value:"所有手牌槽",tone:"green"}],description:"刷新当前手牌槽里的所有已有手牌，包括基础牌、文字牌和工具牌。"},active_tcl:{title:"太初令",subtitle:"拖到目标上，使其升 1 级，冷却 90 秒。",iconPath:"textures/ui/skill/active_tcl/spriteFrame",quality:"orange",stats:[{label:"类型",value:"主动道具",tone:"white"},{label:"目标",value:"基础牌 / 组合英雄",tone:"blue"},{label:"冷却时间",value:"90 秒",tone:"orange"},{label:"效果",value:"等级 +1",tone:"green"}],description:"可拖到手牌区的基础手牌、战斗区基础单位，或已组合好的英雄上。战斗区单字不会升级。"},active_pgb:{title:"判官笔",subtitle:"拖到文字牌上，改成另一个随机文字，冷却 90 秒。",iconPath:"textures/ui/skill/active_pgb/spriteFrame",quality:"purple",stats:[{label:"类型",value:"主动道具",tone:"white"},{label:"目标",value:"单字文字牌",tone:"blue"},{label:"冷却时间",value:"90 秒",tone:"orange"},{label:"随机规则",value:"排除当前文字",tone:"purple"}],description:"可拖到手牌区文字牌，或战斗区尚未组成英雄的单字文字牌上，随机改成另一个英雄文字。"},Passive_zhf:{title:"招魂幡",subtitle:"唐僧附近压力过大时，直接斩杀一路怪物。",iconPath:"textures/ui/skill/Passive_zhf/spriteFrame",quality:"red",stats:[{label:"类型",value:"被动道具",tone:"white"},{label:"触发距离",value:"唐僧 2 格内",tone:"blue"},{label:"触发条件",value:"同路线 4 个敌人",tone:"orange"},{label:"效果",value:"整线斩杀",tone:"red"}],description:"当同一路线至少 4 个怪物逼近唐僧 2 格内时整局触发一次，直接斩杀该路线所有怪物。"},Passive_wqxg:{title:"千里眼",subtitle:"攻击范围增加 0.5 格，整局生效。",iconPath:"textures/ui/skill/Passive_wqxg/spriteFrame",quality:"orange",stats:[{label:"类型",value:"被动增益",tone:"white"},{label:"攻击范围",value:"+0.5 格",tone:"blue"},{label:"持续时间",value:"整局战斗",tone:"blue"},{label:"冷却时间",value:"无",tone:"muted"}],description:"战斗开始后自动生效，新上阵单位也会受益。"},Passive_jhxz:{title:"聚宝盆",subtitle:"每 10 秒自动获得 1 个蟠桃。",iconPath:"textures/ui/skill/Passive_jhxz/spriteFrame",quality:"red",stats:[{label:"类型",value:"被动道具",tone:"white"},{label:"产出规则",value:"每 10 秒蟠桃 +1",tone:"orange"},{label:"作用范围",value:"整局战斗",tone:"blue"}],description:"战斗开始后循环生效，不需要点击触发。"},Passive_gdmy:{title:"功德木鱼",subtitle:"每击杀 5 只妖怪额外获得 1 个蟠桃。",iconPath:"textures/ui/skill/Passive_gdmy/spriteFrame",quality:"red",stats:[{label:"类型",value:"被动道具",tone:"white"},{label:"触发条件",value:"击杀妖怪",tone:"blue"},{label:"额外蟠桃",value:"每 5 只妖怪 +1",tone:"orange"}],description:"击杀妖怪会累计次数，达到 5 只时立即获得 1 个蟠桃。"},Passive_jdy:{title:"疾风令",subtitle:"攻速提高 35%，整局生效。",iconPath:"textures/ui/skill/Passive_jdy/spriteFrame",quality:"orange",stats:[{label:"类型",value:"被动增益",tone:"white"},{label:"攻速提升",value:"+35%",tone:"purple"},{label:"持续时间",value:"整局战斗",tone:"blue"},{label:"冷却时间",value:"无",tone:"muted"}],description:"战斗开始后自动生效，新上阵单位也会受益。"},Passive_lhbz:{title:"神力令",subtitle:"攻击力提高 25%，整局生效。",iconPath:"textures/ui/skill/Passive_lhbz/spriteFrame",quality:"orange",stats:[{label:"类型",value:"被动增益",tone:"white"},{label:"攻击力",value:"+25%",tone:"purple"},{label:"持续时间",value:"整局战斗",tone:"blue"},{label:"冷却时间",value:"无",tone:"muted"}],description:"战斗开始后自动生效，新上阵单位也会受益。"},Passive_qjxn:{title:"蟠桃盛宴",subtitle:"战斗开始时额外获得 5 个蟠桃。",iconPath:"textures/ui/skill/Passive_qjxn/spriteFrame",quality:"red",stats:[{label:"类型",value:"被动道具",tone:"white"},{label:"开局蟠桃",value:"蟠桃 +5",tone:"orange"},{label:"触发条件",value:"战斗开始",tone:"blue"}],description:"只在战斗开始时生效一次，后续不会继续增加。"},Passive_kxs:{title:"定身符",subtitle:"每 20 秒捆住 1 名敌人。",iconPath:"textures/ui/skill/Passive_kxs/spriteFrame",quality:"purple",stats:[{label:"类型",value:"被动控制",tone:"white"},{label:"触发间隔",value:"20 秒",tone:"orange"},{label:"目标数量",value:"1 名敌人",tone:"blue"},{label:"控制文字",value:"定身",tone:"orange"}],description:"每 20 秒自动选择一名敌人定身，敌人头顶显示“定身”。"},Passive_zjhl:{title:"紫金葫芦",subtitle:"每 20 秒吸走 1 名普通敌人。",iconPath:"textures/ui/skill/Passive_zjhl/spriteFrame",quality:"purple",stats:[{label:"类型",value:"被动解场",tone:"white"},{label:"触发间隔",value:"20 秒",tone:"orange"},{label:"目标数量",value:"1 名敌人",tone:"blue"},{label:"表现",value:"缩小飞向图标",tone:"purple"}],description:"每 20 秒自动吸走一名普通敌人，敌人从地图上缩小并飞向紫金葫芦图标。Boss 不会被吸走。"},Passive_dfz:{title:"芭蕉扇",subtitle:"每 20 秒有几率定住场内 3 名敌人。",iconPath:"textures/ui/skill/Passive_dfz/spriteFrame",quality:"purple",stats:[{label:"类型",value:"被动控制",tone:"white"},{label:"触发间隔",value:"20 秒",tone:"orange"},{label:"目标数量",value:"最多 3 名敌人",tone:"blue"},{label:"控制文字",value:"定身",tone:"purple"}],description:"每 20 秒自动尝试定住场内敌人，最多影响 3 名，敌人头顶显示“定身”。"},Passive_jljs:{title:"锦襕袈裟",subtitle:"上场后给唐僧增加 3 点生命。",iconPath:"textures/ui/skill/Passive_jljs/spriteFrame",quality:"purple",stats:[{label:"类型",value:"被动守护",tone:"white"},{label:"唐僧生命",value:"+3",tone:"orange"},{label:"表现",value:"头顶 +3 颗心",tone:"purple"},{label:"触发条件",value:"战斗开始",tone:"blue"}],description:"战斗开始后立即提升唐僧最大生命和当前生命，唐僧头顶会多显示 3 颗心。"},Passive_sgc:{title:"神工铲",subtitle:"每 90 秒处理 1 块草地。",iconPath:"textures/ui/skill/shove_normal/spriteFrame",quality:"purple",stats:[{label:"类型",value:"被动道具",tone:"white"},{label:"触发间隔",value:"90 秒",tone:"orange"},{label:"手牌有空位",value:"获得 1 把铲子",tone:"blue"},{label:"手牌已满",value:"自动铲除草地",tone:"orange"}],description:"战场还有可铲除草地时才会触发。有空手牌格会放入 1 把普通铲子；手牌满时随机铲除 1 块草地。"}};
var N = ["active_hyb","active_yzyjp","active_tcl","active_pgb","Passive_zhf","Passive_dfz","Passive_gdmy","Passive_jdy","Passive_jhxz","Passive_jljs","Passive_kxs","Passive_lhbz","Passive_qjxn","Passive_sgc","Passive_wqxg","Passive_zjhl"];

function A(e){return e.startsWith("active_")?"主动道具":"被动道具"}

export class BattleItemTipsDataBuilder {
    [key: string]: any;
    static [key: string]: any;
    static getBattleItemIds() {
        return C(N)
    }
    static getBattleItemIconPath(e) {
        var t,a;
        return null!=(t=null==(a=q[e])?void 0:a.iconPath)?t:null
    }
    static fromBattleItemId(e) {
        var a=q[e];
        return a?t({

        },a,{
            stats:a.stats.map((function(e){
                return t({

                },e)
            }))
        }):{
            title:e,subtitle:"道具配置待补充。",iconPath:"textures/ui/skill/"+e+"/spriteFrame",quality:"blue",stats:[{
                label:"类型",value:A(e),tone:"muted"
            }],description:"未找到道具 Tips 配置："+e
        }
    }
    static fromRealm(e,t,a) {
        var n,l;
        void 0===a&&(a={

        });
        var i=new Map(e.getHeroRecipes().map((function(e){
            return[e.heroUnitId,e]
        }))),r=B[t],o=r.map((function(e){
            var t;
            return null==(t=i.get(e))?void 0:t.heroName
        })).filter((function(e){
            return Boolean(e)
        })),u=o.length>0?o.join(" / "):"待配置",s=this.formatProbability(a.probability);
        return{
            title:(null!=(n=T[t])?n:"未知")+"签筒"+(s?" 单张"+s:""),subtitle:u,iconPath:"",quality:null!=(l=E[t])?l:"orange",stats:[],description:[this.getRealmHeroSkillDescription(r,i),D(t)].filter(Boolean).join("\n\n"),descriptionTone:"white"
        }
    }
    static fromHandUnit(e,a,n,l,i) {
        void 0===n&&(n={

        }),void 0===i&&(i={

        });
        var r=this.normalizeStatModifiers(n);
        if(u.isShoveUnit(a))return{
            title:"普通铲子",subtitle:"开垦荒地，腾出摆放空间",iconPath:a.spritePath,quality:"purple",stats:[],description:"拖到荒地上使用。",layoutVariant:"handCompact"
        };
        var o=null!=l?l:e.getUnit(a.id);
        if(u.isHeroCharUnit(a)){
            var s=this.fromHeroChar(e,a,o,!0===i.heroCharFeedExpEnabled);
            return t({

            },s,{
                layoutVariant:"handCompact"
            })
        }var c=this.fromWeapon(a,o,r);
        return t({

        },c,{
            layoutVariant:"handCompact"
        })
    }
    static fromRuntimeUnit(e,a,n,l,i) {
        var r=this;
        void 0===n&&(n={

        }),void 0===i&&(i={

        });
        var o=this.normalizeStatModifiers(n),s=null!=l?l:e.getUnit(a.configId),c=u.createFromRuntime(a),p=u.isHeroCharUnit(c)?this.fromHeroChar(e,c,s,!0===i.heroCharFeedExpEnabled):this.fromWeapon(c,s,o);
        return t({

        },p,{
            layoutVariant:"handCompact",stats:p.stats.map((function(e){
                return"攻击力"===e.label?t({

                },e,{
                    value:r.formatIntegerWithMultiplier(a.attack,o.attackMultiplier)
                }):"攻击速度"===e.label?t({

                },e,{
                    value:r.formatPercentValueWithMultiplier(100*a.attackSpeed,o.attackSpeedMultiplier)
                }):"攻击范围"===e.label?t({

                },e,{
                    value:r.formatDecimal(a.range+o.rangeBonus,1)+" 格"
                }):e
            }))
        })
    }
    static fromHeroComposeGroup(e,t,a,n,l,i) {
        var r,o,u,h,g,d,f,v,_,b;
        void 0===a&&(a=null),void 0===n&&(n=null),void 0===l&&(l={

        }),void 0===i&&(i={

        });
        var y=this.normalizeStatModifiers(l),M=e.getUnit(t.heroUnitId),S=this.normalizeQuality(t.quality),k=Math.max(1,Math.min(s,Math.floor(null!=(r=i.heroComposeMaxLevel)?r:c))),w=Math.min(k,Math.max(1,null!=(o=null==(u=n)?void 0:u.level)?o:M.level)),x=m(t.heroUnitId,M,w),P=!0===i.heroComposeMaxLevelStateEnabled&&w>=k,D=P?0:null!=(h=null==(g=n)?void 0:g.nextLevelExp)?h:p(w,k),H=P?"已满级":(null!=(d=null==(f=n)?void 0:f.currentExp)?d:0)+" / "+Math.max(0,D),C=null!=(v=a)?v:W(t.heroUnitId),T=this.applyHeroWeaponSecondaryStats(x,C),E=this.buildHeroExtraStats(T),B=this.buildHeroDetails(e,t,T,C,y);
        return{
            title:t.heroName+" Lv."+w,subtitle:"英雄组合 · "+I[S],iconPath:this.getHeroWeaponIconPath(t.heroUnitId,null),quality:S,stats:[{
                label:"攻击力",value:this.formatIntegerWithMultiplier(T.attack,y.attackMultiplier),tone:"green"
            },{
                label:"攻击速度",value:this.formatPercentValueWithMultiplier(100*T.attackSpeed,y.attackSpeedMultiplier),tone:"orange"
            },{
                label:"暴击率",value:this.formatPercent(100*T.critChance)+"%",tone:T.critChance>0?"orange":"muted"
            },{
                label:"暴击伤害",value:this.formatDecimal(T.critMultiplier,2)+"x",tone:T.critMultiplier>1?"purple":"muted"
            },{
                label:"攻击范围",value:this.formatDecimal(T.range+y.rangeBonus,1)+" 格",tone:"blue"
            }].concat(E,this.buildStatModifierStats(y)),experience:{
                current:P?0:null!=(_=null==(b=n)?void 0:b.currentExp)?_:0,max:D,label:"经验 "+H
            },description:"",layoutVariant:"weapon",heroDetails:B
        }
    }
    static fromHeroUnitLevelOne(e,t,a,n) {
        var l;
        void 0===a&&(a=null),void 0===n&&(n={

        });
        var i=this.normalizeStatModifiers(n),r=e.getUnit(t.heroUnitId),o=this.normalizeQuality(t.quality),u=null!=(l=a)?l:W(t.heroUnitId),s=m(t.heroUnitId,r,1),c=this.applyHeroWeaponSecondaryStats(s,u),p=this.buildHeroExtraStats(c),h=this.buildHeroDetails(e,t,c,u,i);
        return{
            title:t.heroName+" Lv.1",subtitle:"英雄基础属性 · "+I[o],iconPath:this.getHeroWeaponIconPath(t.heroUnitId,null),quality:o,stats:[{
                label:"攻击力",value:this.formatIntegerWithMultiplier(c.attack,i.attackMultiplier),tone:"green"
            },{
                label:"攻击速度",value:this.formatPercentValueWithMultiplier(100*c.attackSpeed,i.attackSpeedMultiplier),tone:"orange"
            },{
                label:"暴击率",value:this.formatPercent(100*c.critChance)+"%",tone:c.critChance>0?"orange":"muted"
            },{
                label:"暴击伤害",value:this.formatDecimal(c.critMultiplier,2)+"x",tone:c.critMultiplier>1?"purple":"muted"
            },{
                label:"攻击范围",value:this.formatDecimal(c.range+i.rangeBonus,1)+" 格",tone:"blue"
            }].concat(p,this.buildStatModifierStats(i)),description:"",layoutVariant:"weapon",heroDetails:h
        }
    }
    static buildHeroDetails(e,t,a,n,l) {
        var i,r,o,u,s=this.tryGetUnit(e,n),c=n?this.normalizeWeaponIdForSkill(n):"",p=c?U[c]:null,h=!!n,m=this.getHeroWeaponDisplayName(e,n,null!=(i=null==p?void 0:p.name)?i:null),g=s?null!=(r=null!=(o=s.attackDamage)?o:s.attack)?r:0:h?d(n):0,f=h?""+g:"",v=(a.attack+g)*l.attackMultiplier,_=Math.max(1,e.getLayout().cellWidth);
        return{
            heroText:t.heroName,attack:this.formatIntegerWithMultiplier(a.attack,l.attackMultiplier),attackSpeed:this.formatPercentValueWithMultiplier(100*a.attackSpeed,l.attackSpeedMultiplier),critChance:this.formatPercent(100*a.critChance)+"%",critDamage:this.formatDecimal(a.critMultiplier,2)+"x",extraStatsText:this.buildHeroExtraStatsText(a),hasWeapon:h,weaponName:m,weaponIconPath:h?this.getHeroWeaponIconPath(t.heroUnitId,n):"",weaponAttack:f,weaponEffect:this.getHeroWeaponEffectDescription(t.heroUnitId,n,null!=(u=null==p?void 0:p.effect)?u:null,v,a.level,_)
        }
    }
    static applyHeroWeaponSecondaryStats(e,a) {
        return t({

        },e,{
            attackSpeed:e.attackSpeed*f(a),range:e.range+v(a),pierceCount:e.pierceCount+_(a),splashRadius:e.splashRadius+b(a),critChance:Math.min(1,e.critChance+y(a)),critMultiplier:e.critMultiplier+M(a)
        })
    }
    static getHeroWeaponDisplayName(e,t,a) {
        if(!t)return"未配置";
        var n=P(t);
        if(null!=n&&n.name)return n.name;
        var l=this.tryGetUnit(e,t);
        return null!=l&&l.name?l.level?l.name+" Lv."+l.level:l.name:null!=a?a:t
    }
    static buildHeroExtraStats(e) {
        var t=[];
        return e.pierceCount>0&&t.push({
            label:"穿透目标",value:""+e.pierceCount,tone:"purple"
        }),e.splashRadius>0&&t.push({
            label:"溅射范围",value:this.formatDecimal(e.splashRadius,1)+" 格",tone:"purple"
        }),t
    }
    static buildHeroExtraStatsText(e) {
        var t=["射程 "+this.formatDecimal(e.range,1)+"格"];
        return e.pierceCount>0&&t.push("穿透 "+e.pierceCount),e.splashRadius>0&&t.push("溅射 "+this.formatDecimal(e.splashRadius,1)+"格"),t.join(" / ")
    }
    static getHeroWeaponEffectDescription(e,a,n,l,i,r) {
        var o=this,u=H(e);
        if(0===u.length)return n?this.simplifyLegacyWeaponEffect(n):"技能伤害：随英雄攻击力提升。";
        var s=a?this.normalizeWeaponIdForSkill(a):"",c=u.filter((function(e){
            return s&&o.normalizeWeaponIdForSkill(e.config.triggerWeaponId)===s
        }));
        return(c.length>0?c:u.slice(0,1)).map((function(e){
            var n=e.config,u=S(a,n.triggerWeaponId),s=u*k(a),c=t({

            },n,{
                cooldownSeconds:n.cooldownSeconds*w(a),controlSeconds:void 0===n.controlSeconds?void 0:n.controlSeconds+x(a)
            });
            return o.formatWeaponSkillEffectDescription(c,u,s,l,i,r)
        })).join("\n")
    }
    static formatWeaponSkillEffectDescription(e,t,a,n,l,i) {
        var r=this.calculateWeaponSkillDamageValue(e.baseDamage,e.attackMultiplier,t,n,l),o=this.calculateOptionalWeaponSkillDamageValue(e.secondaryBaseDamage,e.secondaryAttackMultiplier,t,n,l),u=this.calculateOptionalWeaponSkillDamageValue(e.dotBaseDamage,e.dotAttackMultiplier,a,n,l);
        if("niumaKeyboardOvertime"===e.presentationId)return this.formatNiumaWeaponSkillEffectDescription(e,r,l);
        if("wangpoWatermelonBombs"===e.presentationId)return this.formatWangpoWeaponSkillEffectDescription(e,r,l);
        if("tangsengWoodfishBarrage"===e.presentationId)return this.formatTangSengWoodfishEffectDescription(e);
        if("tangsengGoldenBodyCrossing"===e.presentationId)return this.formatTangSengGoldenBodyEffectDescription(e);
        if("tangsengChantSlow"===e.presentationId)return this.formatTangSengChantStunEffectDescription(e);
        var s=this.getWeaponSkillDescriptionProfile(e),c=[s.action,this.getWeaponSkillDamageTypeText(e,r,u),this.getWeaponSkillTargetText(e,s),this.getWeaponSkillDamageText(r,o,u)],p=this.getWeaponSkillDurationText(e);
        p&&c.push(p),e.controlSeconds&&e.controlSeconds>0&&c.push("控制"+this.formatDecimal(e.controlSeconds,1)+"秒"),c.push("每"+this.formatDecimal(e.cooldownSeconds,1)+"秒触发一次");
        var h=this.getWeaponSkillRangeText(e,s,i);
        return h&&c.push(h),c.filter((function(e){
            return e.length>0
        })).join("，")+"。"
    }
    static formatNiumaWeaponSkillEffectDescription(e,t,a) {
        var n=void 0!==t?"命中造成"+t+"伤害，Boss受到"+2*t+"伤害":"伤害随英雄攻击力提升，Boss受到双倍伤害";
        return a>=5?"在线加班：从键盘位置360度发射键盘弹并造成全屏伤害，"+n+"，每"+this.formatDecimal(e.cooldownSeconds,1)+"秒触发一次。":"在线加班：从键盘位置360度发射5颗键盘弹，"+n+"，5级后升级为全屏伤害，每"+this.formatDecimal(e.cooldownSeconds,1)+"秒触发一次。"
    }
    static formatWangpoWeaponSkillEffectDescription(e,t,a) {
        var n=void 0!==t?"每次爆炸造成"+t+"伤害，Boss受到"+2*t+"伤害":"伤害随英雄攻击力提升，Boss受到双倍伤害";
        return"王婆卖瓜："+(a>=5?"沿怪物路线每格放置西瓜":"沿怪物路线均匀放置"+this.getWangpoWatermelonBombCountForTips(a)+"个西瓜，升级增加数量，5级铺满路线")+"，3秒后爆炸，"+n+"，同一目标最多受到3次爆炸伤害，每"+this.formatDecimal(e.cooldownSeconds,1)+"秒触发一次。"
    }
    static formatTangSengWoodfishEffectDescription(e) {
        return e.displayName+"：木鱼每秒功德+1，累计18点后清空功德并触发金光护体；从唐僧身上连续5轮向12个方向发射金色“渡”字，文字由大变小并在飞行中持续渐隐，飞行5格后消失，每轮命中造成唐僧攻击力20%的伤害，同一目标最多承受5次。"
    }
    static formatTangSengChantStunEffectDescription(e) {
        var t,a=Math.max(0,null!=(t=e.controlSeconds)?t:0),n=a>0?"持续"+this.formatDecimal(a,1)+"秒":"短暂持续";
        return e.displayName+"：定身全体怪物并播放晕眩效果，"+n+"，眩晕免疫怪物不受影响，每"+this.formatDecimal(e.cooldownSeconds,1)+"秒触发一次。"
    }
    static formatTangSengGoldenBodyEffectDescription(e) {
        var t=Math.max(0,Math.round(100*e.attackMultiplier));
        return e.displayName+"：木鱼功德达到18点时触发；以唐僧为中心连续5轮向12个方向发射金色“渡”字，文字由大变小并在飞行中持续渐隐，飞行5格后消失，每轮命中造成唐僧攻击力"+t+"%的伤害，同一目标最多承受5次。"
    }
    static getWangpoWatermelonBombCountForTips(e) {
        var t;
        return null!=(t=[0,5,8,11,14][Math.max(1,Math.min(4,Math.floor(e)))])?t:5
    }
    static getWeaponSkillDescriptionProfile(e) {
        var t;
        return null!=(t=z[e.presentationId])?t:{
            action:e.displayName,rangeMode:e.range>0?"skill":"none",targetMode:e.maxTargets?"maxTargets":e.directionCount>1?"directions":"hit",fullScreen:e.range>=100
        }
    }
    static getWeaponSkillDamageTypeText(e,t,a) {
        return void 0!==a&&void 0!==t?"nezhaFireWheelPath"===e.presentationId?"路径伤害并附加持续伤害":"范围伤害并附加持续伤害":void 0!==a?"nezhaFireWheelPath"===e.presentationId?"路径持续伤害":"范围持续伤害":"shasengWavePath"===e.presentationId||"shasengQuicksandFlow"===e.presentationId?"路线范围伤害":"范围伤害"
    }
    static getWeaponSkillTargetText(e,t) {
        if("path"===t.targetMode)return"攻击路径上的目标";
        if("directions"===t.targetMode)return"攻击"+Math.max(1,Math.floor(e.directionCount))+"个方向命中的目标";
        if("maxTargets"===t.targetMode){
            var a,n=Math.max(1,Math.floor(null!=(a=e.maxTargets)?a:e.directionCount));
            return t.fullScreen?"攻击最多"+n+"个目标（全屏攻击）":"攻击最多"+n+"个目标"
        }return"攻击命中的目标"
    }
    static getWeaponSkillDamageText(e,t,a) {
        var n=[];
        return void 0!==e&&n.push("对每个目标造成"+e+"伤害"),void 0!==t&&n.push("返程造成"+t+"伤害"),void 0!==a&&n.push("持续伤害"+a+"/次"),n.length>0?n.join("，"):"伤害随英雄攻击力提升"
    }
    static getWeaponSkillDurationText(e) {
        var t,a,n=Math.max(0,Math.floor(null!=(t=e.dotTicks)?t:0)),l=null!=(a=e.dotTickSeconds)?a:0;
        return n<=0||l<=0?"":"持续"+this.formatDecimal(n*l,1)+"秒"
    }
    static getWeaponSkillRangeText(e,t,a) {
        if("skill"!==t.rangeMode||e.range<=0||t.fullScreen)return"";
        var n=e.range>20?e.range/a:e.range;
        return"射程"+this.formatDecimal(n,1)+"格"
    }
    static calculateWeaponSkillDamageValue(e,t,a,n,l) {
        if(!(e<=0&&t<=0))return g({
            baseDamage:Math.max(1,Math.round(e*a)),attackMultiplier:Number((t*a).toFixed(3)),heroAttack:n,heroLevel:l
        })
    }
    static calculateOptionalWeaponSkillDamageValue(e,t,a,n,l) {
        if(void 0!==e||void 0!==t)return this.calculateWeaponSkillDamageValue(null!=e?e:0,null!=t?t:0,a,n,l)
    }
    static simplifyLegacyWeaponEffect(e) {
        var t=e.trim();
        return t&&(t.startsWith("技能伤害")||t.startsWith("持续伤害"))?t.endsWith("。")?t:t+"。":"技能伤害：随英雄攻击力提升。"
    }
    static getRealmHeroSkillDescription(e,t) {
        return e.map((function(e){
            var a,n,l;
            return(null!=(a=null==(n=t.get(e))?void 0:n.heroName)?a:e)+"："+(null!=(l=F[e])?l:"技能描述待配置。")
        })).join("\n")
    }
    static normalizeStatModifiers(e) {
        var t,a,n;
        return{
            attackMultiplier:Math.max(0,null!=(t=null==e?void 0:e.attackMultiplier)?t:1),attackSpeedMultiplier:Math.max(0,null!=(a=null==e?void 0:e.attackSpeedMultiplier)?a:1),rangeBonus:Math.max(0,null!=(n=null==e?void 0:e.rangeBonus)?n:0)
        }
    }
    static buildStatModifierStats(e) {
        var t=[],a=this.formatMultiplierBonus(e.attackMultiplier);
        a&&t.push({
            label:"伤害加成",value:a,tone:"green"
        });
        var n=this.formatMultiplierBonus(e.attackSpeedMultiplier);
        return n&&t.push({
            label:"攻速加成",value:n,tone:"yellow"
        }),e.rangeBonus>0&&t.push({
            label:"范围加成",value:"+"+this.formatDecimal(e.rangeBonus,1)+" 格",tone:"yellow"
        }),t
    }
    static formatIntegerWithMultiplier(e,t) {
        var a=Math.max(0,Math.round(e*t)),n=this.formatMultiplierBonus(t);
        return n?a+" ("+n+")":""+a
    }
    static formatPercentValueWithMultiplier(e,t) {
        var a=Math.max(0,Math.round(e*t)),n=this.formatMultiplierBonus(t);
        return n?a+"% ("+n+")":a+"%"
    }
    static formatMultiplierBonus(e) {
        var t=100*(e-1);
        return t<=0?"":"+"+this.formatPercent(t)+"%"
    }
    static formatProbability(e) {
        if("number"!=typeof e||!Number.isFinite(e))return"";
        var t=Math.max(0,Math.min(100,100*e));
        return t>0&&t<1?"<1%":Math.round(t)+"%"
    }
    static normalizeWeaponIdForSkill(e) {
        var t=e.endsWith("_high")?e.slice(0,-5):e;
        return"weapon_swk_jgb"===t?"wk_1":/^weapon_(wk|bj|ss|wz|lj|ce|nz|yj|yw|mp|mm|nt|wn|wj)_\d$/.test(t)?t.slice("weapon_".length):t
    }
    static fromWeapon(e,t,a) {
        var n,l,i,r,u,s,c,p,h,m,g,d,f=null!=(n=null!=(l=t.attackDamage)?l:t.attack)?n:0,v=null!=(i=t.attackSpeedPercent)?i:Math.round(100*(null!=(r=t.attackSpeed)?r:1)),_=(null!=(u=t.attackRangeCell)?u:Math.round(10*(null!=(s=t.range)?s:1)))+10*a.rangeBonus,b=Math.max(0,Math.min(1,null!=(c=t.critChance)?c:0)),y=Math.max(1,null!=(p=t.critMultiplier)?p:1),M=Math.max(0,null!=(h=t.rangeDamageBonusPerCell)?h:0),S=Math.max(0,null!=(m=t.rangeDamageMinBonusDistance)?m:0),k=Math.max(0,null!=(g=t.rangeDamageMinBonus)?g:0),w=null!=(d=t.attackType)?d:"single",x=this.getAttackDescription(w,t),W=[{
            label:"攻击力",value:this.formatIntegerWithMultiplier(f,a.attackMultiplier),tone:"green"
        },{
            label:"攻击速度",value:this.formatPercentValueWithMultiplier(v,a.attackSpeedMultiplier),tone:"orange"
        },{
            label:"攻击范围",value:this.formatDecimal(_/10,1)+" 格",tone:"blue"
        },{
            label:"暴击率",value:this.formatPercent(100*b)+"%",tone:b>0?"orange":"muted"
        },{
            label:"暴击伤害",value:this.formatDecimal(y,2)+"x",tone:y>1?"purple":"muted"
        }].concat(this.buildStatModifierStats(a));
        if(M>0){
            var P=S>0&&k>0?"，"+this.formatDecimal(S,1)+"格起至少 +"+k:"";
            W.push({
                label:"远距增伤",value:"每格 +"+this.formatPercent(100*M)+"%"+P,tone:"orange"
            })
        }if("hammer"===t.type){
            var D=Math.round(100*o),H=x+(x?"\n":"")+("对妖怪出生地附近的妖怪造成"+D+"%伤害。");
            return W.push({
                label:"眩晕目标",value:"最多 "+this.getHammerStunCount(t.level)+" 个",tone:"purple"
            }),W.push({
                label:"眩晕概率",value:this.formatPercent(100*this.getHammerStunChance(t.level))+"%",tone:"orange"
            }),W.push({
                label:"出生地伤害",value:D+"%",tone:"orange"
            }),{
                title:(t.name||j[e.type]||e.type)+" Lv."+t.level,subtitle:"攻击 "+this.formatIntegerWithMultiplier(f,a.attackMultiplier)+"\n攻速 "+this.formatPercentValueWithMultiplier(v,a.attackSpeedMultiplier)+"\n范围 "+this.formatDecimal(_/10,1)+" 格",iconPath:e.spritePath,quality:this.getWeaponQuality(t.level),stats:W,description:H,descriptionTone:"orange",layoutVariant:"weapon"
            }
        }if("blade"===t.type){
            var C=x+(x?"\n":"")+"对魈造成的伤害是250%。";
            return{
                title:(t.name||j[e.type]||e.type)+" Lv."+t.level,subtitle:"攻击 "+this.formatIntegerWithMultiplier(f,a.attackMultiplier)+"\n攻速 "+this.formatPercentValueWithMultiplier(v,a.attackSpeedMultiplier)+"\n范围 "+this.formatDecimal(_/10,1)+" 格",iconPath:e.spritePath,quality:this.getWeaponQuality(t.level),stats:W,description:C,descriptionTone:"orange",layoutVariant:"weapon"
            }
        }return{
            title:(t.name||j[e.type]||e.type)+" Lv."+t.level,subtitle:"攻击 "+this.formatIntegerWithMultiplier(f,a.attackMultiplier)+"\n攻速 "+this.formatPercentValueWithMultiplier(v,a.attackSpeedMultiplier)+"\n范围 "+this.formatDecimal(_/10,1)+" 格",iconPath:e.spritePath,quality:this.getWeaponQuality(t.level),stats:W,description:x,descriptionTone:"muted",layoutVariant:"weapon"
        }
    }
    static buildComposeGroupWeaponStats(e,t,a) {
        var n,l,i,r,o,u,s,c;
        if(!a)return[{
            label:"主武器",value:"",tone:"muted",iconPath:this.getHeroWeaponIconPath(t,null)
        }];
        var p=this.tryGetUnit(e,a);
        if(!p){
            var h,m=this.normalizeWeaponIdForSkill(a),g=U[m];
            return g?[{
                label:"主武器",value:null!=(h=g.name)?h:a,tone:"white",iconPath:this.getHeroWeaponIconPath(t,a)
            },{
                label:"武器攻击",value:""+d(a),tone:"green"
            }]:[{
                label:"主武器",value:"配置缺失 "+a,tone:"muted",iconPath:this.getHeroWeaponIconPath(t,a)
            }]
        }var f=null!=(n=null!=(l=p.attackDamage)?l:p.attack)?n:0,v=null!=(i=p.attackSpeedPercent)?i:Math.round(100*(null!=(r=p.attackSpeed)?r:1)),_=(null!=(o=p.attackRangeCell)?o:Math.round(10*(null!=(u=p.range)?u:1)))/10;
        return[{
            label:"主武器",value:(null!=(s=p.name)?s:a)+" Lv."+(null!=(c=p.level)?c:1),tone:"white",iconPath:this.getHeroWeaponIconPath(t,a)
        },{
            label:"武器攻击",value:""+f,tone:"green"
        },{
            label:"武器攻速",value:v+"%",tone:"orange"
        },{
            label:"武器范围",value:_.toFixed(1)+" 格",tone:"blue"
        }]
    }
    static getHeroWeaponIconPath(e,t) {
        var a=null!=t?t:this.getHeroDefaultWeaponId(e),n=P(a);
        if(n)return n.iconPath;
        if(!t)return"textures/ui/icons/"+a+"/spriteFrame";
        var l=t.endsWith("_high")?t.slice(0,-5):t;
        if(/^weapon_(long|heavy|ranged|magic)_(gray|blue|purple|orange)_\d+$/.test(l))return"textures/ui/icons/"+("weapon_heavy_purple_01"===l?"weapon_heavy_purple_02":l)+"/spriteFrame";
        var i=l.startsWith("weapon_"),r=l.replace("_normal","");
        return i?/^weapon_(wj|wk|wn)_\d$/.test(l)||"weapon_swk_jgb"===l?"textures/ui/icons/"+l+"/spriteFrame":"textures/ui/icons/"+r+"_normal/spriteFrame":"textures/ui/icons/"+r+"/spriteFrame"
    }
    static getHeroDefaultWeaponId(e) {
        var t,a;
        return null!=(t=null!=(a=W(e))?a:R[e])?t:"weapon_long_gray_00"
    }
    static tryGetUnit(e,t) {
        if(!t)return null;
        try{
            return e.getUnit(t)
        }catch(e){
            return null
        }
    }
    static fromHeroChar(e,t,a,n) {
        var l,i,r,o=t.charId?this.tryGetHeroChar(e,t.charId):null,u=this.normalizeQuality(null==o?void 0:o.quality),s=this.getRecipesForChar(e,null!=(l=t.charId)?l:""),p=null!=(i=a.summonRealm)?i:this.getRealmFromTags(a.tags);
        return{
            title:t.charText||(null==o?void 0:o.charText)||a.name,subtitle:"可以组合成:"+(s.length>0?s.map((function(e){
                return e.heroName
            })).join(" / "):"待配置"),iconPath:t.spritePath,quality:u,stats:[n?{
                label:"喂养经验",value:"+"+h,tone:"green"
            }:{
                label:"当前等级",value:a.level+" / "+c,tone:"white"
            },{
                label:"阵营色",value:I[u],tone:u
            },{
                label:"可组合",value:s.length>0?s.map((function(e){
                    return e.heroName
                })).join(" / "):"待配置",tone:"orange"
            },{
                label:"来源",value:(null!=(r=T[null!=p?p:""])?r:"地界")+"签筒",tone:"blue"
            }],description:s.length>0?n?"相邻且顺序正确时触发英雄合成，拖给对应组合英雄可增加经验。":"相邻且顺序正确时触发英雄合成，组合解除后英雄效果消失。":"英雄文字可参与后续组合配置。"
        }
    }
    static tryGetHeroChar(e,t) {
        try{
            return e.getHeroChar(t)
        }catch(e){
            return null
        }
    }
    static getRecipesForChar(e,t) {
        if(!t)return[];
        for(var n,l=[],i=new Set,r=a(e.getHeroRecipes()); !(n=r()).done;
        ){
            var o=n.value;
            Array.isArray(o.charIds)&&o.charIds.includes(t)&&!i.has(o.heroUnitId)&&(i.add(o.heroUnitId),l.push(o))
        }return l
    }
    static normalizeQuality(e) {
        return"blue"===e||"purple"===e||"orange"===e||"red"===e?e:"blue"
    }
    static getWeaponQuality(e) {
        return e>=5?"orange":e>=3?"purple":"blue"
    }
    static getRealmFromTags(e) {
        var t;
        return e&&null!=(t=e.find((function(e){
            return"di"===e||"tian"===e||"youming"===e
        })))?t:null
    }
    static getAttackDescription(e,t) {
        return"hammer"===t.type?"范围攻击，最多眩晕 "+this.getHammerStunCount(t.level)+" 个目标 "+l.toFixed(1)+" 秒。":"pierce"===e?"穿透攻击，可命中 "+Math.max(1,null!=(a=t.pierceCount)?a:1)+" 个目标。":"splash"===e?"范围攻击，半径 "+((null!=(n=t.splashRadiusCell)?n:0)/10).toFixed(1)+" 格。":t.notes||"稳定攻击单个目标。";
        var a,n
    }
    static getHammerStunCount(e) {
        return Math.max(1,Math.min(3,Math.ceil(e/2)))
    }
    static getHammerStunChance(e) {
        return i+(e>=6?r:0)
    }
    static formatPercent(e) {
        return Number.isInteger(e)?""+e:e.toFixed(1).replace(/\.0$/,"")
    }
    static formatDecimal(e,t) {
        return e.toFixed(t).replace(/0+$/,"").replace(/\.$/,"")
    }
}

const e = BattleItemTipsDataBuilder;

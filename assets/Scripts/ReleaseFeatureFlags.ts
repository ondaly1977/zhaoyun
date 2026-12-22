// @ts-nocheck
// 逆向生成自 chunks:///_virtual/ReleaseFeatureFlags.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const n = cclegacy;

var a = new Set(["active_tcl","active_pgb","Passive_zhf"]);
var t = {forceLobbyOnStartup:!0,enableHuaguoshanDefense:!1,enableHyakkiYagyo:!0,enableLobbyExtraEntries:!1,enableBattleDeitySelection:!1,enableShop:!1,enableMoneyTree:!0,enable20260705DeferredBattleItems:!0,enableGoldShovelPantaoReward:!0,enableBossSurvivalMinionSpawns20260705:!0,enableShasengWaveTargetLimit20260705:!0,enableWeaponFragmentSystem:!0,enableAvatarSystem:!0,enableAvatarDrop:!0,enableDeityUpgradeSystem:!0,enableResultPageRewardRedesign:!0,enableExpiredShopItemRetention:!1,enableBattleCallOutSystem:!0,enableRewardedAdRewards:!1};

function r(e){return t.enable20260705DeferredBattleItems||!a.has(e)}
function l(){return t.enableWeaponFragmentSystem}

export const ReleaseFeatureFlags = {forceLobbyOnStartup:!0,enableHuaguoshanDefense:!1,enableHyakkiYagyo:!0,enableLobbyExtraEntries:!1,enableBattleDeitySelection:!1,enableShop:!1,enableMoneyTree:!0,enable20260705DeferredBattleItems:!0,enableGoldShovelPantaoReward:!0,enableBossSurvivalMinionSpawns20260705:!0,enableShasengWaveTargetLimit20260705:!0,enableWeaponFragmentSystem:!0,enableAvatarSystem:!0,enableAvatarDrop:!0,enableDeityUpgradeSystem:!0,enableResultPageRewardRedesign:!0,enableExpiredShopItemRetention:!1,enableBattleCallOutSystem:!0,enableRewardedAdRewards:!1};

export function filterEnabledBattleItemIds(e){return e.filter((function(e){return r(e)}))}

export function isForceLobbyOnStartupEnabled(){return t.forceLobbyOnStartup}

export function isAvatarDropEnabled(){return t.enableAvatarSystem&&t.enableAvatarDrop}

export function isAvatarSystemEnabled(){return t.enableAvatarSystem}

export function isBattleCallOutSystemEnabled(){return t.enableBattleCallOutSystem}

export const isBattleItemEnabled = r;

export function isBattleDeitySelectionEnabled(){return t.enableBattleDeitySelection}

export function isBossSurvivalMinionSpawns20260705Enabled(){return t.enableBossSurvivalMinionSpawns20260705}

export function isDeityUpgradeSystemEnabled(){return t.enableDeityUpgradeSystem}

export function isExpiredShopItemRetentionEnabled(){return t.enableExpiredShopItemRetention}

export function isGoldShovelPantaoRewardEnabled(){return t.enableGoldShovelPantaoReward}

export function isHuaguoshanDefenseEnabled(){return t.enableHuaguoshanDefense}

export function isHyakkiYagyoEnabled(){return t.enableHyakkiYagyo}

export function isLegacyBattleWeaponDropEnabled(){return!l()}

export function isLobbyExtraEntriesEnabled(){return t.enableLobbyExtraEntries}

export function isMoneyTreeEnabled(){return t.enableMoneyTree}

export function isResultPageRewardRedesignEnabled(){return t.enableResultPageRewardRedesign}

export function isRewardedAdRewardsEnabled(){return t.enableRewardedAdRewards}

export function isShasengWaveTargetLimit20260705Enabled(){return t.enableShasengWaveTargetLimit20260705}

export function isShopEnabled(){return t.enableShop}

export const isWeaponFragmentSystemEnabled = l;

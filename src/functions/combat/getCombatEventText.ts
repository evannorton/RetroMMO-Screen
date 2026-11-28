import { Ability } from "../../classes/Ability";
import { BattleStateSchema } from "../../state";
import { Battler } from "../../classes/Battler";
import {
  Color,
  CombatAmbushEvent,
  CombatBleedStartEvent,
  CombatBoostEvent,
  CombatBoostFailureEvent,
  CombatDamageEvent,
  CombatDeathEvent,
  CombatDefeatEvent,
  CombatDropEvent,
  CombatEvent,
  CombatEventType,
  CombatExperienceEvent,
  CombatFriendlyTargetFailureEvent,
  CombatGainStatEvent,
  CombatGoldEvent,
  CombatHardenEndEvent,
  CombatHardenStartEvent,
  CombatHardenStartFailureEvent,
  CombatHealEvent,
  CombatInstakillEvent,
  CombatInstakillFailEvent,
  CombatInstakillFinishEvent,
  CombatInventoryFullEvent,
  CombatLearnAbilityEvent,
  CombatLevelUpEvent,
  CombatMilestoneResetEvent,
  CombatMilestoneResetFailureEvent,
  CombatNewLevelEvent,
  CombatObtainEvent,
  CombatPoisonEndEvent,
  CombatPoisonEndFailureEvent,
  CombatPoisonStartEvent,
  CombatRejuvenateEvent,
  CombatRenewEvent,
  CombatReviveEvent,
  CombatReviveFailureEvent,
  CombatSoftenEndEvent,
  CombatSoftenStartEvent,
  CombatSoftenStartFailureEvent,
  CombatTeleportFailureEvent,
  CombatUseAbilityEvent,
  CombatUseItemEvent,
} from "retrommo-types";
import {
  CreateLabelOptionsText,
  CreateLabelOptionsTextColor,
  CreateLabelOptionsTextTrim,
  State,
} from "pixel-pigeon";
import { Item } from "../../classes/Item";
import { getBattleState } from "../state/getBattleState";
import { getCombatantName } from "./getCombatantName";
import { getDefinable } from "definables";
import { getFormattedInteger } from "../getFormattedInteger";
import { getStatName } from "../stats/getStatName";

const positiveColor: Color = Color.StrongLimeGreen;
const negativeColor: Color = Color.SoftRed;

export const getCombatEventText = (
  combatEvent: CombatEvent,
): CreateLabelOptionsText => {
  switch (combatEvent.type) {
    case CombatEventType.Ambush: {
      const battleAmbushEvent: CombatAmbushEvent =
        combatEvent as CombatAmbushEvent;
      const battleState: State<BattleStateSchema> = getBattleState();
      return {
        value:
          battleState.values.teamIndex === battleAmbushEvent.teamIndex
            ? "...but they don't notice you."
            : "They ambush you!",
      };
    }
    case CombatEventType.Approach: {
      const battleState: State<BattleStateSchema> = getBattleState();
      return {
        value:
          battleState.values.enemyBattlersCount > 1
            ? "Enemies approach."
            : "An enemy approaches.",
      };
    }
    case CombatEventType.BleedStart: {
      const bleedStartCombatEvent: CombatBleedStartEvent =
        combatEvent as CombatBleedStartEvent;
      let value: string = "";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const colors: CreateLabelOptionsTextColor[] = [];
      const combatantName: string = getCombatantName({
        monsterName: bleedStartCombatEvent.target.monsterName,
        username: bleedStartCombatEvent.target.username,
      });
      trims.push({
        index: 0,
        length: combatantName.length,
      });
      value += `${combatantName} begins to `;
      const verb: string = "bleed";
      colors.push({
        color: negativeColor,
        index: value.length,
        length: verb.length,
      });
      value += `${verb}.`;
      return {
        colors,
        trims,
        value,
      };
    }
    case CombatEventType.Boost: {
      const boostCombatEvent: CombatBoostEvent =
        combatEvent as CombatBoostEvent;
      const ability: Ability = getDefinable(
        Ability,
        boostCombatEvent.abilityID,
      );
      return {
        trims: [
          {
            index: 0,
            length: boostCombatEvent.username.length,
          },
        ],
        value: `${boostCombatEvent.username} gains ${getFormattedInteger(
          ability.boost.amount,
        )} ${getStatName(ability.boost.stat)}.`,
      };
    }
    case CombatEventType.BoostFailure: {
      const boostFailureCombatEvent: CombatBoostFailureEvent =
        combatEvent as CombatBoostFailureEvent;
      let value: string = "...but ";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const combatantName: string = boostFailureCombatEvent.username;
      trims.push({
        index: value.length,
        length: combatantName.length,
      });
      value += `${combatantName} already has the maximum amount of boosts.`;
      return {
        trims,
        value,
      };
    }
    case CombatEventType.Crit: {
      return {
        value: "An excellent move!",
      };
    }
    case CombatEventType.Damage: {
      const damageCombatEvent: CombatDamageEvent =
        combatEvent as CombatDamageEvent;
      let value: string = "";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const colors: CreateLabelOptionsTextColor[] = [];
      const combatantName: string = getCombatantName({
        monsterName: damageCombatEvent.target.monsterName,
        username: damageCombatEvent.target.username,
      });
      const verb: string =
        damageCombatEvent.isPoison === true
          ? "sickens for"
          : damageCombatEvent.isBleed === true
            ? "bleeds for"
            : damageCombatEvent.isRedirected === true
              ? "intercepts"
              : "takes";
      value += `${combatantName} ${verb} `;
      if (typeof damageCombatEvent.target.username !== "undefined") {
        trims.push({
          index: 0,
          length: combatantName.length,
        });
      }
      const amount: string = getFormattedInteger(damageCombatEvent.amount);
      colors.push({
        color: negativeColor,
        index: value.length,
        length: amount.length,
      });
      value += `${amount} damage.`;
      return {
        colors,
        trims,
        value,
      };
    }
    case CombatEventType.Death: {
      const deathCombatEvent: CombatDeathEvent =
        combatEvent as CombatDeathEvent;
      let value: string = "";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const colors: CreateLabelOptionsTextColor[] = [];
      const combatantName: string = getCombatantName({
        monsterName: deathCombatEvent.target.monsterName,
        username: deathCombatEvent.target.username,
      });
      if (typeof deathCombatEvent.target.username !== "undefined") {
        trims.push({
          index: 0,
          length: combatantName.length,
        });
      }
      value += `${combatantName} is `;
      const verb: string = "defeated";
      colors.push({
        color: negativeColor,
        index: value.length,
        length: verb.length,
      });
      value += `${verb}.`;
      return {
        colors,
        trims,
        value,
      };
    }
    case CombatEventType.Defeat: {
      const defeatCombatEvent: CombatDefeatEvent =
        combatEvent as CombatDefeatEvent;
      const battleState: State<BattleStateSchema> = getBattleState();
      const verb: string = defeatCombatEvent.wasFled ? "evaded" : "defeated";
      if (defeatCombatEvent.winningTeamIndex === battleState.values.teamIndex) {
        if (battleState.values.enemyBattlersCount > 1) {
          return { value: `The enemies are ${verb}...` };
        }
        return { value: `The enemy is ${verb}...` };
      }
      return {
        value: `You are ${verb}...`,
      };
    }
    case CombatEventType.Drop: {
      const dropCombatEvent: CombatDropEvent = combatEvent as CombatDropEvent;
      return {
        trims: [
          {
            index: 0,
            length: dropCombatEvent.username.length,
          },
        ],
        value: `${dropCombatEvent.username} finds an item on the ground.`,
      };
    }
    case CombatEventType.Experience: {
      const experienceCombatEvent: CombatExperienceEvent =
        combatEvent as CombatExperienceEvent;
      return {
        value: `You gain ${getFormattedInteger(
          experienceCombatEvent.amount,
        )} experience.`,
      };
    }
    case CombatEventType.FleeFailure: {
      return {
        value: "...but fails to flee the battle.",
      };
    }
    case CombatEventType.FleeSuccess: {
      return {
        value: "...and successfully flees the battle!",
      };
    }
    case CombatEventType.FriendlyTargetFailure: {
      const friendlyTargetFailureCombatEvent: CombatFriendlyTargetFailureEvent =
        combatEvent as CombatFriendlyTargetFailureEvent;
      let value: string = "...but ";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const combatantName: string = getCombatantName({
        monsterName: friendlyTargetFailureCombatEvent.target.monsterName,
        username: friendlyTargetFailureCombatEvent.target.username,
      });
      if (
        typeof friendlyTargetFailureCombatEvent.target.username !== "undefined"
      ) {
        trims.push({
          index: value.length,
          length: combatantName.length,
        });
      }
      value += `${combatantName} is defeated.`;
      return {
        trims,
        value,
      };
    }
    case CombatEventType.Gold: {
      const goldCombatEvent: CombatGoldEvent = combatEvent as CombatGoldEvent;
      const battleState: State<BattleStateSchema> = getBattleState();
      const battler: Battler = getDefinable(
        Battler,
        battleState.values.battlerID,
      );
      return {
        value: `You ${
          goldCombatEvent.winningTeamIndex === battleState.values.teamIndex
            ? "find"
            : "lose"
        } ${
          goldCombatEvent.winningTeamIndex === battleState.values.teamIndex
            ? getFormattedInteger(goldCombatEvent.amount)
            : battler.gold
        } gold.`,
      };
    }
    case CombatEventType.GainStat: {
      const gainStatEvent: CombatGainStatEvent =
        combatEvent as CombatGainStatEvent;
      return {
        trims: [
          {
            index: 0,
            length: gainStatEvent.username.length,
          },
        ],
        value: `${gainStatEvent.username} gains ${getFormattedInteger(
          gainStatEvent.amount,
        )} ${getStatName(gainStatEvent.stat)}.`,
      };
    }
    case CombatEventType.HardenEnd: {
      const hardenEndCombatEvent: CombatHardenEndEvent =
        combatEvent as CombatHardenEndEvent;
      let value: string = "";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const colors: CreateLabelOptionsTextColor[] = [];
      const combatantName: string = getCombatantName({
        monsterName: hardenEndCombatEvent.target.monsterName,
        username: hardenEndCombatEvent.target.username,
      });
      trims.push({
        index: 0,
        length: combatantName.length,
      });
      value += `${combatantName} is `;
      const adjective: string = "unhardened";
      colors.push({
        color: negativeColor,
        index: value.length,
        length: adjective.length,
      });
      value += `${adjective}.`;
      return {
        colors,
        trims,
        value,
      };
    }
    case CombatEventType.HardenStart: {
      const hardenStartCombatEvent: CombatHardenStartEvent =
        combatEvent as CombatHardenStartEvent;
      let value: string = "";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const colors: CreateLabelOptionsTextColor[] = [];
      const combatantName: string = getCombatantName({
        monsterName: hardenStartCombatEvent.target.monsterName,
        username: hardenStartCombatEvent.target.username,
      });
      trims.push({
        index: 0,
        length: combatantName.length,
      });
      value += `${combatantName} is `;
      const adjective: string = "hardened";
      colors.push({
        color: positiveColor,
        index: value.length,
        length: adjective.length,
      });
      value += `${adjective}.`;
      return {
        colors,
        trims,
        value,
      };
    }
    case CombatEventType.HardenStartFailure: {
      const hardenStartFailureCombatEvent: CombatHardenStartFailureEvent =
        combatEvent as CombatHardenStartFailureEvent;
      let value: string = "...but ";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const combatantName: string = getCombatantName({
        monsterName: hardenStartFailureCombatEvent.target.monsterName,
        username: hardenStartFailureCombatEvent.target.username,
      });
      if (
        typeof hardenStartFailureCombatEvent.target.username !== "undefined"
      ) {
        trims.push({
          index: value.length,
          length: combatantName.length,
        });
      }
      value += `${combatantName} is already hardened.`;
      return {
        trims,
        value,
      };
    }
    case CombatEventType.Heal: {
      const healCombatEvent: CombatHealEvent = combatEvent as CombatHealEvent;
      let value: string = "";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const colors: CreateLabelOptionsTextColor[] = [];
      const combatantName: string = getCombatantName({
        monsterName: healCombatEvent.target.monsterName,
        username: healCombatEvent.target.username,
      });
      if (typeof healCombatEvent.target.username !== "undefined") {
        trims.push({
          index: 0,
          length: combatantName.length,
        });
      }
      value += `${combatantName} recovers `;
      const amount: string = getFormattedInteger(healCombatEvent.amount);
      colors.push({
        color: positiveColor,
        index: value.length,
        length: amount.length,
      });
      value += `${amount} HP.`;
      return {
        colors,
        trims,
        value,
      };
    }
    case CombatEventType.Instakill: {
      const instakillCombatEvent: CombatInstakillEvent =
        combatEvent as CombatInstakillEvent;
      const combatantName: string = getCombatantName({
        monsterName: instakillCombatEvent.target.monsterName,
        username: instakillCombatEvent.target.username,
      });
      const trims: CreateLabelOptionsTextTrim[] = [];
      if (typeof instakillCombatEvent.target.username !== "undefined") {
        trims.push({
          index: 0,
          length: combatantName.length,
        });
      }
      return {
        trims,
        value: `${combatantName} is drawn into the light.`,
      };
    }
    case CombatEventType.InstakillFail: {
      const instakillFailCombatEvent: CombatInstakillFailEvent =
        combatEvent as CombatInstakillFailEvent;
      const combatantName: string = getCombatantName({
        monsterName: instakillFailCombatEvent.target.monsterName,
        username: instakillFailCombatEvent.target.username,
      });
      const trims: CreateLabelOptionsTextTrim[] = [];
      if (typeof instakillFailCombatEvent.target.username !== "undefined") {
        trims.push({
          index: 0,
          length: combatantName.length,
        });
      }
      return {
        trims,
        value: `The light passes over ${combatantName}.`,
      };
    }
    case CombatEventType.InstakillFinish: {
      const instakillFinishCombatEvent: CombatInstakillFinishEvent =
        combatEvent as CombatInstakillFinishEvent;
      const combatantName: string = getCombatantName({
        monsterName: instakillFinishCombatEvent.target.monsterName,
        username: instakillFinishCombatEvent.target.username,
      });
      const trims: CreateLabelOptionsTextTrim[] = [];
      if (typeof instakillFinishCombatEvent.target.username !== "undefined") {
        trims.push({
          index: 0,
          length: combatantName.length,
        });
      }
      return {
        trims,
        value: `${combatantName} is drawn into the light.`,
      };
    }
    case CombatEventType.InventoryFull: {
      const inventoryFullEvent: CombatInventoryFullEvent =
        combatEvent as CombatInventoryFullEvent;
      let value: string = "...but ";
      const trims: CreateLabelOptionsTextTrim[] = [
        {
          index: value.length,
          length: inventoryFullEvent.username.length,
        },
      ];
      value += `${inventoryFullEvent.username} has no space for ${
        getDefinable(Item, inventoryFullEvent.itemID).name
      }.`;
      return {
        trims,
        value,
      };
    }
    case CombatEventType.LearnAbility: {
      const learnAbilityEvent: CombatLearnAbilityEvent =
        combatEvent as CombatLearnAbilityEvent;
      const ability: Ability = getDefinable(
        Ability,
        learnAbilityEvent.abilityID,
      );
      return {
        trims: [
          {
            index: 0,
            length: learnAbilityEvent.username.length,
          },
        ],
        value: `${learnAbilityEvent.username} learns ${ability.name}.`,
      };
    }
    case CombatEventType.LevelUp: {
      const levelUpEvent: CombatLevelUpEvent =
        combatEvent as CombatLevelUpEvent;
      if (levelUpEvent.amount > 1) {
        return {
          trims: [
            {
              index: 0,
              length: levelUpEvent.username.length,
            },
          ],
          value: `${levelUpEvent.username} levels up ${getFormattedInteger(
            levelUpEvent.amount,
          )} times!`,
        };
      }
      return {
        trims: [
          {
            index: 0,
            length: levelUpEvent.username.length,
          },
        ],
        value: `${levelUpEvent.username} levels up!`,
      };
    }
    case CombatEventType.MilestoneReset: {
      const milestoneResetEvent: CombatMilestoneResetEvent =
        combatEvent as CombatMilestoneResetEvent;
      return {
        trims: [
          {
            index: 0,
            length: milestoneResetEvent.username.length,
          },
        ],
        value: `${milestoneResetEvent.username}'s milestone choices are reset.`,
      };
    }
    case CombatEventType.MilestoneResetFailure: {
      const milestoneResetFailureEvent: CombatMilestoneResetFailureEvent =
        combatEvent as CombatMilestoneResetFailureEvent;
      let value: string = "...but ";
      const trims: CreateLabelOptionsTextTrim[] = [];
      trims.push({
        index: value.length,
        length: milestoneResetFailureEvent.username.length,
      });
      value += `${milestoneResetFailureEvent.username} has no milestone choices to reset.`;
      return {
        trims,
        value,
      };
    }
    case CombatEventType.Miss: {
      return { value: "...but it misses." };
    }
    case CombatEventType.NewLevel: {
      const newLevelEvent: CombatNewLevelEvent =
        combatEvent as CombatNewLevelEvent;
      return {
        trims: [
          {
            index: 0,
            length: newLevelEvent.username.length,
          },
        ],
        value: `${newLevelEvent.username} is now level ${getFormattedInteger(
          newLevelEvent.level,
        )}.`,
      };
    }
    case CombatEventType.Obtain: {
      const obtainCombatEvent: CombatObtainEvent =
        combatEvent as CombatObtainEvent;
      return {
        trims: [
          {
            index: 0,
            length: obtainCombatEvent.username.length,
          },
        ],
        value: `${obtainCombatEvent.username} gets ${
          getDefinable(Item, obtainCombatEvent.itemID).name
        }!`,
      };
    }
    case CombatEventType.PoisonEnd: {
      const poisonEndCombatEvent: CombatPoisonEndEvent =
        combatEvent as CombatPoisonEndEvent;
      let value: string = "";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const colors: CreateLabelOptionsTextColor[] = [];
      const combatantName: string = getCombatantName({
        monsterName: poisonEndCombatEvent.target.monsterName,
        username: poisonEndCombatEvent.target.username,
      });
      if (typeof poisonEndCombatEvent.target.username !== "undefined") {
        trims.push({
          index: 0,
          length: combatantName.length,
        });
      }
      value += `${combatantName} is `;
      const verb: string = "cured";
      colors.push({
        color: positiveColor,
        index: value.length,
        length: verb.length,
      });
      value += `${verb}.`;
      return {
        colors,
        trims,
        value,
      };
    }
    case CombatEventType.PoisonEndFailure: {
      const poisonEndFailureCombatEvent: CombatPoisonEndFailureEvent =
        combatEvent as CombatPoisonEndFailureEvent;
      let value: string = "...but ";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const combatantName: string = getCombatantName({
        monsterName: poisonEndFailureCombatEvent.target.monsterName,
        username: poisonEndFailureCombatEvent.target.username,
      });
      if (typeof poisonEndFailureCombatEvent.target.username !== "undefined") {
        trims.push({
          index: value.length,
          length: combatantName.length,
        });
      }
      value += `${combatantName} is not poisoned.`;
      return {
        trims,
        value,
      };
    }
    case CombatEventType.PoisonStart: {
      const poisonStartCombatEvent: CombatPoisonStartEvent =
        combatEvent as CombatPoisonStartEvent;
      let value: string = "";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const colors: CreateLabelOptionsTextColor[] = [];
      const combatantName: string = getCombatantName({
        monsterName: poisonStartCombatEvent.target.monsterName,
        username: poisonStartCombatEvent.target.username,
      });
      trims.push({
        index: 0,
        length: combatantName.length,
      });
      value += `${combatantName} begins to `;
      const verb: string = "sicken";
      colors.push({
        color: negativeColor,
        index: value.length,
        length: verb.length,
      });
      value += `${verb}.`;
      return {
        colors,
        trims,
        value,
      };
    }
    case CombatEventType.Rejuvenate: {
      const rejuvenateEvent: CombatRejuvenateEvent =
        combatEvent as CombatRejuvenateEvent;
      let value: string = "";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const colors: CreateLabelOptionsTextColor[] = [];
      const combatantName: string = getCombatantName({
        monsterName: rejuvenateEvent.target.monsterName,
        username: rejuvenateEvent.target.username,
      });
      if (typeof rejuvenateEvent.target.username !== "undefined") {
        trims.push({
          index: 0,
          length: combatantName.length,
        });
      }
      value += `${combatantName} recovers `;
      const amount: string = getFormattedInteger(rejuvenateEvent.amount);
      colors.push({
        color: positiveColor,
        index: value.length,
        length: amount.length,
      });
      value += `${amount} MP.`;
      return {
        colors,
        trims,
        value,
      };
    }
    case CombatEventType.RejuvenateFailure: {
      const friendlyTargetFailureCombatEvent: CombatFriendlyTargetFailureEvent =
        combatEvent as CombatFriendlyTargetFailureEvent;
      const combatantName: string = getCombatantName({
        monsterName: friendlyTargetFailureCombatEvent.target.monsterName,
        username: friendlyTargetFailureCombatEvent.target.username,
      });
      let value: string = "...but ";
      const trims: CreateLabelOptionsTextTrim[] = [];
      if (
        typeof friendlyTargetFailureCombatEvent.target.username !== "undefined"
      ) {
        trims.push({
          index: value.length,
          length: combatantName.length,
        });
      }
      value += `${combatantName} does not use MP.`;
      return {
        trims,
        value,
      };
    }
    case CombatEventType.Renew: {
      const renewCombatEvent: CombatRenewEvent =
        combatEvent as CombatRenewEvent;
      let value: string = `${renewCombatEvent.username} begins to `;
      const colors: CreateLabelOptionsTextColor[] = [];
      const trims: CreateLabelOptionsTextTrim[] = [
        {
          index: 0,
          length: renewCombatEvent.username.length,
        },
      ];
      const verb: string = "renew";
      colors.push({
        color: positiveColor,
        index: value.length,
        length: verb.length,
      });
      value += `${verb}.`;
      return {
        colors,
        trims,
        value,
      };
    }
    case CombatEventType.Revive: {
      const reviveCombatEvent: CombatReviveEvent =
        combatEvent as CombatReviveEvent;
      let value: string = "";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const colors: CreateLabelOptionsTextColor[] = [];
      const combatantName: string = getCombatantName({
        monsterName: reviveCombatEvent.target.monsterName,
        username: reviveCombatEvent.target.username,
      });
      if (typeof reviveCombatEvent.target.username !== "undefined") {
        trims.push({
          index: 0,
          length: combatantName.length,
        });
      }
      const verb: string = "revived";
      value += `${combatantName} is ${verb}`;
      colors.push({
        color: positiveColor,
        index: value.length,
        length: verb.length,
      });
      value += ".";
      return {
        colors,
        trims,
        value,
      };
    }
    case CombatEventType.ReviveFailure: {
      const reviveFailureCombatEvent: CombatReviveFailureEvent =
        combatEvent as CombatReviveFailureEvent;
      let value: string = "...but ";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const combatantName: string = getCombatantName({
        monsterName: reviveFailureCombatEvent.target.monsterName,
        username: reviveFailureCombatEvent.target.username,
      });
      if (typeof reviveFailureCombatEvent.target.username !== "undefined") {
        trims.push({
          index: value.length,
          length: combatantName.length,
        });
      }
      value += `${combatantName} is already alive.`;
      return {
        trims,
        value,
      };
    }
    case CombatEventType.SoftenEnd: {
      const softenEndCombatEvent: CombatSoftenEndEvent =
        combatEvent as CombatSoftenEndEvent;
      let value: string = "";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const colors: CreateLabelOptionsTextColor[] = [];
      const combatantName: string = getCombatantName({
        monsterName: softenEndCombatEvent.target.monsterName,
        username: softenEndCombatEvent.target.username,
      });
      trims.push({
        index: 0,
        length: combatantName.length,
      });
      value += `${combatantName} is `;
      const adjective: string = "unsoftened";
      colors.push({
        color: positiveColor,
        index: value.length,
        length: adjective.length,
      });
      value += `${adjective}.`;
      return {
        colors,
        trims,
        value,
      };
    }
    case CombatEventType.SoftenStart: {
      const softenStartCombatEvent: CombatSoftenStartEvent =
        combatEvent as CombatSoftenStartEvent;
      let value: string = "";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const colors: CreateLabelOptionsTextColor[] = [];
      const combatantName: string = getCombatantName({
        monsterName: softenStartCombatEvent.target.monsterName,
        username: softenStartCombatEvent.target.username,
      });
      trims.push({
        index: 0,
        length: combatantName.length,
      });
      value += `${combatantName} is `;
      const adjective: string = "softened";
      colors.push({
        color: negativeColor,
        index: value.length,
        length: adjective.length,
      });
      value += `${adjective}.`;
      return {
        colors,
        trims,
        value,
      };
    }
    case CombatEventType.SoftenStartFailure: {
      const softenStartFailureCombatEvent: CombatSoftenStartFailureEvent =
        combatEvent as CombatSoftenStartFailureEvent;
      let value: string = "...but ";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const combatantName: string = getCombatantName({
        monsterName: softenStartFailureCombatEvent.target.monsterName,
        username: softenStartFailureCombatEvent.target.username,
      });
      if (
        typeof softenStartFailureCombatEvent.target.username !== "undefined"
      ) {
        trims.push({
          index: value.length,
          length: combatantName.length,
        });
      }
      value += `${combatantName} is already softened.`;
      return {
        trims,
        value,
      };
    }
    case CombatEventType.TeleportFailure: {
      const teleportFailureEvent: CombatTeleportFailureEvent =
        combatEvent as CombatTeleportFailureEvent;
      let value: string = "...but ";
      const trims: CreateLabelOptionsTextTrim[] = [];
      trims.push({
        index: value.length,
        length: teleportFailureEvent.username.length,
      });
      value += `A party member has not visited your last town yet.`;
      return {
        trims,
        value,
      };
    }
    case CombatEventType.UseAbility: {
      const useAbilityCombatEvent: CombatUseAbilityEvent =
        combatEvent as CombatUseAbilityEvent;
      let value: string = "";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const casterName: string = getCombatantName({
        monsterName: useAbilityCombatEvent.caster.monsterName,
        username: useAbilityCombatEvent.caster.username,
      });
      const ability: Ability = getDefinable(
        Ability,
        useAbilityCombatEvent.abilityID,
      );
      value += `${casterName} uses ${ability.name}`;
      if (typeof useAbilityCombatEvent.caster.username !== "undefined") {
        trims.push({
          index: 0,
          length: casterName.length,
        });
      }
      if (typeof useAbilityCombatEvent.target !== "undefined") {
        const targetName: string = getCombatantName({
          monsterName: useAbilityCombatEvent.target.monsterName,
          username: useAbilityCombatEvent.target.username,
        });
        value += " on ";
        if (typeof useAbilityCombatEvent.target.username !== "undefined") {
          trims.push({
            index: value.length,
            length: targetName.length,
          });
        }
        value += targetName;
      }
      value += ".";
      return {
        trims,
        value,
      };
    }
    case CombatEventType.UseItem: {
      const useItemCombatEvent: CombatUseItemEvent =
        combatEvent as CombatUseItemEvent;
      let value: string = "";
      const trims: CreateLabelOptionsTextTrim[] = [];
      const casterName: string = getCombatantName({
        monsterName: useItemCombatEvent.caster.monsterName,
        username: useItemCombatEvent.caster.username,
      });
      const item: Item = getDefinable(Item, useItemCombatEvent.itemID);
      value += `${casterName} uses ${item.name}`;
      if (typeof useItemCombatEvent.caster.username !== "undefined") {
        trims.push({
          index: 0,
          length: casterName.length,
        });
      }
      if (typeof useItemCombatEvent.target !== "undefined") {
        const targetName: string = getCombatantName({
          monsterName: useItemCombatEvent.target.monsterName,
          username: useItemCombatEvent.target.username,
        });
        value += " on ";
        if (typeof useItemCombatEvent.target.username !== "undefined") {
          trims.push({
            index: value.length,
            length: targetName.length,
          });
        }
        value += targetName;
      }
      value += ".";
      return {
        trims,
        value,
      };
    }
  }
};

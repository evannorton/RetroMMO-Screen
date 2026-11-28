import { Bank } from "../classes/Bank";
import { Chest } from "../classes/Chest";
import { Constants, Direction } from "retrommo-types";
import { Enterable } from "../classes/Enterable";
import { NPC } from "../classes/NPC";
import { NPCInstance } from "../classes/NPCInstance";
import { Piano } from "../classes/Piano";
import { Readable } from "../classes/Readable";
import { State, createEntity, createSprite } from "pixel-pigeon";
import { WorldStateSchema, state } from "../state";
import { bankToggleDuration, chestOpenDuration } from "../constants";
import { getConstants } from "./getConstants";
import { getDefinable } from "definables";
import { getNPCIndicatorImagePath } from "./getNPCIndicatorImagePath";
import { getWorldDownsampleScale } from "./getWorldDownsampleScale";
import { getWorldState } from "./state/getWorldState";
import { hasOpenedChest } from "./hasOpenedChest";

export const processEntitiesInitialPositions = (): void => {
  const constants: Constants = getConstants();
  for (const position of state.values.initialBankTilePositions) {
    const bank: Bank = getDefinable(Bank, position.bankID);
    const fieldValues: Map<string, unknown> = new Map();
    fieldValues.set("bankID", bank.id);
    createEntity({
      fieldValues,
      height: constants["tile-size"],
      layerID: "banks",
      levelID: position.levelID,
      position: {
        x: position.position.x * constants["tile-size"],
        y: position.position.y * constants["tile-size"],
      },
      sprites: [
        {
          condition: (): boolean => state.values.worldState !== null,
          spriteID: createSprite({
            animationID: (): string => {
              if (bank.isOpen) {
                if (bank.hasToggledAt()) {
                  return "opening";
                }
                return "opened";
              }
              if (bank.hasToggledAt()) {
                return "closing";
              }
              return "closed";
            },
            animations: [
              {
                frames: [
                  {
                    height: constants["tile-size"],
                    sourceHeight: constants["tile-size"],
                    sourceWidth: constants["tile-size"],
                    sourceX: 0,
                    sourceY: 0,
                    width: constants["tile-size"],
                  },
                ],
                id: "closed",
              },
              {
                frames: [
                  {
                    height: constants["tile-size"],
                    sourceHeight: constants["tile-size"],
                    sourceWidth: constants["tile-size"],
                    sourceX: constants["tile-size"] * 3,
                    sourceY: 0,
                    width: constants["tile-size"],
                  },
                ],
                id: "opened",
              },
              {
                frames: [
                  {
                    duration: bankToggleDuration,
                    height: constants["tile-size"],
                    sourceHeight: constants["tile-size"],
                    sourceWidth: constants["tile-size"],
                    sourceX: constants["tile-size"] * 2,
                    sourceY: 0,
                    width: constants["tile-size"],
                  },
                  {
                    duration: bankToggleDuration,
                    height: constants["tile-size"],
                    sourceHeight: constants["tile-size"],
                    sourceWidth: constants["tile-size"],
                    sourceX: constants["tile-size"],
                    sourceY: 0,
                    width: constants["tile-size"],
                  },
                  {
                    height: constants["tile-size"],
                    sourceHeight: constants["tile-size"],
                    sourceWidth: constants["tile-size"],
                    sourceX: 0,
                    sourceY: 0,
                    width: constants["tile-size"],
                  },
                ],
                id: "closing",
              },
              {
                frames: [
                  {
                    duration: bankToggleDuration,
                    height: constants["tile-size"],
                    sourceHeight: constants["tile-size"],
                    sourceWidth: constants["tile-size"],
                    sourceX: constants["tile-size"],
                    sourceY: 0,
                    width: constants["tile-size"],
                  },
                  {
                    duration: bankToggleDuration,
                    height: constants["tile-size"],
                    sourceHeight: constants["tile-size"],
                    sourceWidth: constants["tile-size"],
                    sourceX: constants["tile-size"] * 2,
                    sourceY: 0,
                    width: constants["tile-size"],
                  },
                  {
                    height: constants["tile-size"],
                    sourceHeight: constants["tile-size"],
                    sourceWidth: constants["tile-size"],
                    sourceX: constants["tile-size"] * 3,
                    sourceY: 0,
                    width: constants["tile-size"],
                  },
                ],
                id: "opening",
              },
            ],
            downsampleScale: getWorldDownsampleScale,
            imagePath: bank.imagePath,
          }),
        },
      ],
      type: "bank",
      width: constants["tile-size"],
    });
  }
  for (const position of state.values.initialChestTilePositions) {
    const chest: Chest = getDefinable(Chest, position.chestID);
    const fieldValues: Map<string, unknown> = new Map();
    fieldValues.set("chestID", chest.id);
    createEntity({
      fieldValues,
      height: constants["tile-size"],
      layerID: "chests",
      levelID: position.levelID,
      position: {
        x: position.position.x * constants["tile-size"],
        y: position.position.y * constants["tile-size"],
      },
      sprites: [
        {
          condition: (): boolean => state.values.worldState !== null,
          spriteID: createSprite({
            animationID: (): string => {
              if (hasOpenedChest(chest.id)) {
                if (chest.hasOpenedAt()) {
                  return "opening";
                }
                return "opened";
              }
              return "closed";
            },
            animations: [
              {
                frames: [
                  {
                    height: constants["tile-size"],
                    sourceHeight: constants["tile-size"],
                    sourceWidth: constants["tile-size"],
                    sourceX: 0,
                    sourceY: 0,
                    width: constants["tile-size"],
                  },
                ],
                id: "closed",
              },
              {
                frames: [
                  {
                    height: constants["tile-size"],
                    sourceHeight: constants["tile-size"],
                    sourceWidth: constants["tile-size"],
                    sourceX: constants["tile-size"] * 3,
                    sourceY: 0,
                    width: constants["tile-size"],
                  },
                ],
                id: "opened",
              },
              {
                frames: [
                  {
                    duration: chestOpenDuration,
                    height: constants["tile-size"],
                    sourceHeight: constants["tile-size"],
                    sourceWidth: constants["tile-size"],
                    sourceX: constants["tile-size"],
                    sourceY: 0,
                    width: constants["tile-size"],
                  },
                  {
                    duration: chestOpenDuration,
                    height: constants["tile-size"],
                    sourceHeight: constants["tile-size"],
                    sourceWidth: constants["tile-size"],
                    sourceX: constants["tile-size"] * 2,
                    sourceY: 0,
                    width: constants["tile-size"],
                  },
                  {
                    height: constants["tile-size"],
                    sourceHeight: constants["tile-size"],
                    sourceWidth: constants["tile-size"],
                    sourceX: constants["tile-size"] * 3,
                    sourceY: 0,
                    width: constants["tile-size"],
                  },
                ],
                id: "opening",
              },
            ],
            downsampleScale: getWorldDownsampleScale,
            imagePath: chest.mapImagePath,
          }),
        },
      ],
      type: "chest",
      width: constants["tile-size"],
    });
  }
  for (const position of state.values.initialEnterableTilePositions) {
    const enterable: Enterable = getDefinable(Enterable, position.enterableID);
    const fieldValues: Map<string, unknown> = new Map();
    fieldValues.set("enterableID", enterable.id);
    createEntity({
      fieldValues,
      height: constants["tile-size"],
      layerID: "enterables",
      levelID: position.levelID,
      position: {
        x: position.position.x * constants["tile-size"],
        y: position.position.y * constants["tile-size"],
      },
      sprites: [],
      type: "enterable",
      width: constants["tile-size"],
    });
  }
  for (const position of state.values.initialNPCExtenderPositions) {
    createEntity({
      height: constants["tile-size"],
      layerID: "npc-extenders",
      levelID: position.levelID,
      position: {
        x: position.position.x * constants["tile-size"],
        y: position.position.y * constants["tile-size"],
      },
      sprites: [],
      type: "npc-extender",
      width: constants["tile-size"],
    });
  }
  for (const position of state.values.initialNPCTilePositions) {
    const npcInstance: NPCInstance = getDefinable(
      NPCInstance,
      position.npcInstanceID,
    );
    npcInstance.position = position.position;
    const npc: NPC = npcInstance.npc;
    const fieldValues: Map<string, unknown> = new Map();
    fieldValues.set("npcInstanceID", npcInstance.id);
    fieldValues.set("npcID", npc.id);
    npcInstance.entityID = createEntity({
      fieldValues,
      height: constants["tile-size"],
      layerID: "npcs",
      levelID: position.levelID,
      position: {
        x: npcInstance.position.x * constants["tile-size"],
        y: npcInstance.position.y * constants["tile-size"],
      },
      sprites: [
        {
          condition: (): boolean => state.values.worldState !== null,
          spriteID: createSprite({
            animationID: (): string => {
              switch (npcInstance.direction) {
                case Direction.Down:
                  return "IdleDown";
                case Direction.Left:
                  return "IdleLeft";
                case Direction.Right:
                  return "IdleRight";
                case Direction.Up:
                  return "IdleUp";
              }
            },
            animations: [
              {
                frames: [
                  {
                    height: constants["tile-size"],
                    sourceHeight: constants["tile-size"],
                    sourceWidth: constants["tile-size"],
                    sourceX: 0,
                    sourceY: 0,
                    width: constants["tile-size"],
                  },
                ],
                id: "IdleDown",
              },
              {
                frames: [
                  {
                    height: constants["tile-size"],
                    sourceHeight: constants["tile-size"],
                    sourceWidth: constants["tile-size"],
                    sourceX: 0,
                    sourceY: constants["tile-size"],
                    width: constants["tile-size"],
                  },
                ],
                id: "IdleLeft",
              },
              {
                frames: [
                  {
                    height: constants["tile-size"],
                    sourceHeight: constants["tile-size"],
                    sourceWidth: constants["tile-size"],
                    sourceX: 0,
                    sourceY: constants["tile-size"] * 2,
                    width: constants["tile-size"],
                  },
                ],
                id: "IdleRight",
              },
              {
                frames: [
                  {
                    height: constants["tile-size"],
                    sourceHeight: constants["tile-size"],
                    sourceWidth: constants["tile-size"],
                    sourceX: 0,
                    sourceY: constants["tile-size"] * 3,
                    width: constants["tile-size"],
                  },
                ],
                id: "IdleUp",
              },
            ],
            downsampleScale: (): number => {
              const worldState: State<WorldStateSchema> = getWorldState();
              if (worldState.values.queuedBattle !== null) {
                if (
                  npc.hasEncounter() &&
                  worldState.values.queuedBattle.update.encounterID === npc.id
                ) {
                  return 1;
                }
              }
              return getWorldDownsampleScale();
            },
            imagePath: npc.actorImagePath,
          }),
        },
      ],
      type: "npc",
      width: constants["tile-size"],
    });
    npcInstance.indicatorEntityID = createEntity({
      height: constants["tile-size"],
      layerID: "npc-indicators",
      levelID: position.levelID,
      position: {
        x: npcInstance.position.x * constants["tile-size"],
        y:
          npcInstance.position.y * constants["tile-size"] -
          constants["tile-size"],
      },
      sprites: [
        {
          condition: (): boolean =>
            state.values.worldState !== null &&
            state.values.worldState.values.queuedBattle === null,
          spriteID: createSprite({
            animationID: "default",
            animations: [
              {
                frames: [
                  {
                    height: constants["tile-size"],
                    sourceHeight: constants["tile-size"],
                    sourceWidth: constants["tile-size"],
                    sourceX: 0,
                    sourceY: 0,
                    width: constants["tile-size"],
                  },
                ],
                id: "default",
              },
            ],
            imagePath: (): string => getNPCIndicatorImagePath(npc.id),
          }),
        },
      ],
      width: constants["tile-size"],
    });
  }
  for (const position of state.values.initialPianoTilePositions) {
    const piano: Piano = getDefinable(Piano, position.pianoID);
    const fieldValues: Map<string, unknown> = new Map();
    fieldValues.set("pianoID", piano.id);
    createEntity({
      fieldValues,
      height: constants["tile-size"],
      layerID: "pianos",
      levelID: position.levelID,
      position: {
        x: position.position.x * constants["tile-size"],
        y: position.position.y * constants["tile-size"],
      },
      type: "piano",
      width: constants["tile-size"],
    });
  }
  for (const position of state.values.initialReadableTilePositions) {
    const readable: Readable = getDefinable(Readable, position.readableID);
    const fieldValues: Map<string, unknown> = new Map();
    fieldValues.set("readableID", readable.id);
    createEntity({
      fieldValues,
      height: constants["tile-size"],
      layerID: "readables",
      levelID: position.levelID,
      position: {
        x: position.position.x * constants["tile-size"],
        y: position.position.y * constants["tile-size"],
      },
      sprites: [],
      type: "readable",
      width: constants["tile-size"],
    });
  }
};

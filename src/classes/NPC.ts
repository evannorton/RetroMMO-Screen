import { Definable, getDefinable } from "definables";
import { NPCDefinition } from "retrommo-types";
import { QuestExchanger } from "./QuestExchanger";
import { Shop } from "./Shop";

export interface NPCOptions {
  readonly definition: NPCDefinition;
  readonly id: string;
}
export class NPC extends Definable {
  private readonly _actorImagePath: string;
  private readonly _dialogue?: string;
  private readonly _encounterID?: string;
  private readonly _innCost?: number;
  private readonly _name: string;
  private readonly _questExchangerID?: string;
  private readonly _shopID?: string;
  public constructor(options: NPCOptions) {
    super(options.id);
    this._actorImagePath = options.definition.actorImagePath;
    this._dialogue = options.definition.dialogue;
    this._encounterID = options.definition.encounterID;
    this._innCost = options.definition.innCost;
    this._name = options.definition.name;
    this._questExchangerID = options.definition.questExchangerID;
    this._shopID = options.definition.shopID;
  }

  public get actorImagePath(): string {
    return this._actorImagePath;
  }

  public get dialogue(): string {
    if (this._dialogue !== undefined) {
      return this._dialogue;
    }
    throw new Error(this.getAccessorErrorMessage("dialogue"));
  }

  public get innCost(): number {
    if (typeof this._innCost !== "undefined") {
      return this._innCost;
    }
    throw new Error(this.getAccessorErrorMessage("innCost"));
  }

  public get name(): string {
    return this._name;
  }

  public get questExchanger(): QuestExchanger {
    if (typeof this._questExchangerID !== "undefined") {
      return getDefinable(QuestExchanger, this._questExchangerID);
    }
    throw new Error(this.getAccessorErrorMessage("questExchanger"));
  }

  public get shop(): Shop {
    if (typeof this._shopID !== "undefined") {
      return getDefinable(Shop, this._shopID);
    }
    throw new Error(this.getAccessorErrorMessage("shop"));
  }

  public hasDialogue(): boolean {
    return typeof this._dialogue !== "undefined";
  }

  public hasInnCost(): boolean {
    return typeof this._innCost !== "undefined";
  }

  public hasQuestExchanger(): boolean {
    return typeof this._questExchangerID !== "undefined";
  }

  public hasShop(): boolean {
    return typeof this._shopID !== "undefined";
  }

  public hasEncounter(): boolean {
    return typeof this._encounterID !== "undefined";
  }
}

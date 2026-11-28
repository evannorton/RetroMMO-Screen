import { Definable, getDefinable } from "definables";
import { Direction, NPCInstanceDefinition } from "retrommo-types";
import { NPC } from "./NPC";
import { TilePosition } from "../types/TilePosition";

export interface NPCInstanceOptions {
  readonly definition: NPCInstanceDefinition;
  readonly id: string;
}

export class NPCInstance extends Definable {
  private _direction: Direction;
  private _entityID: string | null = null;
  private _indicatorEntityID: string | null = null;
  private readonly _npcID: string;
  private _position: TilePosition | null = null;

  public constructor(options: NPCInstanceOptions) {
    super(options.id);
    this._direction = options.definition.startDirection;
    this._npcID = options.definition.npcID;
  }

  public get direction(): Direction {
    return this._direction;
  }

  public get entityID(): string {
    if (this._entityID !== null) {
      return this._entityID;
    }
    throw new Error(this.getAccessorErrorMessage("entityID"));
  }

  public get indicatorEntityID(): string {
    if (this._indicatorEntityID !== null) {
      return this._indicatorEntityID;
    }
    throw new Error(this.getAccessorErrorMessage("indicatorEntityID"));
  }

  public get npc(): NPC {
    return getDefinable(NPC, this._npcID);
  }

  public get npcID(): string {
    return this._npcID;
  }

  public get position(): TilePosition {
    if (this._position !== null) {
      return this._position;
    }
    throw new Error(this.getAccessorErrorMessage("position"));
  }

  public set direction(direction: Direction) {
    this._direction = direction;
  }

  public set entityID(entityID: string) {
    this._entityID = entityID;
  }

  public set indicatorEntityID(indicatorEntityID: string) {
    this._indicatorEntityID = indicatorEntityID;
  }

  public set position(position: TilePosition) {
    this._position = position;
  }
}

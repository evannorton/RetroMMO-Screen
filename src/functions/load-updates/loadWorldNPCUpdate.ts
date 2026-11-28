import { NPCInstance } from "../../classes/NPCInstance";
import { WorldNPCUpdate } from "retrommo-types";
import { getDefinable } from "definables";

export const loadWorldNPCUpdate = (worldNPCUpdate: WorldNPCUpdate): void => {
  const npcInstance: NPCInstance = getDefinable(
    NPCInstance,
    worldNPCUpdate.npcInstanceID,
  );
  npcInstance.direction = worldNPCUpdate.direction;
};

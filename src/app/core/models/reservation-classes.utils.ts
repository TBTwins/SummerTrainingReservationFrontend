
import { GroupedHalls,Hall } from '../models/reservation-classes';

export function groupHallsByBuilding(hallsList: Hall[]): GroupedHalls[] {
  const map = new Map<string, GroupedHalls>();

  for (const hall of hallsList) {
    if (!map.has(hall.buildingId)) {
      map.set(hall.buildingId, {
        buildingName: hall.buildingName,
        halls: [hall.hallName],
      });
    } else {
      map.get(hall.buildingId)!.halls.push(hall.hallName);
    }
  }

  return Array.from(map.values());
}
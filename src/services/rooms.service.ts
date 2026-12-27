import { roomsRepository } from "@/repositories/rooms.repository";
import type { PublicRoom, Room, RoomCategorySummary } from "@/types/room";

function toPublicRoom(room: Room): PublicRoom {
  const { isSpecificationsVerified, ...publicFields } = room;
  void isSpecificationsVerified;
  return publicFields;
}

export class RoomsService {
  /**
   * Returns only rooms whose specifications, rates, and details are verified.
   */
  async getVerifiedPublicRooms(): Promise<PublicRoom[]> {
    const allRooms = await roomsRepository.getAllRooms();
    return allRooms.filter((room) => room.isSpecificationsVerified).map(toPublicRoom);
  }

  /**
   * Returns confirmed room category names and physical inventory counts
   * without implying pricing, bookability, or live availability.
   */
  async getConfirmedCategorySummaries(): Promise<RoomCategorySummary[]> {
    return roomsRepository.getCategorySummaries();
  }

  async getVerifiedRoomDetails(idOrSlug: string): Promise<PublicRoom | null> {
    const byId = await roomsRepository.getRoomById(idOrSlug);
    const room = byId ?? (await roomsRepository.getRoomBySlug(idOrSlug));
    if (!room || !room.isSpecificationsVerified) {
      return null;
    }
    return toPublicRoom(room);
  }
}

export const roomsService = new RoomsService();

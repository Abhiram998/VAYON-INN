import { roomsRepository } from "@/repositories/rooms.repository";
import type { PublicRoom, Room } from "@/types/room";

function toPublicRoom(room: Room): PublicRoom {
  const { isVerified, ...publicFields } = room;
  void isVerified;
  return publicFields;
}

export class RoomsService {
  /**
   * Returns only client-verified rooms stripped of internal status flags.
   */
  async getVerifiedPublicRooms(): Promise<PublicRoom[]> {
    const allRooms = await roomsRepository.getAllRooms();
    return allRooms.filter((room) => room.isVerified).map(toPublicRoom);
  }

  /**
   * Retrieves a specific verified room by id or slug.
   */
  async getVerifiedRoomDetails(idOrSlug: string): Promise<PublicRoom | null> {
    const byId = await roomsRepository.getRoomById(idOrSlug);
    const room = byId ?? (await roomsRepository.getRoomBySlug(idOrSlug));
    if (!room || !room.isVerified) {
      return null;
    }
    return toPublicRoom(room);
  }
}

export const roomsService = new RoomsService();

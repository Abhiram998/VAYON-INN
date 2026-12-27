import { rooms as canonicalRooms } from "@/data/rooms";
import type { Room } from "@/types/room";

export class RoomsRepository {
  /**
   * Returns all rooms from the canonical room catalog.
   */
  async getAllRooms(): Promise<Room[]> {
    return canonicalRooms;
  }

  /**
   * Returns a room by its stable identifier.
   */
  async getRoomById(id: string): Promise<Room | null> {
    return canonicalRooms.find((room) => room.id === id) ?? null;
  }

  /**
   * Returns a room by its stable URL slug.
   */
  async getRoomBySlug(slug: string): Promise<Room | null> {
    return canonicalRooms.find((room) => room.slug === slug) ?? null;
  }
}

export const roomsRepository = new RoomsRepository();

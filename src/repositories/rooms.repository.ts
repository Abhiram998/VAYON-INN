import { rooms as canonicalRooms, getRoomCategorySummaries } from "@/data/rooms";
import type { Room, RoomCategorySummary } from "@/types/room";

export class RoomsRepository {
  async getAllRooms(): Promise<Room[]> {
    return canonicalRooms;
  }

  async getRoomById(id: string): Promise<Room | null> {
    return canonicalRooms.find((room) => room.id === id) ?? null;
  }

  async getRoomBySlug(slug: string): Promise<Room | null> {
    return canonicalRooms.find((room) => room.slug === slug) ?? null;
  }

  async getCategorySummaries(): Promise<RoomCategorySummary[]> {
    return getRoomCategorySummaries();
  }
}

export const roomsRepository = new RoomsRepository();

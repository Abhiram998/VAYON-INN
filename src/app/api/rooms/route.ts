import { NextResponse } from "next/server";
import { roomsService } from "@/services/rooms.service";
import { hotelConfig } from "@/data/hotel";
import { TOTAL_PHYSICAL_ROOMS, TOTAL_ROOM_CATEGORIES } from "@/data/rooms";

export async function GET() {
  try {
    const [verifiedRooms, categories] = await Promise.all([
      roomsService.getVerifiedPublicRooms(),
      roomsService.getConfirmedCategorySummaries(),
    ]);

    if (verifiedRooms.length === 0) {
      return NextResponse.json(
        {
          status: "unavailable",
          code: "ROOM_CATALOG_UNVERIFIED",
          message:
            "Confirmed room categories and physical inventory are listed below; verified specifications, pricing, and live booking availability are not yet available.",
          bookingStatus: hotelConfig.booking.status,
          totalCategories: TOTAL_ROOM_CATEGORIES,
          totalPhysicalRooms: TOTAL_PHYSICAL_ROOMS,
          categories,
          rooms: [],
        },
        {
          status: 503,
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    return NextResponse.json(
      {
        status: "catalog_only",
        bookingStatus: hotelConfig.booking.status,
        pricingAvailable: false,
        liveAvailabilityAvailable: false,
        message:
          "Confirmed room catalog specifications and physical inventory. Live rates and availability are not yet published online; contact the hotel directly for enquiries.",
        totalCategories: TOTAL_ROOM_CATEGORIES,
        totalPhysicalRooms: TOTAL_PHYSICAL_ROOMS,
        categories,
        rooms: verifiedRooms,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      }
    );
  } catch (error) {
    console.error(
      "Error fetching rooms:",
      error instanceof Error ? error.message : "Unknown error"
    );
    return NextResponse.json(
      {
        status: "error",
        code: "INTERNAL_SERVER_ERROR",
        message: "Internal Server Error",
      },
      { status: 500 }
    );
  }
}

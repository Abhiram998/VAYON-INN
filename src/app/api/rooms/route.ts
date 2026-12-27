import { NextResponse } from "next/server";
import { roomsService } from "@/services/rooms.service";

export async function GET() {
  try {
    const verifiedRooms = await roomsService.getVerifiedPublicRooms();

    if (verifiedRooms.length === 0) {
      return NextResponse.json(
        {
          status: "unavailable",
          code: "ROOM_CATALOG_UNVERIFIED",
          message: "Verified room catalog data is not yet available.",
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
        status: "ok",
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

"use client";

import { useId, useState } from "react";
import Link from "next/link";

export default function BookingWidget() {
  const checkInId = useId();
  const checkOutId = useId();
  const guestsId = useId();
  const roomsId = useId();

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [roomCount, setRoomCount] = useState("1");

  return (
    <div className="relative z-20 w-full px-margin-mobile mt-6 lg:mt-0 lg:absolute lg:bottom-0 lg:translate-y-1/2 lg:left-0 lg:right-0 lg:px-margin-desktop">
      <div className="max-w-[var(--spacing-container-max)] mx-auto bg-surface/90 backdrop-blur-2xl border border-outline-variant/30 shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-5 py-6 md:p-6 lg:p-8 rounded-sm">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-row lg:items-end gap-4 lg:gap-gutter"
          aria-label="Stay planning form"
        >
          <div className="w-full lg:w-1/4 min-w-0">
            <label
              htmlFor={checkInId}
              className="block font-label-caps text-label-caps text-on-surface-variant mb-2 uppercase"
            >
              Check-in
            </label>
            <div className="relative">
              <span
                className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-brand-gold/50 pointer-events-none"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                calendar_today
              </span>
              <input
                id={checkInId}
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full min-w-0 bg-transparent border-0 border-b border-outline-variant focus:border-brand-gold focus:ring-0 pl-10 py-3 text-body-md text-on-surface transition-colors cursor-pointer outline-none"
              />
            </div>
          </div>

          <div className="w-full lg:w-1/4 min-w-0">
            <label
              htmlFor={checkOutId}
              className="block font-label-caps text-label-caps text-on-surface-variant mb-2 uppercase"
            >
              Check-out
            </label>
            <div className="relative">
              <span
                className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-brand-gold/50 pointer-events-none"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                calendar_today
              </span>
              <input
                id={checkOutId}
                type="date"
                min={checkIn || undefined}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full min-w-0 bg-transparent border-0 border-b border-outline-variant focus:border-brand-gold focus:ring-0 pl-10 py-3 text-body-md text-on-surface transition-colors cursor-pointer outline-none"
              />
            </div>
          </div>

          <div className="w-full lg:w-1/4 flex gap-4 min-w-0">
            <div className="w-1/2 min-w-0">
              <label
                htmlFor={guestsId}
                className="block font-label-caps text-label-caps text-on-surface-variant mb-2 uppercase"
              >
                Guests
              </label>
              <select
                id={guestsId}
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full min-w-0 bg-transparent border-0 border-b border-outline-variant focus:border-brand-gold focus:ring-0 py-3 text-body-md text-on-surface transition-colors cursor-pointer appearance-none outline-none"
              >
                <option value="1">1 Adult</option>
                <option value="2">2 Adults</option>
                <option value="3">3 Adults</option>
                <option value="4">4 Adults</option>
              </select>
            </div>
            <div className="w-1/2 min-w-0">
              <label
                htmlFor={roomsId}
                className="block font-label-caps text-label-caps text-on-surface-variant mb-2 uppercase"
              >
                Rooms
              </label>
              <select
                id={roomsId}
                value={roomCount}
                onChange={(e) => setRoomCount(e.target.value)}
                className="w-full min-w-0 bg-transparent border-0 border-b border-outline-variant focus:border-brand-gold focus:ring-0 py-3 text-body-md text-on-surface transition-colors cursor-pointer appearance-none outline-none"
              >
                <option value="1">1 Room</option>
                <option value="2">2 Rooms</option>
                <option value="3">3 Rooms</option>
              </select>
            </div>
          </div>

          <div className="w-full lg:w-1/4 min-w-0 flex flex-col gap-2">
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="w-full bg-brand-gold/60 text-white px-4 py-4 font-label-caps text-label-caps uppercase tracking-widest cursor-not-allowed text-center"
            >
              Booking Coming Soon
            </button>
          </div>
        </form>
        <p className="mt-3 text-xs text-on-surface-variant text-center lg:text-left">
          Online reservations are not yet available.{" "}
          <Link href="/rooms" className="underline hover:text-brand-gold transition-colors">
            Explore our rooms
          </Link>{" "}
          in the meantime.
        </p>
      </div>
    </div>
  );
}

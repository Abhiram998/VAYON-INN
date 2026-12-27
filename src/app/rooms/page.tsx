import ScrollReveal from "@/components/ui/ScrollReveal";
import RoomCard from "@/components/ui/RoomCard";
import { rooms } from "@/data/rooms";

export default function RoomsPage() {
  return (
    <div className="w-full flex-grow flex flex-col pt-8 md:pt-16 pb-section-gap">
      {/* Page Header & Booking Widget */}
      <section className="w-full max-w-[var(--spacing-container-max)] mx-auto px-margin-mobile md:px-margin-desktop mb-16 md:mb-section-gap">
        <ScrollReveal className="mb-12 md:mb-24">
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-4">
            Our Suites & Rooms
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl font-light">
            Discover a sanctuary of modern minimalism and immaculate service. Each space is designed to provide unparalleled comfort and quiet luxury.
          </p>
        </ScrollReveal>

        {/* Glassmorphism Stay Planning Bar */}
        <ScrollReveal className="bg-surface/70 backdrop-blur-xl border border-outline-variant/30 rounded-lg p-6 md:p-8 shadow-sm relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row gap-6 lg:gap-gutter items-end">
            <div className="w-full">
              <label htmlFor="rooms-check-in" className="block font-label-caps text-label-caps uppercase text-on-surface-variant mb-2 tracking-widest">
                Check In
              </label>
              <div className="border-b border-outline-variant focus-within:border-brand-gold transition-colors flex items-center py-2">
                <span className="material-symbols-outlined text-brand-gold/50 mr-2" style={{ fontVariationSettings: "'FILL' 0" }} aria-hidden="true">calendar_today</span>
                <input
                  id="rooms-check-in"
                  type="date"
                  className="w-full bg-transparent border-none p-0 focus:ring-0 font-body-md text-body-md text-primary outline-none"
                />
              </div>
            </div>
            <div className="w-full">
              <label htmlFor="rooms-check-out" className="block font-label-caps text-label-caps uppercase text-on-surface-variant mb-2 tracking-widest">
                Check Out
              </label>
              <div className="border-b border-outline-variant focus-within:border-brand-gold transition-colors flex items-center py-2">
                <span className="material-symbols-outlined text-brand-gold/50 mr-2" style={{ fontVariationSettings: "'FILL' 0" }} aria-hidden="true">calendar_today</span>
                <input
                  id="rooms-check-out"
                  type="date"
                  className="w-full bg-transparent border-none p-0 focus:ring-0 font-body-md text-body-md text-primary outline-none"
                />
              </div>
            </div>
            <div className="w-full">
              <label htmlFor="rooms-guests" className="block font-label-caps text-label-caps uppercase text-on-surface-variant mb-2 tracking-widest">
                Guests
              </label>
              <div className="border-b border-outline-variant focus-within:border-brand-gold transition-colors flex items-center py-2">
                <span className="material-symbols-outlined text-brand-gold/50 mr-2" style={{ fontVariationSettings: "'FILL' 0" }} aria-hidden="true">person</span>
                <select
                  id="rooms-guests"
                  defaultValue="2"
                  className="w-full bg-transparent border-none p-0 focus:ring-0 font-body-md text-body-md text-primary appearance-none outline-none"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4+ Guests</option>
                </select>
              </div>
            </div>
            <div className="w-full sm:col-span-2 lg:col-span-1 lg:w-auto flex lg:shrink-0 gap-4 mt-4 lg:mt-0">
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="w-full bg-brand-gold/60 text-white font-label-caps text-label-caps uppercase px-6 py-4 cursor-not-allowed tracking-widest"
              >
                Booking Coming Soon
              </button>
            </div>
          </div>
          <p className="mt-4 text-xs text-on-surface-variant">
            Online reservations are not yet available. You can explore room details below.
          </p>
        </ScrollReveal>
      </section>

      {/* Room Listing Section */}
      <section className="w-full max-w-[var(--spacing-container-max)] mx-auto px-margin-mobile md:px-margin-desktop mb-section-gap">
        {/* Filters */}
        <ScrollReveal className="flex flex-wrap gap-6 mb-12 border-b border-outline-variant/30 pb-4">
          <span className="font-label-caps text-label-caps uppercase text-on-surface-variant py-2 mr-2 hidden sm:inline-block tracking-widest">Filters:</span>
          <button className="font-body-md text-body-md text-brand-gold border-b border-brand-gold pb-1">All Rooms</button>
          <button className="font-body-md text-body-md text-on-surface-variant hover:text-brand-gold transition-colors pb-1">Executive Rooms</button>
          <button className="font-body-md text-body-md text-on-surface-variant hover:text-brand-gold transition-colors pb-1">Signature Suites</button>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {rooms.map((room, index) => (
            <ScrollReveal key={room.id} delay={index * 150} className="w-full">
              <RoomCard room={room} />
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}

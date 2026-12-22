import { PAST_EVENTS } from "@/lib/homepage-data";

export function PastEventsSection() {
  return (
    <section className="w-full bg-white py-14 lg:py-[100px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-5 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-[28px] lg:px-[160px]">
        {/* Left Text */}
        <div className="max-w-[280px] lg:w-[254px] shrink-0 space-y-4">
          <p className="text-[14px] font-semibold uppercase text-[#e51a4b]">Past Events</p>
          <h2 className="text-[20px] font-semibold leading-snug text-black">
            Meet, Learn &amp; Grow Together
          </h2>
          <p className="text-[11.5px] font-light leading-relaxed text-black">
            We bring homebuyers, investors, and experts together through events that help you
            learn, connect, and make better property decisions.
          </p>
          <button
            type="button"
            className="inline-flex items-center gap-4 rounded-[5px] bg-[#e51a4b] px-4 py-2.5 text-[11.5px] font-medium text-white transition hover:bg-[#c9143f] cursor-pointer"
          >
            <span>View All Events</span>
            <img src="/figma/b1c71192f50c81ca.svg" alt="" className="h-[6px] w-[7px]" />
          </button>
        </div>

        {/* Event Cards */}
        <div className="flex flex-1 items-center gap-3 overflow-x-auto pb-2 lg:overflow-visible lg:pb-0">
          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:items-center lg:gap-[6px]">
            {PAST_EVENTS.map((ev) => (
              <article
                key={ev.id}
                className={`relative h-[200px] sm:h-[193px] overflow-hidden rounded-[6.8px] shrink-0 ${
                  ev.featured ? "lg:w-[315px]" : "lg:w-[168px]"
                }`}
              >
                <img
                  src={ev.image}
                  alt={ev.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/90" />

                <div className="absolute inset-x-3 bottom-3 space-y-1 text-white">
                  <h3 className="text-[9px] font-bold uppercase leading-tight tracking-[-0.01em]">
                    {ev.title}
                  </h3>
                  <p className="text-[8.5px] font-light">{ev.city}</p>
                  <div className="flex items-center gap-1.5 text-[8.5px]">
                    <img src="/figma/b87837e38806c187.svg" alt="" className="h-3 w-3" />
                    <span>{ev.attendees}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            aria-label="More events"
            className="hidden lg:flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition hover:scale-105 cursor-pointer"
          >
            <img src="/figma/b7f68d65a6f29ff9.svg" alt="" className="h-10 w-10" />
          </button>
        </div>
      </div>
    </section>
  );
}

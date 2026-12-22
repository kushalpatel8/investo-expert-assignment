import { OFFICE_LOCATIONS, PRESENCE_STATS } from "@/lib/homepage-data";

export function PresenceSection() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-5 py-14 sm:px-10 lg:px-[160px] lg:py-[100px]">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-[23px]">
        <div className="space-y-2 lg:w-[425px] shrink-0">
          <p className="text-[16px] font-medium text-[#e51a4b]">OUR PRESENCE</p>
          <h2 className="text-[20px] sm:text-[22px] font-medium text-[#070a0f]">
            Across Cities. United by Expertise.
          </h2>
        </div>
        <p className="text-[12px] font-light leading-relaxed text-black/50 max-w-[645px]">
          Our growing presence across India allows us to deliver local market insights and
          personalized support wherever your real estate journey takes you.
        </p>
      </div>

      {/* 8 Location Cards */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-[12px] lg:gap-y-[26px]">
        {OFFICE_LOCATIONS.map((office) => (
          <article
            key={office.id}
            className="flex flex-col overflow-hidden rounded-[12.6px] bg-white shadow-[0px_15px_24px_rgba(0,0,0,0.06),0px_2px_6px_rgba(0,0,0,0.06)]"
          >
            <div className="relative h-[160px] w-full overflow-hidden">
              <img
                src={office.image}
                alt={office.city}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-2.5 top-2.5 rounded-[6.3px] bg-[#e51a4b] px-3.5 py-1.5 font-[family-name:var(--font-inter)] text-[11.5px] font-bold text-white">
                {office.tag}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-3.5">
              <div className="space-y-2.5">
                <h3 className="text-[17.7px] font-medium text-[#222]">{office.city}</h3>

                <div className="space-y-2 text-[10px] text-black/55">
                  <div className="flex items-start gap-2.5">
                    <img
                      src="/figma/68efc2dc3ae301c4.svg"
                      alt=""
                      className="mt-0.5 h-3 w-3 shrink-0"
                    />
                    <p className="leading-snug">{office.address}</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <img src="/figma/3a6310fbbbe53920.svg" alt="" className="h-3 w-3 shrink-0" />
                    <span>{office.hours}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <img src="/figma/48b157c771cd8f8e.svg" alt="" className="h-3 w-3 shrink-0" />
                    <span>{office.phone}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <img src="/figma/9092abbb14e75f4d.svg" alt="" className="h-3 w-3 shrink-0" />
                    <span>{office.email}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(office.address)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-[32px] items-center justify-center gap-1.5 rounded-[2.5px] border-[1.4px] border-[#ddd] px-2 text-[9px] font-medium text-black transition hover:border-black"
                >
                  <span>View On Maps</span>
                  <img src="/figma/68fb8fc87be6ac3d.svg" alt="" className="h-3 w-3" />
                </a>
                <a
                  href="#conversation-cta"
                  className="flex h-[32px] items-center justify-center rounded-[2.5px] bg-[#e51a4b] px-2 text-[9px] font-medium text-white transition hover:bg-[#c9143f]"
                >
                  Book Appointment
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Stats Banner */}
      <div className="mt-8 rounded-[14.6px] bg-gradient-to-r from-[#1c0309] via-[#820f2b] to-[#1c0309] px-6 py-7 sm:px-10 lg:px-[42px] lg:py-[26px]">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/20">
          {PRESENCE_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex items-center gap-5 ${idx > 0 ? "lg:pl-6" : ""}`}
            >
              <img src={stat.icon} alt="" className="h-12 w-12 shrink-0 object-contain" />
              <div className="text-white">
                {stat.value && (
                  <p className="text-[28px] font-normal leading-tight">{stat.value}</p>
                )}
                <p className="text-[13.2px] font-normal">{stat.label}</p>
                <p className="text-[10.7px] font-normal text-white/80">{stat.sublabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

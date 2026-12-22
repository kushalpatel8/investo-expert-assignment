import { AWARDS } from "@/lib/homepage-data";

export function AwardsSection() {
  return (
    <section className="w-full border-t border-[#eff4f7] bg-[#eff4f7] py-14 lg:py-[100px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-[160px]">
        <div className="max-w-[564px] space-y-2.5 tracking-[-0.01em]">
          <p className="text-[15.56px] font-medium uppercase text-[#e51a4b]">
            AWARD &amp; RECOGNITION
          </p>
          <h2 className="text-[22px] sm:text-[25.68px] font-medium text-black">
            A Decade of Trust. A Legacy of Excellence.
          </h2>
          <p className="text-[12px] font-normal leading-[17px] text-black/50 max-w-[464px]">
            Our achievements are a reflection of the trust of our clients, the strength of our
            partnerships, and our commitment to raising industry standards.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-[35px] lg:gap-y-[37px]">
          {AWARDS.map((award) => (
            <article
              key={award.id}
              className="flex flex-col sm:flex-row items-stretch gap-5 rounded-[6.4px] border-[1.6px] border-[#ebe6e6] bg-white p-3.5 shadow-[0px_13px_22px_rgba(0,0,0,0.06),0px_1px_4px_rgba(0,0,0,0.06)]"
            >
              <div className="relative h-[180px] w-full sm:w-[220px] lg:w-[246px] shrink-0 overflow-hidden rounded-[7.4px] bg-[#717171]">
                <img
                  src={award.image}
                  alt={award.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between py-1">
                <div className="space-y-3">
                  <span className="inline-flex h-[27px] items-center justify-center rounded-[3.6px] bg-[#e51a4b] px-4 text-[10px] font-semibold text-white">
                    {award.badge}
                  </span>
                  <h3 className="text-[14.8px] font-medium leading-snug text-black">
                    {award.title}
                  </h3>
                  <p className="text-[11px] font-light text-black/80">{award.description}</p>
                </div>

                <div className="mt-4 flex items-center justify-between text-[10px] font-medium">
                  <span className="text-[#111]/50 hover:text-[#e51a4b] cursor-pointer">
                    Read more...
                  </span>
                  {award.publicationLogo ? (
                    <img
                      src={award.publicationLogo}
                      alt={award.source}
                      className="h-3 w-auto object-contain"
                    />
                  ) : (
                    <span className="text-[#111] text-[11px]">{award.source}</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          className="mt-8 flex w-full items-center justify-center rounded-[4.9px] bg-[#e51a4b] py-3 text-[12px] font-medium text-white transition hover:bg-[#c9143f] cursor-pointer"
        >
          Click Here To View All
        </button>
      </div>
    </section>
  );
}

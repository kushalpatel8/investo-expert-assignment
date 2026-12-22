import { CORE_VALUES } from "@/lib/homepage-data";

export function CoreValuesSection() {
  return (
    <section
      id="values-section"
      className="w-full bg-white py-14 lg:py-[60px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-[160px]">
        {/* Top Row: Heading + Team Photo */}
        <div className="relative grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4 pt-2">
            <div>
              <h2 className="text-[32px] sm:text-[40px] lg:text-[43.8px] font-medium leading-[1.25] tracking-[-0.005em] text-black">
                What We Stand For
              </h2>
              <div className="mt-2 h-[3px] w-[50px] bg-black/50" />
            </div>
            <p className="text-[15px] sm:text-[16.5px] font-medium leading-[1.6] text-black/50 max-w-[400px]">
              Guiding every interaction, every relationship, every outcome.
            </p>
          </div>

          <div className="lg:col-span-7 overflow-hidden rounded-[8px]">
            <img
              src="/figma/3f1692faa27de9ad.png"
              alt="InvestoXpert Team"
              className="h-[260px] sm:h-[340px] lg:h-[420px] w-full object-cover"
            />
          </div>
        </div>

        {/* Overlapping 4-Column Values Card */}
        <div className="relative z-10 mt-6 lg:-mt-20 grid grid-cols-1 divide-y divide-neutral-200 rounded-[12px] bg-[#fffdfb] shadow-[0px_20px_36px_rgba(0,0,0,0.08),0px_4px_12px_rgba(0,0,0,0.06)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-neutral-200">
          {CORE_VALUES.map((val) => (
            <div
              key={val.id}
              className="flex flex-col items-center justify-between gap-4 px-6 py-8 text-center"
            >
              <img src={val.icon} alt="" className="h-[52px] w-[52px] object-contain" />
              <h3 className="text-[16px] font-medium uppercase tracking-[-0.005em] text-black">
                {val.title}
              </h3>
              <p className="text-[12px] font-light leading-[1.6] text-black">
                {val.description}
              </p>
              <div className="h-[3px] w-[50px] bg-black/50" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

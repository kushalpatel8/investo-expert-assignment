import { WHY_TRUST_ITEMS } from "@/lib/homepage-data";

export function WhyTrustSection() {
  return (
    <section className="w-full bg-[#f4f2f1] py-14 lg:py-[100px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 sm:px-10 lg:flex-row lg:items-start lg:justify-between lg:gap-12 xl:gap-[126px] lg:px-[160px]">
        {/* Left Copy */}
        <div className="max-w-[280px] lg:w-[230px] shrink-0 space-y-2.5">
          <p className="text-[11.7px] font-medium uppercase text-[#e51a4b]">
            WHY INVESTOXPERT
          </p>
          <h2 className="text-[20.76px] font-medium leading-snug text-[#070a0f]">
            Why Thousands Trust InvestoXpert
          </h2>
          <p className="text-[12px] font-light leading-relaxed text-[#070a0f]">
            Backed by market expertise, trusted partnerships, and a client-first approach, we help
            investors make informed real estate decisions with confidence.
          </p>
          <a
            href="#values-section"
            className="inline-flex items-center gap-3 pt-1 text-[10.5px] font-medium text-black hover:text-[#e51a4b] transition"
          >
            <span>Know more about us</span>
            <img src="/figma/f1e8201f1b3f693e.svg" alt="" className="h-[9px] w-[10.5px]" />
          </a>
        </div>

        {/* 4 Trust Cards */}
        <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:gap-[18px]">
          {WHY_TRUST_ITEMS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col gap-2.5 rounded-[6px] border-[0.5px] border-[#ddd] bg-white p-5 shadow-[0px_6px_12px_rgba(0,0,0,0.05)]"
            >
              <div
                className="flex h-[48px] w-[48px] items-center justify-center rounded-full"
                style={{ backgroundColor: item.iconBg }}
              >
                <img src={item.icon} alt="" className="h-6 w-6 object-contain" />
              </div>
              <h3 className="text-[13px] font-semibold tracking-[-0.01em] text-[#111]">
                {item.title}
              </h3>
              <p className="text-[12px] font-light leading-relaxed tracking-[-0.01em] text-[#111]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

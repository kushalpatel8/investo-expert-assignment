import { JOURNEY_STEPS } from "@/lib/homepage-data";

export function InvestmentJourneySection() {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-10 lg:px-[160px] lg:py-[50px]">
      {/* Dark Banner Header */}
      <div className="relative overflow-hidden bg-[#00060d] min-h-[300px] lg:h-[353px] flex flex-col lg:flex-row items-center justify-between">
        <div className="relative z-10 p-6 sm:p-10 lg:pl-[50px] lg:py-[50px] max-w-[490px] space-y-4">
          <div>
            <p className="text-[14px] sm:text-[16px] font-medium text-[#e51a4b]">
              OUR INVESTMENT JOURNEY
            </p>
            <div className="mt-1.5 h-px w-[207px] bg-[#e51a4b]" />
          </div>

          <h2 className="text-[28px] sm:text-[34px] lg:text-[40px] font-medium leading-[1.3] lg:leading-[54px] tracking-[-0.005em] text-white">
            Buy Your Dream Home with Confidence
          </h2>

          <p className="text-[13px] sm:text-[14px] font-light leading-[1.7] text-white/90 max-w-[396px]">
            Finding the right home doesn&apos;t have to be complicated. Our team guides you from
            property search to home ownership.
          </p>
        </div>

        <div className="relative h-[220px] sm:h-[280px] lg:h-full w-full lg:w-[580px] shrink-0">
          <img
            src="/figma/647a9ad64f922579.png"
            alt="Buy Your Dream Home with Confidence"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#00060d] via-transparent to-transparent" />
        </div>
      </div>

      {/* Commitment Subtitle */}
      <div className="mt-10 flex flex-col items-center gap-3 text-center">
        <p className="text-[16px] font-light tracking-[-0.005em] text-[#00060d]">
          OUR COMMITMENT. YOUR GROWTH.
        </p>
        <div className="h-px w-[260px] bg-[#e51a4b]" />
        <p className="max-w-[414px] text-[12px] font-normal leading-[1.7] text-[#00060d]">
          Our experts guide you through every stage with clear advice, honest support, and complete
          transparency.
        </p>
      </div>

      {/* 6 Alternating Timeline Steps */}
      <div className="relative mx-auto mt-10 max-w-[1038px]">
        {/* Center Vertical Timeline Line (Desktop) */}
        <div className="hidden lg:block absolute left-1/2 top-4 bottom-8 w-px -translate-x-1/2 bg-[#e51a4b]/30" />

        <div className="space-y-10 lg:space-y-12">
          {JOURNEY_STEPS.map((step) => {
            const isRightText = step.side === "right";
            return (
              <div
                key={step.number}
                className="grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-16"
              >
                {/* Photo Card */}
                <div
                  className={`overflow-hidden rounded-[8px] shadow-sm ${
                    isRightText ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <img
                    src={step.image}
                    alt={step.title}
                    className="h-[200px] sm:h-[222px] w-full object-cover"
                  />
                </div>

                {/* Step Details + Pink Circle Icon */}
                <div
                  className={`flex items-center justify-between gap-4 ${
                    isRightText ? "lg:order-2" : "lg:order-1 lg:flex-row-reverse"
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <span className="text-[32px] sm:text-[35px] font-normal leading-none text-black">
                      {step.number}
                    </span>
                    <div className="space-y-2 max-w-[285px]">
                      <h3 className="text-[20px] sm:text-[21px] font-normal text-black">
                        {step.title}
                      </h3>
                      <div className="h-px w-[24px] bg-[#111]" />
                      <p className="text-[12px] font-medium capitalize text-black">
                        {step.subtitle}
                      </p>
                      <p className="text-[11px] font-normal leading-[1.7] text-black/80">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex h-[84px] w-[84px] sm:h-[110px] sm:w-[110px] shrink-0 items-center justify-center rounded-full bg-[#e51a4b]/20">
                    <img
                      src={step.icon}
                      alt=""
                      className="h-10 w-10 sm:h-14 sm:w-14 object-contain"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

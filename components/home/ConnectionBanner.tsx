export function ConnectionBanner() {
  return (
    <section className="w-full border-y border-[#d9d9d9] bg-[#ebebeb] py-14 lg:py-[100px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-10 px-5 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-[160px]">
        <div className="max-w-[680px] space-y-6">
          <h2 className="text-[32px] sm:text-[44px] lg:text-[56px] font-medium capitalize leading-[1.25] lg:leading-[74px] tracking-[-0.01em] text-[#111]">
            Your dream home is just one connection away
          </h2>
          <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-normal leading-[1.8] tracking-[-0.005em] text-[#111]">
            A personalized experience, expert guidance, and the right opportunities, all connected
            to help you invest with confidence.
          </p>
          <a
            href="#conversation-cta"
            className="inline-flex items-center gap-6 rounded-[8px] bg-[#e51a4b] px-5 py-3.5 text-[16px] sm:text-[18.6px] font-medium text-white transition hover:bg-[#c9143f]"
          >
            <span>Connect With Us Now</span>
            <img src="/figma/53017825d608105c.svg" alt="" className="h-2.5 w-3" />
          </a>
        </div>

        <div className="w-full max-w-[460px] lg:max-w-[520px] shrink-0">
          <img
            src="/figma/ca85f17a31c7b81b.png"
            alt="Happy family planning their dream home"
            className="h-auto w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}

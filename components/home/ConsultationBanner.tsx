export function ConsultationBanner() {
  return (
    <section className="relative w-full overflow-hidden bg-[#14110f]">
      {/* Desktop: Full Figma Banner */}
      <div className="relative hidden lg:block h-[465px] w-full">
        <img
          src="/figma/562ab0f9dd9835c2.png"
          alt="Schedule a Free Consultation"
          className="h-full w-full object-cover object-center"
        />
        <a
          href="#conversation-cta"
          aria-label="Contact Us to Schedule a Free Consultation"
          className="absolute inset-0"
        />
      </div>

      {/* Mobile & Tablet: Responsive Text + Button over Blurred Backdrop */}
      <div className="relative flex min-h-[300px] sm:min-h-[360px] w-full items-center lg:hidden">
        <img
          src="/figma/562ab0f9dd9835c2.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-right scale-125 blur-md"
        />
        <div className="absolute inset-0 bg-black/55" />

        <div className="relative z-10 w-full px-5 py-10 sm:px-10">
          <div className="max-w-[520px] space-y-3 sm:space-y-4 text-white">
            <p className="text-[12px] sm:text-[14px] font-medium uppercase tracking-wide text-white/90">
              YOUR JOURNEY START HERE
            </p>
            <h2 className="text-[24px] sm:text-[34px] font-semibold leading-tight">
              Schedule a Free Consultation
            </h2>
            <p className="text-[12px] sm:text-[14px] font-light leading-relaxed text-white/85">
              A home is more than just a place, it&apos;s where your story begins. We&apos;re here
              to listen, guide, and make your dream home a reality, step by step.
            </p>
            <div className="pt-2">
              <a
                href="#conversation-cta"
                className="inline-flex items-center justify-center rounded-[6px] bg-[#e51a4b] px-5 py-2.5 text-[12px] sm:text-[14px] font-medium text-white transition hover:bg-[#c9143f]"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

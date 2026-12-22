export function TrustedDevelopersBar() {
  return (
    <section
      aria-label="Our Trusted Developers"
      className="w-full bg-[#f7f8f8] backdrop-blur-[15px] py-6 lg:py-0 lg:min-h-[120px] flex items-center"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-center gap-6 px-5 sm:px-10 lg:gap-[40px] lg:px-[100px]">
        <p className="font-[family-name:var(--font-manrope)] text-[12px] font-semibold uppercase leading-[18px] text-[#1a1a18] text-center lg:text-left lg:w-[83px] shrink-0">
          Our Trusted Developers
        </p>

        <div className="hidden lg:block h-[40px] w-px bg-[#d8d8d8]" />

        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 lg:gap-[40px]">
          <img
            src="/figma/1d61173c51e037f0.svg"
            alt="M3M"
            className="h-7 sm:h-[33px] w-auto object-contain"
          />
          <img
            src="/figma/0300d28920f5ef23.svg"
            alt="Lodha"
            className="h-3.5 sm:h-[14.5px] w-auto object-contain"
          />
          <img
            src="/figma/bd23dfa224992acd.svg"
            alt="DLF"
            className="h-6 sm:h-[29px] w-auto object-contain"
          />
          <img
            src="/figma/bbd89219f3274ce3.svg"
            alt="Sobha"
            className="h-7 sm:h-[32px] w-auto object-contain"
          />
          <img
            src="/figma/260bdb1d9f16c220.svg"
            alt="Emaar"
            className="h-6 sm:h-[30px] w-auto object-contain"
          />
          <img
            src="/figma/a252740e25257ea0.svg"
            alt="Ace"
            className="h-4 sm:h-[18px] w-auto object-contain"
          />
        </div>

        <div className="flex h-[40px] items-center justify-center rounded-[7.15px] border-[1.2px] border-black px-4 text-[12px] font-normal text-black shrink-0">
          &amp; 50+ More
        </div>
      </div>
    </section>
  );
}

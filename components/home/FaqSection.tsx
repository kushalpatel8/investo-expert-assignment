"use client";

import { useState } from "react";
import { FAQS } from "@/lib/homepage-data";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="conversation-cta"
      className="mx-auto w-full max-w-[1440px] px-5 py-14 sm:px-10 lg:px-[120px] lg:py-[60px]"
    >
      {/* Top Conversation CTA */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6 sm:space-y-8">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-[#e51a4b]" />
            <p className="text-[14px] font-semibold uppercase text-[#e51a4b]">
              Frequently Asked Questions
            </p>
          </div>

          <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-semibold capitalize leading-[1.25] lg:leading-[60px] text-black">
            Every Great Investment Starts with{" "}
            <span className="text-[#e41d25]">a Conversation</span>
          </h2>

          <p className="max-w-[656px] text-[15px] sm:text-[16px] font-light leading-[1.85] text-black">
            Whether you&apos;re buying your first home or expanding your portfolio, connect with our
            advisors to discover opportunities aligned with your goals.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="tel:+919880083870"
              className="inline-flex items-center gap-3 rounded-[4px] bg-[#e51a4b] px-6 py-4 text-[12px] font-medium text-white transition hover:bg-[#c9143f]"
            >
              <img src="/figma/6df2e87672973239.svg" alt="" className="h-3 w-3" />
              <span>SCHEDULE A FREE CONSULTATION</span>
              <img src="/figma/53017825d608105c.svg" alt="" className="h-2.5 w-3" />
            </a>

            <a
              href="tel:+919880083870"
              className="inline-flex items-center gap-3 rounded-[4px] bg-black/50 px-6 py-4 text-[12px] font-medium text-white transition hover:bg-black/70"
            >
              <img src="/figma/71bf6966ea46b548.svg" alt="" className="h-4 w-4" />
              <span>TALK TO AN INVESTMENT ADVISOR</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 overflow-hidden rounded-[8px]">
          <img
            src="/figma/7724fd4f8469c46f.png"
            alt="Investment consultation"
            className="h-[280px] sm:h-[360px] w-full object-cover"
          />
        </div>
      </div>

      {/* Bottom Still Have Questions + Accordion */}
      <div className="mt-12 rounded-[6px] bg-[#faf9f9] p-6 sm:p-8 lg:px-10 lg:py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Question Icon + Copy */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row items-start sm:items-center gap-5 lg:border-r lg:border-neutral-200 lg:pr-8">
            <img
              src="/figma/0de8b3d88415cf07.svg"
              alt=""
              className="h-20 w-20 sm:h-[116px] sm:w-[116px] shrink-0"
            />
            <div className="space-y-3">
              <h3 className="text-[19px] font-medium text-black">Still have questions?</h3>
              <p className="text-[12px] font-light leading-[1.8] text-black">
                Explore answers to some of the most common queries from investors like you.
              </p>
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === null ? 0 : null)}
                className="inline-flex items-center gap-3 text-[12.8px] font-medium text-[#e51a4b] hover:underline cursor-pointer"
              >
                <span>VIEW ALL FAQs</span>
                <img src="/figma/106ad1c868960510.svg" alt="" className="h-2.5 w-3" />
              </button>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-7 divide-y divide-neutral-200">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="py-3 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left text-[14px] sm:text-[16px] font-light text-black hover:text-[#e51a4b] transition cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <span className="text-lg font-normal text-black/60 shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-2 text-[13px] font-light leading-relaxed text-black/70">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

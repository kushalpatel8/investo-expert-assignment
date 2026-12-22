"use client";

import { useState } from "react";
import { VIDEO_TESTIMONIALS } from "@/lib/homepage-data";

export function VideoTestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = VIDEO_TESTIMONIALS[activeIndex];
  const sidebarItems = VIDEO_TESTIMONIALS.filter((_, idx) => idx !== activeIndex);

  return (
    <section className="w-full bg-[#0b1310] py-14 lg:py-[100px]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-5 sm:px-10 lg:flex-row lg:items-center lg:justify-center lg:gap-[33px] lg:px-[160px]">
        {/* Left Copy */}
        <div className="max-w-[260px] space-y-5 text-white shrink-0">
          <div className="space-y-1 tracking-[-0.01em]">
            <p className="text-[16px] sm:text-[17.9px] font-normal uppercase">
              video testimonials
            </p>
            <h2 className="text-[28px] sm:text-[31.9px] font-normal leading-[1.35]">
              Their Stories Say It Best
            </h2>
          </div>

          <p className="text-[13.95px] font-medium leading-relaxed tracking-[-0.01em] text-white/85">
            Hear from the families and investors who trusted us with one of life&apos;s most
            important decisions.
          </p>

          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % VIDEO_TESTIMONIALS.length)}
            className="inline-flex items-center gap-4 text-[15.9px] font-medium tracking-[-0.01em] text-white hover:text-[#e51a4b] transition cursor-pointer"
          >
            <span className="flex h-[41px] w-[41px] items-center justify-center rounded-full border-[0.3px] border-white/50 bg-white/15">
              <img src="/figma/ace9d43ab473a898.svg" alt="" className="h-4 w-4" />
            </span>
            <span>Watch All Stories</span>
          </button>
        </div>

        {/* Center Featured Video Card */}
        <div className="flex flex-col items-center gap-3 w-full max-w-[528px]">
          <div className="w-full overflow-hidden rounded-[8px] border-[0.7px] border-white/80 bg-[#0c1411]">
            <div className="relative h-[220px] sm:h-[252px] w-full overflow-hidden">
              <img
                src={active.image}
                alt={active.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/45" />
              <button
                type="button"
                aria-label={`Play story from ${active.name}`}
                onClick={() => setActiveIndex((prev) => (prev + 1) % VIDEO_TESTIMONIALS.length)}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-[64px] w-[64px] items-center justify-center rounded-full border border-white/50 bg-white/20 backdrop-blur-xs transition hover:scale-110 cursor-pointer"
              >
                <img src="/figma/2f6a36292b0b9a3f.svg" alt="" className="h-7 w-7" />
              </button>
            </div>

            <div className="space-y-3 p-5 text-white">
              <p className="text-[12px] font-medium leading-[18px] tracking-[-0.01em]">
                {active.quote}
              </p>
              <p className="text-[12px] font-bold tracking-[-0.01em]">
                — {active.name}, <br />
                <span className="font-normal italic">
                  {active.roleOrCity}
                  {active.cityHighlight ? ` ${active.cityHighlight}` : ""}
                </span>
              </p>
            </div>
          </div>

          {/* Dots */}
          <div className="flex items-center gap-2 pt-1">
            {VIDEO_TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show testimonial ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex ? "w-6 bg-[#e51a4b]" : "w-2 bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Sidebar Stories */}
        <div className="flex w-full lg:w-[282px] flex-col gap-4 shrink-0">
          {sidebarItems.map((item) => {
            const targetIdx = VIDEO_TESTIMONIALS.findIndex((t) => t.id === item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(targetIdx)}
                className="flex items-center gap-3.5 rounded-[3.3px] border-[1.6px] border-[#312b2b] bg-[#0c1411] text-left transition hover:border-[#e51a4b] cursor-pointer overflow-hidden"
              >
                <div className="relative h-[96px] w-[100px] shrink-0 overflow-hidden">
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-black/50" />
                  <span className="absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/50 bg-white/20">
                    <img src="/figma/ebff5b5f439bdbdf.svg" alt="" className="h-3 w-3" />
                  </span>
                </div>

                <div className="pr-3 text-white">
                  <p className="text-[14px] font-bold tracking-[-0.01em]">{item.name}</p>
                  <p className="text-[11px] font-normal text-white/80">
                    {item.roleOrCity}{" "}
                    {item.cityHighlight && (
                      <span className="text-[#e51a4b]">{item.cityHighlight}</span>
                    )}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

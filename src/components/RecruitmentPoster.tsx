"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ZoomIn, ZoomOut, X, Download } from "lucide-react";

export const RecruitmentPoster: React.FC = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
        setZoomed(false);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen]);

  return (
    <>
      <figure className="relative mx-auto w-full max-w-[680px] bg-[#FBF9F4] border border-[#8B7355]/45 shadow-[0_18px_40px_-24px_rgba(6,35,27,0.35)]">
        <span
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#8B7355] via-[#D9C7A0] to-[#8B7355]"
          aria-hidden="true"
        />

        {/* Top Frame Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b border-[#8B7355]/25 bg-[#F6F2E8]">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#06231B]" aria-hidden="true" />
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#06231B]">
              Official Notice · Recruitment Campaign 2026/27
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#06231B] text-[#F7F5EF] hover:bg-[#0A3328] text-[0.62rem] font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Full View</span>
            </button>
            <a
              href="/careers-recruitment-2026-27.jpg"
              download="AST-Law-Firm-Recruitment-2026-27.jpg"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#8B7355]/40 text-[#111110] hover:border-[#06231B] text-[0.62rem] font-semibold uppercase tracking-[0.16em] transition-colors"
              title="Download full notice image"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Save</span>
            </a>
          </div>
        </div>

        {/* Uncropped Optimized Image */}
        <div className="p-3 sm:p-5 bg-[#FBF9F4]">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="group relative block w-full overflow-hidden border border-[#8B7355]/30 bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06231B]"
            aria-label="Open full-screen view of Recruitment Campaign 2026/27 notice"
          >
            <Image
              src="/careers-recruitment-2026-27.jpg"
              alt="AST Law Firm Recruitment Campaign 2026/27 — Five Vacancies: Female Associates (2 positions), Male Associates (2 positions), and Female Office Administrator (1 position)"
              width={542}
              height={1024}
              quality={95}
              priority
              sizes="(max-width: 768px) 100vw, 680px"
              className="w-full h-auto block"
            />
            <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#06231B]/90 px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-[#F7F5EF] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shadow-md">
              <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
              Click to enlarge
            </span>
          </button>
        </div>
      </figure>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[#111110]/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Recruitment Campaign 2026/27 Full View"
        >
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/15 bg-[#111110]/90 text-[#F7F5EF]">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9C7A0]">
              AST Law Firm · Recruitment Campaign 2026/27
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/25 hover:border-white text-xs uppercase tracking-wider transition-colors"
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="w-4 h-4" aria-hidden="true" />
                    <span>Fit Screen</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    <span>Zoom In</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLightboxOpen(false);
                  setZoomed(false);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-xs uppercase tracking-wider transition-colors"
                aria-label="Close full-screen view"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>
          </div>

          <div
            className="flex-1 overflow-auto p-4 sm:p-8 flex justify-center items-start"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setLightboxOpen(false);
                setZoomed(false);
              }
            }}
          >
            <div className={zoomed ? "w-full max-w-[920px]" : "w-full max-w-[542px]"}>
              <Image
                src="/careers-recruitment-2026-27.jpg"
                alt="AST Law Firm Recruitment Campaign 2026/27 Full Notice"
                width={542}
                height={1024}
                quality={100}
                className="w-full h-auto block shadow-2xl border border-[#8B7355]/40"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

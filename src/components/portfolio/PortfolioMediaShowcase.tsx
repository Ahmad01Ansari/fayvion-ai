"use client";

import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  FileDown,
  Maximize2,
  Pause,
  Play,
  Video,
  Images,
  X,
  ExternalLink,
} from "lucide-react";

interface PortfolioMediaShowcaseProps {
  title: string;
  slides: string[];
  captions?: string[];
  videoUrl?: string;
  pdfUrl?: string;
  liveUrl?: string;
}

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);

    if (u.hostname.includes("youtube.com")) {
      const id = u.searchParams.get("v");

      return id ? `https://www.youtube.com/embed/${id}` : null;
    }

    if (u.hostname === "youtu.be") {
      const id = u.pathname.replace("/", "");

      return id ? `https://www.youtube.com/embed/${id}` : null;
    }

    if (u.hostname.includes("loom.com") && u.pathname.includes("/share/")) {
      return url.replace("/share/", "/embed/");
    }
  } catch {
    return null;
  }

  return null;
}

export function PortfolioMediaShowcase({
  title,
  slides,
  captions = [],
  videoUrl,
  pdfUrl,
  liveUrl,
}: PortfolioMediaShowcaseProps) {
  const validSlides = slides.filter(Boolean);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [mode, setMode] = useState<"slides" | "video">("slides");
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (mode !== "slides" || !isAutoPlaying || validSlides.length <= 1 || lightboxOpen) {
      return;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % validSlides.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [mode, isAutoPlaying, validSlides.length, lightboxOpen]);

  const currentSlide = validSlides[activeIndex] || validSlides[0];
  const embedUrl = videoUrl ? getYouTubeEmbedUrl(videoUrl) : null;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + validSlides.length) % validSlides.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % validSlides.length);
  };

  return (
    <div className="space-y-4">
      {/* Mode / Resource Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1.5 rounded-xl bg-surface-100/90 border border-border-dim p-1">
          <button
            type="button"
            onClick={() => setMode("slides")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
              mode === "slides"
                ? "bg-accent-orange text-white"
                : "text-text-low hover:text-text-high"
            }`}
          >
            <Images className="w-3.5 h-3.5" />
            <span>Slideshow ({validSlides.length})</span>
          </button>

          {videoUrl && (
            <button
              type="button"
              onClick={() => setMode("video")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                mode === "video"
                  ? "bg-accent-orange text-white"
                  : "text-text-low hover:text-text-high"
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>Demo Video</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {mode === "slides" && validSlides.length > 1 && (
            <button
              type="button"
              onClick={() => setIsAutoPlaying((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border border-border-dim bg-surface-100/80 text-text-low hover:text-text-high hover:border-border-glow transition-colors cursor-pointer"
            >
              {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isAutoPlaying ? "Pause" : "Auto-Play"}</span>
            </button>
          )}

          {pdfUrl && (
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border border-accent-neon/40 bg-accent-neon/10 text-accent-neon hover:bg-accent-neon/20 transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Brief PDF</span>
            </a>
          )}

          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border border-border-dim bg-surface-100/80 text-text-high hover:border-accent-orange transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live</span>
            </a>
          )}
        </div>
      </div>

      {/* Main Viewport */}
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border-dim bg-surface-100 shadow-2xl group">
        {mode === "video" && videoUrl ? (
          embedUrl ? (
            <iframe
              src={embedUrl}
              title={`${title} Demo Video`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              src={videoUrl}
              controls
              className="w-full h-full object-contain bg-black"
            />
          )
        ) : currentSlide ? (
          <>
            <img
              src={currentSlide}
              alt={captions[activeIndex] || `${title} preview ${activeIndex + 1}`}
              className="w-full h-full object-cover transition-transform duration-500"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-obsidian/90 via-obsidian/40 to-transparent" />

            {/* Slide Caption & Counter */}
            <div className="absolute bottom-3 left-4 right-14 flex items-center justify-between gap-3 z-10">
              <span className="text-xs font-mono text-text-high/90 truncate">
                {captions[activeIndex] || `Slide ${activeIndex + 1} of ${validSlides.length}`}
              </span>
            </div>

            {/* Lightbox Expand */}
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Expand screenshot"
              className="absolute bottom-3 right-3 z-10 p-2 rounded-lg bg-obsidian/80 border border-border-dim text-text-high hover:text-accent-orange hover:border-accent-orange/60 transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            {/* Prev / Next Controls */}
            {validSlides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-obsidian/80 border border-border-dim text-text-high hover:text-accent-orange hover:border-accent-orange/60 transition-all opacity-80 group-hover:opacity-100 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-obsidian/80 border border-border-dim text-text-high hover:text-accent-orange hover:border-accent-orange/60 transition-all opacity-80 group-hover:opacity-100 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </>
        ) : null}
      </div>

      {/* Thumbnail Strip */}
      {mode === "slides" && validSlides.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {validSlides.map((slide, idx) => (
            <button
              key={`${slide}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative w-24 aspect-video rounded-lg overflow-hidden border transition-all shrink-0 cursor-pointer ${
                idx === activeIndex
                  ? "border-accent-orange ring-2 ring-accent-orange/40"
                  : "border-border-dim opacity-60 hover:opacity-100"
              }`}
            >
              <img src={slide} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && currentSlide && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close preview"
            className="absolute top-6 right-6 p-2.5 rounded-full bg-surface-100 border border-border-dim text-text-high hover:text-accent-orange cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={currentSlide}
              alt={captions[activeIndex] || title}
              className="w-full max-h-[82vh] object-contain rounded-xl border border-border-dim"
            />
            {captions[activeIndex] && (
              <p className="text-center text-sm font-mono text-text-low mt-3">
                {captions[activeIndex]}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

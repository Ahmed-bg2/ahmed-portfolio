"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";

type ZoomableImageProps = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  containerClassName?: string;
};

export function ZoomableImage({
  src,
  alt,
  caption,
  width,
  height,
  sizes = "(min-width: 1024px) 900px, 100vw",
  priority = false,
  className = "",
  containerClassName = ""
}: ZoomableImageProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={[
          "group relative block w-full cursor-zoom-in overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft",
          containerClassName
        ].join(" ")}
        aria-label={`Inspect ${alt} in full size`}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className={[
            "block h-auto w-full transition duration-300 group-hover:scale-[1.015]",
            className
          ].join(" ")}
        />
        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-hairline/30 bg-canvas/85 px-3 py-1.5 font-mono text-[0.68rem] font-semibold text-ink opacity-0 backdrop-blur-md transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          <Maximize2 className="h-3 w-3 text-accent-soft" aria-hidden="true" />
          Zoom
        </span>
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#04111c]/90 p-4 backdrop-blur-xl sm:p-8"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-hairline/25 bg-surface shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-hairline/15 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold text-ink sm:text-base">
                  {alt}
                </p>
                {caption && (
                  <p className="truncate text-xs text-ink-secondary">{caption}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close image preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline/25 bg-surface-elevated text-ink transition hover:border-accent-soft/60 hover:text-accent-soft"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-auto bg-chrome p-3 sm:p-5">
              <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                sizes="95vw"
                className="mx-auto h-auto max-h-[78vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

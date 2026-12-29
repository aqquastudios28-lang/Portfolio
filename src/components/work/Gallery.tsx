"use client";

import { useLightbox } from "@/components/ui/Lightbox";
import { Shot } from "@/components/work/Shot";
import type { Media } from "@/content/types";

/** Everything after the cover: videos at full width, screens in pairs. */
export function Gallery({ media }: { media: Media[] }) {
  const { openLightbox } = useLightbox();

  return (
    <div className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2">
      {media.map((m) =>
        m.kind === "video" ? (
          <figure key={m.src} className="sm:col-span-2">
            <video
              src={m.src}
              poster={m.poster}
              aria-label={m.alt}
              controls
              muted
              playsInline
              preload="none"
              className="block w-full rounded-plate bg-ink shadow-[var(--shadow)]"
              style={{ aspectRatio: m.ratio }}
            />
            {m.caption && <figcaption className="annot mt-3">{m.caption}</figcaption>}
          </figure>
        ) : (
          <figure key={m.src}>
            <button
              type="button"
              onClick={() => openLightbox(m.src, m.alt)}
              aria-label={`View ${m.alt} at full size`}
              className="block max-w-full cursor-zoom-in"
            >
              <Shot media={m} sizes="(max-width: 640px) 100vw, 600px" />
            </button>
            {m.caption && <figcaption className="annot mt-3">{m.caption}</figcaption>}
          </figure>
        ),
      )}
    </div>
  );
}

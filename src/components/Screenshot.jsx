import { ArrowUpRight } from "lucide-react";
import { hasAsset } from "./Shared";

export default function Screenshot({ shot }) {
  return (
    <figure className="project-screenshot">
      <img
        src={shot.src}
        srcSet={
          shot.small && hasAsset(shot.small)
            ? `${shot.small} 960w, ${shot.src} 1920w`
            : undefined
        }
        sizes="(max-width: 640px) 90vw, (max-width: 1440px) 45vw, 640px"
        width={shot.width}
        height={shot.height}
        loading="lazy"
        decoding="async"
        alt={shot.alt}
      />
      <figcaption>
        {shot.caption} ·{" "}
        <a
          href={shot.src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View full-size screenshot: ${shot.caption}`}
        >
          View full size <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </figcaption>
    </figure>
  );
}

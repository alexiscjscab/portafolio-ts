"use client";

import { useState } from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";

export function ProjectImageCarousel({
  images,
  projectName,
}: {
  images: NonNullable<Project["images"]>;
  projectName: string;
}) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  return (
    <div
      className="project-image-carousel"
      role="region"
      aria-roledescription="carrusel"
      aria-label={`Capturas de ${projectName}`}
    >
      <Image
        src={images[activeImageIndex].src}
        alt={images[activeImageIndex].alt}
        width={720}
        height={420}
        sizes="(max-width: 560px) 100vw, (max-width: 820px) 50vw, 560px"
      />
      <button
        className="project-carousel-arrow project-carousel-previous"
        type="button"
        aria-label={`Imagen anterior de ${projectName}`}
        onClick={() =>
          setActiveImageIndex(
            (index) => (index - 1 + images.length) % images.length,
          )
        }
      >
        <span aria-hidden="true">‹</span>
      </button>
      <button
        className="project-carousel-arrow project-carousel-next"
        type="button"
        aria-label={`Imagen siguiente de ${projectName}`}
        onClick={() =>
          setActiveImageIndex((index) => (index + 1) % images.length)
        }
      >
        <span aria-hidden="true">›</span>
      </button>
      <span className="project-carousel-position" aria-live="polite">
        {activeImageIndex + 1} / {images.length}
      </span>
    </div>
  );
}

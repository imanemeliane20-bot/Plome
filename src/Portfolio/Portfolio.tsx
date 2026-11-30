
import React, { useEffect, useRef, useState } from "react";

type GalleryImage = {
  id: number;
  src: string;
  alt: string;
};

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: "/gallery-4.webp",
    alt: "Fashion portrait",
  },
  {
    id: 2,
    src: "/man1.webp",
    alt: "Editorial portrait",
  },
  {
    id: 3,
    src: "/gallery-6.webp",
    alt: "Fashion editorial",
  },
  {
    id: 4,
    src: "/client-2.webp",
    alt: "Fashion photography",
  },
  {
    id: 5,
    src: "/fashion-girl.webp",
    alt: "Fashion model portrait",
  },
   {
    id: 6,
    src: "/gallery-1.webp",
    alt: "Fashion model portrait",
  },
   {
    id: 7,
    src: "/event1.webp",
    alt: "Fashion model portrait",
  },
   {
    id: 8,
    src: "/gallery-5.webp",
    alt: "Fashion model portrait",
  },
   {
    id: 9,
    src: "/client-7.webp",
    alt: "Fashion model portrait",
  },
   {
    id: 10,
    src: "/gallery-2.webp",
    alt: "Fashion model portrait",
  },
   {
    id: 11,
    src: "/gallery-5.webp",
    alt: "Fashion model portrait",
  },
   {
    id: 12,
    src: "/photographer-at-work.webp",
    alt: "Fashion model portrait",
  },
   {
    id: 13,
    src: "/client10.webp",
    alt: "Fashion model portrait",
  },
   {
    id: 14,
    src: "/gallery-7.webp",
    alt: "Fashion model portrait",
  },
];

const Portfolio: React.FC = () => {
  const [selectedImage, setSelectedImage] =
    useState<GalleryImage | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const galleryRef = useRef<HTMLDivElement>(null);

  // Scroll gallery using arrows
  const scrollGallery = (direction: "prev" | "next") => {
    const container = galleryRef.current;

    if (!container) return;

    const firstImage = container.querySelector("button");

    if (!firstImage) return;

    const imageWidth = firstImage.getBoundingClientRect().width;
    const gap = 28;

    container.scrollBy({
      left: direction === "next"
        ? imageWidth + gap
        : -(imageWidth + gap),
      behavior: "smooth",
    });
  };

  // Update active image based on scroll position
  const handleGalleryScroll = () => {
    const container = galleryRef.current;

    if (!container) return;

    const images = Array.from(container.children) as HTMLElement[];

    const containerCenter =
      container.getBoundingClientRect().left +
      container.clientWidth / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    images.forEach((image, index) => {
      const imageCenter =
        image.getBoundingClientRect().left +
        image.offsetWidth / 2;

      const distance = Math.abs(containerCenter - imageCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  };

  // Close modal with Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = selectedImage ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  const openImage = (image: GalleryImage, index: number) => {
    setSelectedImage(image);
    setActiveIndex(index);
  };

  return (
    <div>
      <section className="relative z-30 flex min-h-[85vh] flex-col justify-center overflow-hidden py-24 lg:min-h-screen">

        {/* Background decoration */}
        <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/6" />

        <div className="relative mx-auto w-full max-w-[1800px]">

          {/* Gallery heading */}
          <div className="pointer-events-none absolute left-1/2 -top-19 z-0 -translate-x-1/2 sm:-top-24 lg:-top-26">
            <h1 className="whitespace-nowrap font-Kalam text-6xl font-light tracking-tight text-[#f5f4ed] lg:text-8xl">
              Gallery
            </h1>
          </div>

          {/* Images */}
          <div
            ref={galleryRef}
            onScroll={handleGalleryScroll}
            className="relative z-10 flex snap-x snap-mandatory items-center gap-4 overflow-x-auto px-6 pb-4 scrollbar-hide sm:gap-5 sm:px-10 lg:gap-7 lg:px-8"
          >
            {galleryImages.map((image, index) => (
              <button
                key={image.id}
                type="button"
                onClick={() => openImage(image, index)}
                aria-label={`Open ${image.alt}`}
                className="group relative h-70 w-55 shrink-0 snap-center cursor-zoom-in overflow-hidden bg-white/5 outline-none sm:h-90 sm:w-60 lg:h-100 lg:w-[19%] lg:max-w-70"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
              </button>
            ))}
          </div>

          {/* Gallery footer */}
          <div className="mx-auto mt-16 flex w-[85%] items-center justify-between border-b border-white/10 pb-5 sm:mt-20 lg:w-[88%]">

            {/* Previous / Next arrows */}
            <div className="flex items-center gap-3">

              <button
                type="button"
                onClick={() => scrollGallery("prev")}
                aria-label="Previous images"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/60 transition-all duration-300 hover:border-accent hover:text-accent"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-5 w-5"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => scrollGallery("next")}
                aria-label="Next images"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-accent bg-accent text-bg transition-all duration-300 hover:bg-transparent hover:text-accent"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-5 w-5"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>

            </div>

            {/* Progress bar */}
            <div className="mx-6 h-0.5 flex-1 overflow-hidden bg-white/10">
              <div
                className="h-full bg-accent transition-all duration-300"
                style={{
                  width: `${
                    ((activeIndex + 1) / galleryImages.length) * 100
                  }%`,
                }}
              />
            </div>

            {/* Image count */}
            <span className="whitespace-nowrap font-Kalam text-xs tracking-wider text-white/50">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(galleryImages.length).padStart(2, "0")}
            </span>

          </div>

        </div>
      </section>

      {/* IMAGE MODAL */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-size photograph"
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-100 flex cursor-zoom-out items-center justify-center bg-black/95 p-4 backdrop-blur-sm sm:p-8"
        >
          <img
            src={selectedImage.src}
            alt={selectedImage.alt}
            onClick={(event) => event.stopPropagation()}
            className="max-h-full max-w-full cursor-default object-contain"
          />
        </div>
      )}
    </div>
  );
};

export default Portfolio;

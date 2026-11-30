
import { useState } from "react";

const testimonials = [
  {
    name: "andro Laurent",
    role: "Wedding Photography",
    image: "/client-6.webp",
    quote:
      "The entire experience was wonderful. Every moment was captured so naturally, and the photographs brought back all the emotions of our special day. We couldn't have asked for a better experience.",
  },
  {
    name: "James Anderson",
    role: "Portrait Photography",
    image: "/client-2.webp",
    quote:
      "From the first consultation to the final images, everything felt professional and comfortable. The attention to detail and creativity made the whole experience truly memorable.",
  },
  {
    name: "Emma Richardson",
    role: "Fashion Photography",
    image: "/client-7.webp",
    quote:
      "The results exceeded my expectations. The photographs captured exactly the atmosphere and style I had envisioned. I would definitely recommend their work to anyone looking for quality photography.",
  },
];

const ArrowLeft = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className="h-5 w-5"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
);

const ArrowRight = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className="h-5 w-5"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M5 12h14m-7-7 7 7-7 7" />
  </svg>
);

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const current = testimonials[activeIndex];

  const previous = () => {
    setActiveIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const next = () => {
    setActiveIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-abt-bg px-6 py-14 sm:px-10 lg:px-14  lg:py-1 lg:pb-35 lg:mb-20"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-112 w-163 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/6 blur-[130px]" />

      <div className="relative mx-auto max-w-325">

        {/* Heading */}
        <div className="mb-16 text-center lg:mb-24">
          <h2 className="mt-7 font-Kalam text-4xl tracking-tight sm:text-5xl lg:text-6xl text-accent">
            What Our Clients Say
          </h2>

          <p className="mx-auto mt-6 max-w-2xl font-Serif text-sm leading-7 text-white/80 sm:text-base">
            A collection of stories and experiences from the people
            who trusted us to capture their most meaningful moments.
          </p>

        </div>

        {/* Testimonial content */}
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          {/* Client image */}
          <div className="relative mx-auto w-full max-w-107">

            <div className="absolute -inset-3 rounded-2xl" />

            <div className="relative aspect-[4/4.3] overflow-hidden rounded-xl bg-white/5">

              <img
                key={current.image}
                src={current.image}
                alt={`Portrait of ${current.name}`}
                className="h-full w-full object-cover transition-all duration-700"
              />

              <div className="absolute inset-0 bg-lenear-to-t from-black/20 to-transparent" />

            </div>

          </div>

          {/* Testimonial text */}
          <div className="flex flex-col justify-center">

            {/* Stars */}
            <div className="mb-7 flex gap-2 text-accent">
              {Array.from({ length: 5 }).map((_, index) => (
                <svg
                  key={index}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5z" />
                </svg>
              ))}
            </div>

            {/* Quote */}
            <div className="min-h-47">
              <p
                key={activeIndex}
                className="font-Kalam text-xl leading-[1.8] text-white/85 transition-all duration-500 sm:text-2xl lg:text-[27px]"
              >
                “{current.quote}”
              </p>
            </div>

            {/* Client information */}
            <div className="mt-8 border-l-2 border-bg pl-5">

              <h3 className="font-Serif text-2xl text-white sm:text-3xl">
                {current.name}
              </h3>

              <p className="mt-1 font-Kalam text-sm italic text-white/45">
                {current.role}
              </p>

            </div>

            {/* Controls */}
            <div className="mt-12 flex items-center justify-between">

              <div className="flex items-center gap-4">

                <button
                  type="button"
                  onClick={previous}
                  aria-label="Previous testimonial"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white/70 transition-all duration-300 hover:border-accent hover:text-accent"
                >
                  <ArrowLeft />
                </button>

                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-accent bg-accent text-bg transition-all duration-300 hover:bg-transparent hover:text-accent"
                >
                  <ArrowRight />
                </button>

              </div>

              {/* Pagination */}
              <div className="flex items-center gap-2">

                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Go to testimonial ${index + 1}`}
                    aria-current={activeIndex === index ? "true" : undefined}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeIndex === index
                        ? "w-8 bg-accent"
                        : "w-2 bg-white/25 hover:bg-white/50"
                    }`}
                  />
                ))}

              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

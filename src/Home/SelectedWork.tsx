
const projects = [
  {
    id: 1,
    image: "/client10.webp",
    description:
  "A striking portrait shaped by dramatic shadows and bold contrast, capturing character, confidence and individuality against a vivid backdrop.",
  },
  {
    id: 2,
    image: "/gallery-6.webp",
    description:
  "Surrounded by family and friends, the newlyweds share a joyful kiss beneath a shower of flower petals, celebrating the beginning of their life together.",
  },
  {
    id: 3,
    image: "/gallery-5.webp",
    description:
  "A timeless black-and-white portrait, highlighting natural features, subtle expression and the quiet beauty of simplicity.",
  },
  {
    id: 4,
    image: "/bride_in_church.webp",
   description:
  "Surrounded by the grandeur of a historic cathedral, the newlyweds share an intimate embrace beneath the glow of stained glass and warm ambient light.",
  },
  {
    id: 5,
    image: "/event1.webp",
   description:
  "An evening gathering filled with music, conversation and shared moments, captured as speakers take the stage and guests come together.",
  },
  {
    id: 6,
    image: "/cloths.webp",
    description:
  "A clean studio composition showcasing a collection of black apparel, with careful attention to fabric texture, fit and understated design.",
  },
];

const SelectedWork = () => {
  return (
    <section
      id="portfolio"
      className="px-5 py-20 text-[#f5f4ed] md:px-10 lg:px-[6%] lg:py-28"
    >
      <div className="mx-auto max-w-[1600px]">

        {/* Section label */}
        <div className="mb-8">
          <span className="text-[15px] font-medium font-Kalam uppercase tracking-[0.22em] text-accent/70 lg:text-xl">
            Selected Commissions
          </span>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">

          {projects.map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-xl bg-dark transition-colors duration-300 hover:bg-dark/70"
            >

              {/* Image */}
              <div className="aspect-[1.05] overflow-hidden">
                <img
                  src={project.image}
                  alt={`Photography commission ${project.id}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Description */}
              <div className="min-h-21.25 p-4 md:p-4">
                <p className="text-xs leading-[1.7] text-white/60 md:text-[13px]">
                  {project.description}
                </p>
              </div>

            </article>
          ))}

        </div>
      </div>
    </section>
  );
};

export default SelectedWork;

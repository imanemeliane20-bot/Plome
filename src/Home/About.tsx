
const About = () => {
  return (
    <section
      id="about"
      className="bg-abt-bg px-6 py-20 text-[#f5f4ed] md:px-12 lg:px-[6%] lg:py-28"
    >
      <div className="mx-auto max-w-[1600px]">

        {/* Section label */}
        <div className="mb-2">
          <span className="text-xl font-Kalam tracking-wide text-accent/80">
            About us
          </span>
        </div>

        {/* Introduction */}
        <div className="max-w-312">
          <p className="text-2xl font-medium font-Kalam leading-[1.4] tracking-[-0.035em] md:text-3xl lg:text-[clamp(2rem,3.1vw,3.4rem)]">
            We are a photography studio specializing in{" "}
            <span className="text-white/40">
              weddings, portraits, events and commercial photography.
            </span>{" "}
            Our approach combines creative vision, attention to detail
            and professional photography to create images worth keeping.
          </p>
        </div>

        {/* Bottom content */}
        <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-[220px_1fr] lg:mt-10 lg:grid-cols-[280px_1fr] lg:gap-12">

          {/* Studio image */}
          <div className="overflow-hidden">
            <div className="aspect-square overflow-hidden">
              <img
                src="/aboutImage.webp"
                alt="Behind the scenes at our photography studio"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

       

{/* Social Media Links */}
<div className="flex items-center justify-center gap-7 lg:justify-start lg:pt-14">

  {/* Pinterest */}
  <a
    href="https://www.pinterest.com/yourusername"
    target="_blank"
    rel="noreferrer"
    aria-label="Pinterest"
    className="transition-transform duration-300 hover:-translate-y-1"
  >
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="#E60023">
      <path d="M12 0a12 12 0 0 0-4.37 23.18c-.1-1.98-.02-4.36.5-6.53l1.58-6.7s-.4-.8-.4-1.97c0-1.85 1.07-3.23 2.4-3.23 1.13 0 1.68.85 1.68 1.87 0 1.14-.73 2.85-1.1 4.43-.31 1.33.67 2.42 1.98 2.42 2.38 0 4.22-2.51 4.22-6.14 0-3.21-2.31-5.46-5.6-5.46-3.82 0-6.06 2.86-6.06 5.82 0 1.15.44 2.39.99 3.06.1.12.11.23.08.35l-.37 1.49c-.06.24-.19.29-.44.18-1.67-.78-2.72-3.22-2.72-5.19 0-4.22 3.07-8.1 8.84-8.1 4.64 0 8.25 3.3 8.25 7.72 0 4.6-2.9 8.3-6.92 8.3-1.35 0-2.62-.71-3.06-1.54l-.83 3.16c-.3 1.17-1.1 2.64-1.64 3.54A12 12 0 1 0 12 0Z"/>
    </svg>
  </a>

  {/* Instagram */}
  <a
    href="https://www.instagram.com/yourusername"
    target="_blank"
    rel="noreferrer"
    aria-label="Instagram"
    className="transition-transform duration-300 hover:-translate-y-1"
  >
    <svg viewBox="0 0 24 24" className="h-8 w-8">
      <defs>
        <linearGradient id="instagram-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFDC80" />
          <stop offset="35%" stopColor="#F77737" />
          <stop offset="65%" stopColor="#E1306C" />
          <stop offset="100%" stopColor="#833AB4" />
        </linearGradient>
      </defs>
      <path
        fill="url(#instagram-gradient)"
        d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z"
      />
    </svg>
  </a>

  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/company/yourcompany"
    target="_blank"
    rel="noreferrer"
    aria-label="LinkedIn"
    className="transition-transform duration-300 hover:-translate-y-1"
  >
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="#0A66C2">
      <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9h3v10ZM6.5 7.73a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.87c0-1.16-.02-2.65-1.62-2.65-1.62 0-1.87 1.26-1.87 2.57V19h-3V9h2.88v1.37h.04a3.16 3.16 0 0 1 2.84-1.56c3.04 0 3.6 2 3.6 4.6V19Z"/>
    </svg>
  </a>

  {/* Facebook */}
  <a
    href="https://www.facebook.com/yourpage"
    target="_blank"
    rel="noreferrer"
    aria-label="Facebook"
    className="transition-transform duration-300 hover:-translate-y-1"
  >
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="#1877F2">
      <path d="M24 12a12 12 0 1 0-13.88 11.86v-8.39H7.08V12h3.04V9.35c0-3 1.79-4.66 4.53-4.66 1.31 0 2.68.23 2.68.23v2.95h-1.51c-1.49 0-1.96.93-1.96 1.88V12h3.34l-.53 3.47h-2.81v8.39A12 12 0 0 0 24 12Z"/>
    </svg>
  </a>

</div>


        </div>

      </div>
    </section>
  );
};

export default About;

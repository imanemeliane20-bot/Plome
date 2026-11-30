
import React from "react";

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen bg-bg px-6 py-24 text-[#f5f4ed] sm:px-10 lg:px-14 lg:py-28">

      <section className="mx-auto  max-w-[1600px] flex items-center justify-center gap-14 lg:grid-cols-[0.65fr_1.65fr] lg:gap-16">

        {/* CONTACT INFORMATION */}
        <div className="flex z-30 flex-col justify-center">
          <h1 className="font-Kalam text-3xl leading-tight text-accent lg:text-5xl">
            Contact
          </h1>

          {/* Email */}
          <div className="mt-16">

            <a
              href="mailto:example.123@gmail.com"
              className="font-Kalam text-xl underline decoration-white/50 underline-offset-4 transition-colors hover:text-accent sm:text-2xl"
            >
             example.123@gmail.com
            </a>

          </div>

          {/* Phone */}
          <div className="mt-8">

            <a
              href="tel:+00000000000"
              className="font-Kalam text-xl transition-colors hover:text-accent sm:text-2xl"
            >
              +00 000 000 000
            </a>

          </div>

          {/* Social links */}
          <div className="mt-10 flex items-center gap-6">

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-white transition-colors hover:text-accent"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.36 4.26 5.43v6.31ZM5.36 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.58V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.44c.98 0 1.79-.77 1.79-1.72V1.72C24 .77 23.19 0 22.21 0h.01Z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-white transition-colors hover:text-accent"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
              </svg>
            </a>

          </div>

        </div>

        {/* CONTACT IMAGE */}
        <div className="relative h-87 overflow-hidden lg:h-105">

          <img
            src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1800&auto=format&fit=crop&q=90"
            alt="Creative photography studio"
            className="hidden lg:block h-full w-full object-contain object-center"
          />

          <div className="absolute inset-0" />

        </div>

      </section>

    </div>
  );
};

export default Contact;

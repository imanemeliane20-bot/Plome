
import { ArrowUpRight } from "lucide-react";
import SelectedWork from "./SelectedWork";
import About from "./About";
import Steps from "./Steps";
import FAQSection from "./FAQSection";
import Testimonials from "./Testimonials";

const Hero = () => {
  return (
   <div>
     <section className="relative min-h-screen mx-auto overflow-hidden bg-bg text-[#f5f4ed]">
      {/* Main content */}
      <div className="relative mx-auto max-w-[1600px] px-6 pb-16 md:px-12 lg:min-h-170 lg:px-[4.5%]">
  
        {/* Left portrait */}
        <div className="relative mt-8 lg:absolute lg:left-[13%] lg:top-[0%] lg:mt-0 lg:w-[23%]">
          {/* Decorative grid lines */}
    
          <div className="relative mx-auto aspect-[0.72] w-[78%] overflow-hidden rounded-t-full rounded-b-full border border-white/10 lg:w-full">
            <img
              src="/client-1.webp"
              alt="Creative portrait photography"
              className="h-full w-full object-cover object-center"
            />

            {/* Image tint */}
            <div className="absolute inset-0 bg-accent/10 mix-blend-overlay" />
          </div>

          {/* Signature */}
          <div className="absolute -bottom-10 right-0 z-10 rotate-[-9deg]">
            <span className="font-['Caveat'] text-5xl text-white/90 md:text-6xl">
              Shana
            </span>
          </div>
        </div>

        {/* Vertical booking text */}
        <div className="absolute left-[31.5%] top-[33%] hidden -rotate-90 items-center gap-3 lg:flex">
          <span className="text-xs tracking-wide text-white/70 font-Kalam">Photography sessions</span>
          <span className="text xs tracking-wide uppercase text-white/70 font-Kalam"> Over</span>
          <span className="text-2xl font-bold font-Kalam ">2K+</span>
        </div>

        {/* Right content */}
        <div className="relative mt-16 lg:ml-[43%] lg:mt-0 lg:pt-[3%]">

          {/* Creative stamp */}
          <div className="absolute right-[5%] top-0 hidden h-28 w-28 rotate-[-20deg] items-center justify-center rounded-full border border-dashed border-white/30 lg:flex">
            <div className="absolute inset-2 rounded-full border border-white/20" />
            
          </div>

          {/* Main heading */}
          <h1 className="font-['Barlow_Condensed'] text-6xl lg:text-8xl font-bold uppercase leading-[0.78] tracking-[-0.065em]">
            <span className="block">Through</span>
            <span className="mt-5 block"> lens</span>
          </h1>

          {/* Description */}
          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-start md:justify-between lg:mt-12 lg:max-w-[80%]">
            <p className="max-w-80 text-sm leading-[1.7] text-white/55 md:text-base">
              Every photograph holds a story. I capture genuine emotions, meaningful moments and the beauty hidden in everyday life.
            </p>
          </div>
        </div>

        {/* Bottom decorative marks */}
        <div className="pointer-events-none absolute left-[25%] top-[72%] hidden -rotate-45 lg:block">
          <div className="mb-2 h-px w-16 bg-white/40" />
          <div className="mb-2 h-px w-16 bg-white/40" />
          <div className="h-px w-16 bg-white/40" />
        </div>

        <div className="pointer-events-none absolute left-[49%] top-[65%] hidden -rotate-45 lg:block">
          <div className="mb-2 h-px w-16 bg-white/40" />
          <div className="mb-2 h-px w-16 bg-white/40" />
          <div className="h-px w-16 bg-white/40" />
        </div>

        {/* Bottom left navigation */}
        <div className="mt-24 border-l border-t border-white/20 pl-5 pt-5 lg:absolute lg:left-[6%] lg:top-[79%] lg:mt-0 lg:w-57.5">
          <div className="flex flex-col gap-3 text-sm tracking-[0.12em]">
            <a href="/portfolio" className="flex items-center gap-3 text-white/60 transition-colors hover:text-accent">
              EXPLORE ALL <ArrowUpRight size={14} />
            </a>
            <a href="#about" className="flex items-center gap-3 text-accent underline underline-offset-4">
              OUR STORY <ArrowUpRight size={14} />
            </a>
            <a href="/contact" className="flex items-center gap-3 text-white/60 transition-colors hover:text-accent">
              CONTACT US <ArrowUpRight size={14} />
            </a>
            <a href="/portfolio" className="flex items-center gap-3 text-white/60 transition-colors hover:text-accent">
              OUR WORK <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

      
{/* Photography services */}
<div className="relative mx-auto mt-16 max-w-70 pt-4 lg:absolute lg:left-[39%] lg:top-[75%] lg:mt-0">

  <div className="mb-5 flex items-center justify-between">
    <span className="text-[15px] font-Kalam tracking-[0.2em] text-white/50">
      WHAT WE PHOTOGRAPH
    </span>
  </div>

  <div className="space-y-3">

    <a href="/services" className="group flex items-center justify-between border-b border-white/15 pb-2">
      <span className="font-Kalam text-xl uppercase transition-colors group-hover:text-accent">
        01. Portraits
      </span>
      <ArrowUpRight size={15} className="text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
    </a>

    <a href="/services" className="group flex items-center justify-between border-b border-white/15 pb-2">
      <span className="font-Kalam text-xl uppercase transition-colors group-hover:text-accent">
        02. Weddings
      </span>
      <ArrowUpRight size={15} className="text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
    </a>

    <a href="/services" className="group flex items-center justify-between border-b border-white/15 pb-2">
      <span className="font-Kalam text-xl uppercase transition-colors group-hover:text-accent">
        03. Events & Commercial
      </span>
      <ArrowUpRight size={15} className="text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
    </a>

  </div>
</div>


        {/* Right secondary portrait */}
        <div className="relative mx-auto mt-20 max-w-[320px] lg:absolute lg:right-[8%] lg:top-[43%] lg:mt-0 lg:w-[19%]">
{/* Secondary portrait decorative frame */}
<div className="pointer-events-none absolute left-[-15%] top-[-1%] hidden h-0.5 w-[130%] bg-white/30 lg:block" />

<div className="pointer-events-none absolute left-[-15%] bottom-[-1%] hidden h-0.5 w-[134%] bg-white/30 lg:block" />

<div className="pointer-events-none absolute left-[-7%] top-[-6%] hidden h-[115%] w-0.5 bg-white/30 lg:block" />

<div className="pointer-events-none absolute right-[-7%] top-[-6%] hidden h-[115%] w-0.5 bg-white/30 lg:block" />
          <div className="relative aspect-[0.75] overflow-hidden rounded-t-full rounded-b-full">
            <img
              src="/client3.webp"
              alt="Editorial close-up portrait"
              className="h-full w-full object-contain object-center"
            />
          </div>

          <div className="absolute -right-7 bottom-10 rotate-[-15deg] font-['Caveat'] text-4xl text-white/90">
            Danielle
          </div>
        </div>

      </div>
    </section>

    <SelectedWork />
    <About />
    <Steps />
    <Testimonials />
    <FAQSection />
       </div>
  );
};

export default Hero;

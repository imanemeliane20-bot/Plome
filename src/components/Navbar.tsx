
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLocation, Link } from "react-router-dom";

const Navbar = () => {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const getLinkClass = (path: string) =>
    `transition-colors hover:text-accent ${
      pathname === path ? "text-accent" : "text-white/65"
    }`;

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Service", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Blog", path: "/blog" },
  ];

  return (
    <header className="relative z-50 bg-transparent px-6 py-6 lg:px-0 lg:py-4">

      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-0 lg:grid lg:grid-cols-[0.93fr_auto_1fr] lg:px-[6%]">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="justify-self-start font-['Barlow_Condensed'] text-3xl font-semibold tracking-tight"
        >
          Plome
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-9 text-sm lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={getLinkClass(link.path)}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Contact */}
        <Link
          to="/contact"
          className="hidden shrink-0 items-center gap-3 justify-self-end text-xs tracking-[0.16em] underline underline-offset-3 transition-colors hover:text-accent md:text-sm lg:flex"
        >
          CONTACT US <ArrowUpRight size={16} />
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center text-white transition-colors hover:text-accent lg:hidden"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      <div
        className={`absolute left-0 top-full w-full overflow-hidden border-t border-white/10 bg-bg transition-all duration-300 ease-in-out lg:hidden ${
          menuOpen
            ? "visible max-h-112.5 opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col px-8 py-6">

          {navLinks.map((link, index) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={`border-b border-white/10 py-4 font-Serif text-lg transition-colors hover:text-accent ${
                pathname === link.path
                  ? "text-accent"
                  : "text-white/70"
              }`}
            >
              <span className="mr-4 font-Kalam text-xs italic text-accent/60">
                0{index + 1}
              </span>
              {link.name}
            </Link>
          ))}

          {/* Mobile Contact */}
          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className={`mt-6 flex items-center justify-between py-3 font-Kalam text-base italic transition-colors hover:text-accent ${
              pathname === "/contact" ? "text-accent" : "text-white"
            }`}
          >
            Contact us
            <ArrowUpRight size={19} />
          </Link>

        </nav>
      </div>

    </header>
  );
};

export default Navbar;

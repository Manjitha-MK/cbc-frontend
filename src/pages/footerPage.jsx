import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Youtube,
  ArrowUpRight,
  Sparkles,
  Mail,
  Heart,
} from "lucide-react";

export default function Footerpage() {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const socialLinks = [
    {
      name: "Facebook",
      icon: Facebook,
      url: "#",
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "#",
    },
    {
      name: "YouTube",
      icon: Youtube,
      url: "#",
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#3D302C] text-[#F5EDE7]">

      {/* Decorative Top Border */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C6A58F] to-transparent" />

      <div className="px-6 pt-16 pb-8 mx-auto max-w-7xl lg:px-10">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 pb-12 border-b border-white/10 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C6A58F]/50 text-[#D6B59F]">
                <Sparkles size={21} />
              </div>

              <div>
                <h2 className="font-serif text-3xl tracking-wide text-[#F8F3EF]">
                  Crystal Beauty
                </h2>
                <p className="mt-0.5 text-[9px] uppercase tracking-[0.35em] text-[#C6A58F]">
                  Beauty • Elegance • Confidence
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-md text-sm leading-7 text-[#C9B6AC]">
              Discover beauty in every detail. Explore our carefully selected
              beauty essentials and make every day a little more special.
            </p>

            <div className="mt-7 flex items-center gap-2 text-sm text-[#D6B59F]">
              <Heart size={15} />
              <span>Made for your beauty journey.</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 font-serif text-xl text-[#F8F3EF]">
              Explore
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-sm text-[#C9B6AC] transition hover:text-[#D6B59F]"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      size={13}
                      className="transition opacity-0 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-6 font-serif text-xl text-[#F8F3EF]">
              Follow Us
            </h3>

            <p className="mb-5 text-sm leading-6 text-[#C9B6AC]">
              Stay connected and discover our latest beauty collections.
            </p>

            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target={social.url !== "#" ? "_blank" : undefined}
                    rel={social.url !== "#" ? "noopener noreferrer" : undefined}
                    aria-label={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#D6B59F] transition duration-300 hover:border-[#D6B59F] hover:bg-[#D6B59F] hover:text-[#3D302C]"
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
            </div>

            <div className="mt-7">
              <p className="mb-3 text-xs uppercase tracking-[0.18em] text-[#C6A58F]">
                Get in touch
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-sm text-[#F8F3EF] transition hover:text-[#D6B59F]"
              >
                <Mail size={16} />
                Contact Our Team
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 text-center pt-7 sm:flex-row sm:text-left">
          <p className="text-xs text-[#BDAAA0]">
            © {new Date().getFullYear()} Crystal Beauty. All Rights Reserved.
          </p>

          <p className="text-xs tracking-wide text-[#BDAAA0]">
            Designed with elegance <span className="text-[#D6B59F]">♥</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

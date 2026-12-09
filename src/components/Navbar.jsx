import { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { business, navLinks } from "../config/business";
import { generalOrderUrl } from "../utils/whatsapp";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-cream-50/95 backdrop-blur shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main">
        <div className="flex items-center justify-between h-20">
          <a href="#home" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <span className="w-10 h-10 rounded-full bg-blush-400 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor" aria-hidden="true">
                <path d="M12 2c.6 2.2-.7 3.4-2 4.6C8.4 8 7 9.6 7 12a5 5 0 0 0 10 0c0-1.4-.5-2.5-1.2-3.5-.4.8-1 1.4-1.8 1.7.3-2.8-.6-6-2-8.2Z" />
                <path d="M4 15h16l-1.2 5.2A2 2 0 0 1 16.9 22H7.1a2 2 0 0 1-1.9-1.8L4 15Z" opacity=".55" />
              </svg>
            </span>
            <span className="font-display text-xl sm:text-2xl font-semibold text-cocoa-900">
              {business.name}
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium tracking-wide text-cocoa-800 hover:text-blush-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={generalOrderUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-blush-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blush-600 hover:shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              Order via WhatsApp
            </a>
          </div>

          <button
            type="button"
            className="md:hidden p-2 -mr-2 text-cocoa-900"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden bg-cream-50/98 backdrop-blur border-t border-blush-100 shadow-sm animate-fade-in">
          <div className="px-4 pt-3 pb-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-3 rounded-lg text-base font-medium text-cocoa-800 hover:bg-blush-50 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={generalOrderUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-blush-500 px-5 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle className="w-4 h-4" />
              Order via WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

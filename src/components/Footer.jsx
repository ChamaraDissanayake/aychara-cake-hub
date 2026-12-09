import { Facebook, Instagram, MessageCircle } from "lucide-react";
import { business, navLinks } from "../config/business";
import { generalOrderUrl } from "../utils/whatsapp";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-cocoa-900 text-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-3 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-9 h-9 rounded-full bg-blush-400 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor" aria-hidden="true">
                  <path d="M12 2c.6 2.2-.7 3.4-2 4.6C8.4 8 7 9.6 7 12a5 5 0 0 0 10 0c0-1.4-.5-2.5-1.2-3.5-.4.8-1 1.4-1.8 1.7.3-2.8-.6-6-2-8.2Z" />
                  <path d="M4 15h16l-1.2 5.2A2 2 0 0 1 16.9 22H7.1a2 2 0 0 1-1.9-1.8L4 15Z" opacity=".55" />
                </svg>
              </span>
              <span className="font-display text-xl font-semibold text-white">{business.name}</span>
            </div>
            <p className="text-sm text-cream-100/70 leading-relaxed max-w-xs">
              {business.tagline}. Baked fresh daily with love, butter and a little bit of magic.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-blush-300 mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-cream-100/70 transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-blush-300 mb-4">Contact</h3>
            <ul className="space-y-2.5 text-sm text-cream-100/70">
              <li>{business.phone}</li>
              <li>{business.address}</li>
              <li className="flex items-center gap-3 pt-2">
                <a
                  href={business.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center transition-colors hover:bg-[#1877F2]"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={business.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center transition-colors hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888]"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={generalOrderUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center transition-colors hover:bg-[#25D366]"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-xs text-cream-100/50">
            © {year} {business.name}. All rights reserved. Made with love and buttercream.
          </p>
        </div>
      </div>
    </footer>
  );
}

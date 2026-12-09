import { MapPin, Phone, Clock, MessageCircle, Facebook, Instagram } from "lucide-react";
import { business } from "../config/business";
import { generalOrderUrl } from "../utils/whatsapp";

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-24 bg-cream-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="font-script text-4xl text-blush-500 mb-2">Get in Touch</p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-cocoa-900">
            Contact Us
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-cocoa-800/75 leading-relaxed">
            Ready to order? Message us on WhatsApp — we'd love to bake for your next celebration.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-10">
          <div className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-blush-100/70">
            <span className="inline-flex w-12 h-12 rounded-full bg-blush-100 items-center justify-center mb-4">
              <Phone className="w-5 h-5 text-blush-600" />
            </span>
            <h3 className="font-semibold text-cocoa-900 mb-1.5">Call or WhatsApp</h3>
            <p className="text-sm text-cocoa-800/80">{business.phone}</p>
          </div>

          <div className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-blush-100/70">
            <span className="inline-flex w-12 h-12 rounded-full bg-blush-100 items-center justify-center mb-4">
              <MapPin className="w-5 h-5 text-blush-600" />
            </span>
            <h3 className="font-semibold text-cocoa-900 mb-1.5">Visit Us</h3>
            <p className="text-sm text-cocoa-800/80">{business.address}</p>
          </div>

          <div className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-blush-100/70">
            <span className="inline-flex w-12 h-12 rounded-full bg-blush-100 items-center justify-center mb-4">
              <Clock className="w-5 h-5 text-blush-600" />
            </span>
            <h3 className="font-semibold text-cocoa-900 mb-1.5">Business Hours</h3>
            <div className="text-sm text-cocoa-800/80 space-y-0.5">
              {business.hours.map((h) => (
                <p key={h.days}>
                  {h.days}: {h.time}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={generalOrderUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-sm font-semibold uppercase tracking-widest text-white shadow-md transition-all hover:brightness-95 hover:shadow-lg hover:-translate-y-0.5"
          >
            <MessageCircle className="w-5 h-5" />
            Chat on WhatsApp
          </a>
          <div className="flex items-center gap-3">
            <a
              href={business.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-cocoa-800 shadow-sm ring-1 ring-blush-100 transition-all hover:bg-[#1877F2] hover:text-white hover:-translate-y-0.5"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href={business.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-cocoa-800 shadow-sm ring-1 ring-blush-100 transition-all hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white hover:-translate-y-0.5"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

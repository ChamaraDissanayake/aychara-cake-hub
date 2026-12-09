import { MessageCircle, ChevronDown } from "lucide-react";
import { generalOrderUrl } from "../utils/whatsapp";

const HERO_IMAGE =
  "https://images.pexels.com/photos/15370216/pexels-photo-15370216.jpeg?auto=compress&cs=tinysrgb&w=1600";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src={HERO_IMAGE}
          alt=""
          className="w-full h-full object-cover"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cream-50 via-cream-50/85 to-cream-50/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-cream-50 via-transparent to-cream-50/60" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
        <div className="max-w-2xl">
          <p className="animate-fade-up font-script text-4xl sm:text-5xl text-blush-500 mb-2">
            Welcome to our bakery
          </p>
          <h1 className="animate-fade-up delay-100 font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.1] text-cocoa-900 mb-6">
            Sweet Moments,
            <span className="block text-blush-600 italic">Beautifully Crafted</span>
          </h1>
          <p className="animate-fade-up delay-200 text-lg text-cocoa-800 leading-relaxed mb-10 max-w-xl">
            Freshly made, handcrafted cakes for every special occasion — baked with love,
            the finest ingredients and a little magic in every layer.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#collection"
              className="inline-flex items-center justify-center rounded-full bg-cocoa-900 px-8 py-4 text-sm font-semibold uppercase tracking-widest text-cream-50 shadow-md transition-all hover:bg-cocoa-800 hover:shadow-lg hover:-translate-y-0.5"
            >
              Explore Our Cakes
              <ChevronDown className="ml-2 w-4 h-4" />
            </a>
            <a
              href={generalOrderUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-cocoa-900/15 bg-white/70 backdrop-blur px-8 py-4 text-sm font-semibold uppercase tracking-widest text-cocoa-900 transition-all hover:border-blush-400 hover:text-blush-600 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              Order via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

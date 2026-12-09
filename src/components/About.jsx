import { CakeSlice, HandHeart, Palette, Sparkles, PartyPopper } from "lucide-react";

const ABOUT_IMAGE = "/ayesha_cake.jpg";

const highlights = [
  { icon: CakeSlice, title: "Fresh Ingredients", text: "Real butter, free-range eggs and premium chocolate in every bake." },
  { icon: HandHeart, title: "Handmade Daily", text: "Every cake is baked and decorated by hand, never mass-produced." },
  { icon: Palette, title: "Custom Designs", text: "Your theme, colours and message — designed around your vision." },
  { icon: Sparkles, title: "Attention to Detail", text: "From sugar flowers to gold leaf, no detail is too small." },
  { icon: PartyPopper, title: "Every Occasion", text: "Birthdays, weddings, anniversaries and sweet everyday moments." },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-5 -left-5 w-28 h-28 rounded-[2rem] bg-blush-100 -z-0 hidden sm:block" aria-hidden="true" />
            <img
              src={ABOUT_IMAGE}
              alt="Our baker hand-decorating a fresh cream cake in the kitchen"
              loading="lazy"
              className="relative rounded-[2rem] shadow-lg w-full aspect-[4/3] object-cover"
            />
            <div className="absolute -bottom-6 -right-4 sm:-right-6 rounded-2xl bg-white shadow-lg px-6 py-4 text-center">
              <p className="font-display text-3xl font-semibold text-blush-600">5+</p>
              <p className="text-xs uppercase tracking-widest text-cocoa-800/70">Years of Baking</p>
            </div>
          </div>

          <div>
            <p className="font-script text-4xl text-blush-500 mb-2">Our Story</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-cocoa-900 mb-6">
              Baked With Passion, Served With Joy
            </h2>
            <p className="text-cocoa-800/85 leading-relaxed mb-8">
              What began as a home kitchen filled with the smell of vanilla has grown into a
              beloved cake studio. We believe every celebration deserves a centrepiece worth
              gathering around — so we pour the same care into a single cupcake as we do into
              a five-tier wedding cake.
            </p>

            <ul className="space-y-5">
              {highlights.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <span className="w-11 h-11 rounded-full bg-blush-100 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-blush-600" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-cocoa-900">{title}</h3>
                    <p className="text-sm text-cocoa-800/75 leading-relaxed">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

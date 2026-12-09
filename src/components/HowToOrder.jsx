import { Cake, MessageCircle, ClipboardCheck } from "lucide-react";

const steps = [
  {
    icon: Cake,
    step: "01",
    title: "Browse Our Collection",
    text: "Explore our cake gallery and find the perfect design for your celebration — or bring us your own idea.",
  },
  {
    icon: MessageCircle,
    step: "02",
    title: "Message Us on WhatsApp",
    text: "Tap the order button on any cake to open a chat with us. We'll reply quickly with availability.",
  },
  {
    icon: ClipboardCheck,
    step: "03",
    title: "Confirm & Collect",
    text: "We confirm your customisations, final price and collection or delivery arrangements. That's it!",
  },
];

export default function HowToOrder() {
  return (
    <section className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="font-script text-4xl text-blush-500 mb-2">Simple & Sweet</p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-cocoa-900">
            How to Order
          </h2>
        </div>

        <ol className="grid md:grid-cols-3 gap-8 md:gap-6 relative">
          <div className="hidden md:block absolute top-10 left-[18%] right-[18%] border-t-2 border-dashed border-blush-200" aria-hidden="true" />
          {steps.map(({ icon: Icon, step, title, text }) => (
            <li key={step} className="relative text-center">
              <div className="relative inline-flex mb-5">
                <span className="w-20 h-20 rounded-full bg-blush-500 shadow-lg shadow-blush-200 flex items-center justify-center">
                  <Icon className="w-8 h-8 text-white" />
                </span>
                <span className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-gold-400 flex items-center justify-center text-xs font-bold text-cocoa-900">
                  {step}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-cocoa-900 mb-2">{title}</h3>
              <p className="text-sm text-cocoa-800/75 leading-relaxed max-w-xs mx-auto">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

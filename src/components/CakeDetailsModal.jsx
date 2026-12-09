import { useState, useEffect, useCallback } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Clock,
  Sparkles,
  CakeSlice,
  Weight,
} from "lucide-react";
import { formatPrice } from "../utils/currency";
import { cakeOrderUrl } from "../utils/whatsapp";

export default function CakeDetailsModal({ cake, onClose }) {
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    setImageIndex(0);
  }, [cake.id]);

  const nextImage = useCallback(
    () => setImageIndex((i) => (i + 1) % cake.images.length),
    [cake.images.length]
  );
  const prevImage = useCallback(
    () => setImageIndex((i) => (i - 1 + cake.images.length) % cake.images.length),
    [cake.images.length]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, nextImage, prevImage]);

  if (!cake) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${cake.name} details`}
    >
      <div
        className="absolute inset-0 bg-cocoa-950/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <div className="relative w-full max-w-4xl max-h-[92vh] sm:max-h-[90vh] bg-cream-50 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden animate-modal-in flex flex-col">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-cocoa-900 shadow-md transition-transform hover:scale-105"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto flex-1 md:grid md:grid-cols-2">
          <div className="md:sticky md:top-0 md:self-start">
            <div className="relative aspect-[4/3] md:aspect-square bg-blush-100">
              <img
                key={cake.images[imageIndex]}
                src={cake.images[imageIndex]}
                alt={`${cake.name} — photo ${imageIndex + 1} of ${cake.images.length}`}
                className="w-full h-full object-cover"
              />
              {cake.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevImage}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-cocoa-900 shadow-md transition-all hover:bg-white hover:scale-105"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-cocoa-900 shadow-md transition-all hover:bg-white hover:scale-105"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-cocoa-950/60 text-white text-xs px-3 py-1">
                    {imageIndex + 1} / {cake.images.length}
                  </span>
                </>
              )}
            </div>

            {cake.images.length > 1 && (
              <div className="flex gap-2.5 p-4 bg-white">
                {cake.images.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => setImageIndex(i)}
                    aria-label={`Show photo ${i + 1}`}
                    aria-pressed={i === imageIndex}
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden ring-2 transition-all ${
                      i === imageIndex
                        ? "ring-blush-500 opacity-100"
                        : "ring-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" loading="lazy" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="rounded-full bg-blush-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-blush-600">
                  {cake.category}
                </span>
                <span className="rounded-full bg-cream-200 px-3 py-1 text-[11px] font-semibold tracking-widest text-cocoa-800">
                  Ref: {cake.id}
                </span>
              </div>
              <h3 className="font-display text-3xl font-semibold text-cocoa-900 leading-tight">
                {cake.name}
              </h3>
              <p className="mt-3 text-cocoa-800/85 leading-relaxed">{cake.description}</p>
            </div>

            <div className="rounded-2xl bg-white p-5 ring-1 ring-blush-100">
              <p className="text-xs uppercase tracking-widest text-cocoa-800/60 mb-1">Starting from</p>
              <p className="font-display text-3xl font-semibold text-blush-600">
                {formatPrice(cake.price)}
              </p>
              <div className="mt-4 space-y-2.5 text-sm text-cocoa-800">
                <p className="flex items-start gap-2.5">
                  <CakeSlice className="w-4 h-4 mt-0.5 text-gold-500 shrink-0" />
                  <span>
                    <strong className="font-semibold">Flavours:</strong> {cake.flavours.join(", ")}
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Weight className="w-4 h-4 mt-0.5 text-gold-500 shrink-0" />
                  <span>
                    <strong className="font-semibold">Sizes:</strong> {cake.weights.join(" • ")}
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 mt-0.5 text-gold-500 shrink-0" />
                  <span>
                    <strong className="font-semibold">Advance ordering:</strong> {cake.leadTime}
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 mt-0.5 text-gold-500 shrink-0" />
                  <span>
                    <strong className="font-semibold">Customisation:</strong>{" "}
                    {cake.customisation
                      ? "Fully customisable — colours, message and decorations."
                      : "Served as pictured, ready to order."}
                  </span>
                </p>
              </div>
            </div>

            <a
              href={cakeOrderUrl(cake)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-sm font-semibold uppercase tracking-widest text-white shadow-md transition-all hover:brightness-95 hover:shadow-lg hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5" />
              Order This Cake on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

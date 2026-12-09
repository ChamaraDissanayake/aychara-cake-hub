import { formatPrice } from "../utils/currency";

function CakeImage({ src, alt, className }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={(e) => {
        if (!e.currentTarget.dataset.fallback) {
          e.currentTarget.dataset.fallback = "1";
          e.currentTarget.src =
            "https://images.pexels.com/photos/15370216/pexels-photo-15370216.jpeg?auto=compress&cs=tinysrgb&w=1200";
        } else {
          e.currentTarget.style.visibility = "hidden";
        }
      }}
    />
  );
}

export default function CakeCard({ cake, onSelect }) {
  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`View details of ${cake.name}`}
      onClick={() => onSelect(cake)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(cake);
        }
      }}
      className="group cursor-pointer bg-white rounded-3xl overflow-hidden shadow-sm ring-1 ring-blush-100/60 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-blush-500"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-blush-50">
        <CakeImage
          src={cake.images[0]}
          alt={cake.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {cake.badge && (
          <span className="absolute top-4 left-4 rounded-full bg-gold-400/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cocoa-900 shadow-sm">
            {cake.badge}
          </span>
        )}
      </div>

      <div className="p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-blush-500 mb-1.5">
          {cake.category}
        </p>
        <h3 className="font-display text-xl font-semibold text-cocoa-900 leading-snug mb-2">
          {cake.name}
        </h3>
        <p className="text-sm text-cocoa-800/80 leading-relaxed line-clamp-2 mb-4">
          {cake.shortDescription}
        </p>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-cocoa-800/60">Starting from</p>
            <p className="font-display text-lg font-semibold text-cocoa-900">
              {formatPrice(cake.price)}
            </p>
          </div>
          <span className="inline-flex items-center rounded-full border border-blush-300 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blush-600 transition-colors group-hover:bg-blush-500 group-hover:text-white group-hover:border-blush-500">
            View Details
          </span>
        </div>
      </div>
    </article>
  );
}

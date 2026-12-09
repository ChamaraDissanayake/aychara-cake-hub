import { useMemo, useState, useEffect } from "react";
import { Search } from "lucide-react";
import { cakes, cakeCategories } from "../data/cakes";
import CakeCard from "./CakeCard";

export default function CakeGallery({ onSelectCake }) {
  const [activeCategory, setActiveCategory] = useState("All Cakes");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cakes.filter((cake) => {
      const inCategory =
        activeCategory === "All Cakes" || cake.category === activeCategory;
      const matchesQuery =
        !q ||
        cake.name.toLowerCase().includes(q) ||
        cake.category.toLowerCase().includes(q) ||
        cake.shortDescription.toLowerCase().includes(q);
      return inCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <section id="collection" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="font-script text-4xl text-blush-500 mb-2">Our Collection</p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold text-cocoa-900">
            Cakes Made With Love
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-cocoa-800/75 leading-relaxed">
            Browse our signature creations — every cake is baked fresh to order and can be
            customised for your celebration. Click any cake to see the full details.
          </p>
        </div>

        <div className="flex flex-col gap-6 mb-10">
          <div className="relative max-w-md mx-auto w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cocoa-800/40" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cakes by name or category..."
              aria-label="Search cakes"
              className="w-full rounded-full border border-blush-200 bg-cream-50 py-3 pl-12 pr-5 text-sm text-cocoa-900 placeholder:text-cocoa-800/40 focus:outline-none focus:ring-2 focus:ring-blush-400 focus:border-transparent transition-shadow"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2.5">
            {cakeCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
                  activeCategory === category
                    ? "bg-blush-500 text-white shadow-md shadow-blush-200"
                    : "bg-cream-100 text-cocoa-800 hover:bg-blush-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((cake) => (
              <CakeCard key={cake.id} cake={cake} onSelect={onSelectCake} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="font-display text-2xl text-cocoa-900 mb-2">No cakes found</p>
            <p className="text-cocoa-800/70">
              Try a different search term or category — or ask us about a custom creation!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

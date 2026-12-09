# Project memory

## Product intent & audience

- "Aychara Cake Hub" — an elegant cake showcase website for a bakery (Sri Lanka, LKR pricing). Previously placeholder-named "Velvet & Crumb"; renamed via single config.
- Customers browse cakes, filter/search, view details, and order via WhatsApp. No backend, login, or payment flow.

## Brand personality & voice

- Elegant, warm, artisanal; premium but friendly bakery tone.

## Visual design & UX direction

- Palette: blush pink, cream, gold accents.
- Hero with real cake photography; full-bleed imagery, soft/luxurious feel.
- Cake gallery grid with category filter chips (Birthday, Wedding, Anniversary, Cupcakes, Chocolate, Custom — generated from data) + live search.
- Click-to-open details modal: large photo viewer, thumbnails, prev/next arrows with keyboard navigation, description, flavours, sizes, LKR price, lead time, WhatsApp order button with pre-filled message ("Hi Aychara Cake Hub! I'd like to order a cake…" + cake name + reference code).
- Sections: Hero, Cake Collection, About Us, 3-step "How to Order", Contact; sticky nav with mobile hamburger menu, floating WhatsApp button, footer with auto-updating copyright year.
- Craft details: image fallbacks, lazy loading, SEO/Open Graph tags.

## Decisions, constraints & rationale

- Single config file for business name, phone, WhatsApp, and social handles — the rename to "Aychara Cake Hub" propagated through it, plus `index.html` title and Open Graph tags.
- Social links set to https://www.facebook.com/profile.php?id=61593617753774 and https://www.instagram.com/ayeshakoralegama/.
- Cakes defined in a data file; 13 sample entries; adding a cake = one data entry.
- WhatsApp chosen as the sole ordering channel (no cart/checkout).
- Built in vite-react per `.bolt/prompt` (JSX, Tailwind, lucide-react, `@/` alias).

## Open questions & assumptions

- Phone/WhatsApp number and cake data remain placeholder sample content pending real values.
- Actual Facebook/Instagram handles unconfirmed — user may correct them.
- No visual preview verified in build environment; awaiting user review.
- Exact ChatGPT-share spec content beyond the summarized features is unknown; design details beyond palette/sections were inferred.
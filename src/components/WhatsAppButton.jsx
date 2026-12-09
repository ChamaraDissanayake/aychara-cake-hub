import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { generalOrderUrl } from "../utils/whatsapp";

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={generalOrderUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order via WhatsApp"
      className={`fixed bottom-6 right-6 z-30 flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-4 text-white shadow-xl transition-all duration-300 hover:brightness-95 hover:scale-105 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <MessageCircle className="w-6 h-6" />
      <span className="hidden sm:inline text-sm font-semibold uppercase tracking-wide">Order Now</span>
    </a>
  );
}

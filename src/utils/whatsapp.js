import { business } from "../config/business";

export function whatsappUrl(message) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${business.whatsapp}?text=${text}`;
}

export function generalOrderUrl() {
  return whatsappUrl(
    `Hi ${business.name}! I'd like to order a cake. Could you please help me with the details?`
  );
}

export function cakeOrderUrl(cake) {
  return whatsappUrl(
    `Hi! I'm interested in ordering the ${cake.name} (${cake.id}). Could you please provide more details?`
  );
}

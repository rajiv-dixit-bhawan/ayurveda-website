export const PHONE_NUMBER = "918409044841";
export const PHONE_DISPLAY = "+91 8409044841";
export const EMAIL = "rajivdixitayurveda2026@gmail.com";
export const ADDRESS = "Rajiv Dixit Bhawan, Panchayanpur, Roorkee, Uttarakhand - 249005";

export const WHATSAPP_MESSAGES = {
  hero: "Namaste! Mujhe Maha Rasendra Chudamani ke baare mein jaankari chahiye.",
  problem: "Namaste! Main apni wellness ke baare mein salah lena chahta hoon.",
  expert: "Namaste! Mujhe pack selection mein madad chahiye.",
  sticky: "Namaste! Mujhe aapke product ke baare mein baat karni hai.",
  final: "Namaste! Main order karna chahta hoon — please guide karein.",
};

export function getWhatsAppUrl(source: keyof typeof WHATSAPP_MESSAGES = "hero") {
  const message = encodeURIComponent(WHATSAPP_MESSAGES[source]);
  return `https://wa.me/${PHONE_NUMBER}?text=${message}`;
}

export const PRICING = {
  mrp: 3490,
  single: {
    price: 2490,
    perMonth: 2490,
    savings: 1000,
    label: "1 Month",
    tag: "Starter",
    features: ["1 bottle", "Free delivery"],
  },
  three: {
    price: 6990,
    perMonth: 2330,
    savings: 3480,
    label: "3 Months",
    tag: "Most Popular",
    features: ["3 bottles", "Free delivery", "Priority dispatch", "Expert WhatsApp guide"],
  },
  six: {
    price: 12990,
    perMonth: 2165,
    savings: 8010,
    label: "6 Months",
    tag: "Best Value",
    features: ["6 bottles", "Free delivery", "Priority dispatch", "Expert WhatsApp guide", "Bonus: Vitality Oil"],
  },
};

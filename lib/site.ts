
// ===== Edit these values for your blog =====
export const site = {
  name: "Easy Home Recipes",
  tagline: "Easy home recipes for every day",
  description:
    "Quick, family-friendly dishes with clear step-by-step instructions, ingredient lists, cooking times and nutrition info.",
  // Set NEXT_PUBLIC_SITE_URL in Vercel (e.g. https://easyhomerecipe.com)
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  author: "Easy Home Recipes Team",
  // Google AdSense publisher ID, e.g. "ca-pub-1234567890123456" (leave empty until approved)
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "",
  // Google Analytics 4 ID, e.g. "G-XXXXXXX"
  gaId: process.env.NEXT_PUBLIC_GA_ID || "G-M8K3BM6XMP",
  categories: [
    { slug: "breakfast", name: "Breakfast" },
    { slug: "dinner", name: "Dinner" },
    { slug: "desserts", name: "Desserts" },
    { slug: "healthy", name: "Healthy" },
    { slug: "moroccan", name: "Moroccan" },
    { slug: "holiday", name: "Holiday" },
  ],
};

export function categoryName(slug: string) {
  return site.categories.find((c) => c.slug === slug)?.name ?? slug;
}


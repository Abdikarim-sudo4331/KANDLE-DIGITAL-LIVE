// Portfolio projects shown on /portfolio and in the "Recent Work" strip on Home.
// Logos (and the Wellstone photo) load from each client's live site; other covers are local screenshots.
import iagCover from "@assets/portfolio_iag_cover.jpg";
import viplusCover from "@assets/portfolio_viplus_cover.jpg";

export type Project = {
  slug: string;
  client: string;
  shortName: string;
  category: string;
  industry: string;
  location: string;
  url: string;
  domain: string;
  logo?: string;
  cover?: string;
  /** "photo" uses the cover image; "system" renders a built-in dashboard mockup */
  visual: "photo" | "system";
  accent: string; // tailwind gradient classes for the logo fallback / overlay
  summary: string;
  highlights: string[];
  delivered: string[];
};

export const projects: Project[] = [
  {
    slug: "wellstone-developers",
    client: "Wellstone Developers Ltd",
    shortName: "Wellstone",
    category: "Website & Brand Awareness",
    industry: "Real Estate",
    location: "Nyali, Mombasa",
    url: "https://wellstonedevelopers.com",
    domain: "wellstonedevelopers.com",
    logo: "https://wellstonedevelopers.com/wp-content/themes/wellstone/assets/img/logo.png",
    cover: "https://wellstonedevelopers.com/wp-content/themes/wellstone/assets/img/hero-towers.jpg",
    visual: "photo",
    accent: "from-amber-500 to-orange-600",
    summary:
      "Wellstone builds contemporary apartment towers in Nyali. We launched their website and brand awareness push for A.K Apartment: two 12+ floor towers with 2 and 3-bedroom homes, a pool, gym and rooftop terraces.",
    highlights: [
      "Showcases A.K Apartment's 2-bed (120 sq m) and 3-bed (260 sq m) units with 3D floor plans",
      "Gallery, amenities and pricing built to turn visitors into site-visit enquiries",
      "Brand awareness content to put the project in front of Mombasa buyers",
    ],
    delivered: ["Website", "Brand Awareness", "3D Floor Plans", "Hosting & Domain"],
  },
  {
    slug: "ibrahim-adde-group",
    client: "Ibrahim Adde Group",
    shortName: "IAG",
    category: "Real Estate Management System",
    industry: "Real Estate Development",
    location: "Nairobi, Kenya",
    url: "https://ibrahimaddegroup.com",
    domain: "ibrahimaddegroup.com",
    logo: "https://ibrahimaddegroup.com/front-end/images/logo-top-01.png",
    cover: iagCover,
    visual: "photo",
    accent: "from-cyan-500 to-blue-600",
    summary:
      "Ibrahim Adde Group develops apartments across Kilimani, Parklands, Eastleigh and South C. We built the real estate management system the team uses to run the whole company day to day.",
    highlights: [
      "One system to manage the company's daily activities, end to end",
      "Supports a growing portfolio: Infinity Tower, Tranquil Towers, Serenity Towers, Parklane Residency and more",
      "Built around how the team actually works across their Nairobi offices",
    ],
    delivered: ["Custom Software", "Management System", "Business Dashboard"],
  },
  {
    slug: "viplus-east-africa",
    client: "ViPlus East Africa",
    shortName: "ViPlus",
    category: "Website",
    industry: "Infant Nutrition",
    location: "Nairobi, Kenya",
    url: "https://vipluseastafrica.co.ke",
    domain: "vipluseastafrica.co.ke",
    cover: viplusCover,
    visual: "photo",
    accent: "from-sky-500 to-indigo-600",
    summary:
      "ViPlus East Africa (Mideeye Enterprises) is the sole Kenyan agent for ViPlus Dairy, a premium baby formula made in Australia. We built the website that introduces the brand and its three formula stages to Kenyan parents.",
    highlights: [
      "Product pages for Stage 1 (0-6 months), Stage 2 (6-12 months) and Stage 3 (12+ months)",
      "Tells the Australian dairy story behind the formula to build parent trust",
      "Fast, mobile-first build for parents browsing on their phones",
    ],
    delivered: ["Website", "Product Showcase", "Mobile-First Design"],
  },
];

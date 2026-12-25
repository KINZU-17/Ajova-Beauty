import { BRANCH_BY_ID } from "./branches.js";

// Optional `price` (integer KES) and `duration` (minutes) stay null until confirmed by Ajova.
// Once populated, prices, durations, and running totals render automatically.
export const GROUPS = [
  {
    id: "nails",
    title: "Nails and extensions",
    kicker: "The nail edit",
    lede: "Shape, colour and detail — made personal.",
    image: "/media/nails.jpg",
    imageAlt: "Almond nails in lilac and deep purple with fine gold lines",
    services: [
      { id: "manicure", name: "Manicure", detail: "Groomed nails and cuticles, finished your way.", price: null, duration: null },
      { id: "pedicure", name: "Pedicure", detail: "A considered refresh for feet and toes.", price: null, duration: null },
      { id: "acrylic", name: "Acrylic", detail: "Structured length with your preferred shape.", price: null, duration: null },
      { id: "gumgel", name: "Gumgel", detail: "Sculpted extensions with a tailored finish.", price: null, duration: null },
      { id: "nail-art", name: "Nail art", detail: "From subtle accents to a full statement set.", price: null, duration: null },
    ],
  },
  {
    id: "eyes",
    title: "Lashes and brows",
    kicker: "The eye edit",
    lede: "Soft definition. A little everyday drama.",
    image: "/media/lashes.jpg",
    imageAlt: "Close portrait of full eyelash extensions and shaped brows",
    services: [
      { id: "lash-extensions", name: "Eyelash extensions", detail: "From soft and fluttery to a fuller finish.", price: null, duration: null },
      { id: "lash-refill", name: "Lash refill", detail: "Ask your artist when to return and how to keep the look.", price: null, duration: null },
      { id: "microshading", name: "Eyebrow microshading", detail: "Shape and tone, discussed in consultation.", price: null, duration: null },
    ],
  },
  {
    id: "ink",
    title: "Skin and body art",
    kicker: "Skin and self-expression",
    lede: "A fresh canvas. A signature mark.",
    image: "/media/ink.jpg",
    imageAlt: "Floral and fern tattoo sleeve on an upper arm",
    services: [
      { id: "facial", name: "Skincare facial", detail: "A skin ritual chosen after a short consultation.", price: null, duration: null },
      { id: "temp-tattoo", name: "Temporary tattoo", detail: "Try a new detail with a non-permanent design.", price: null, duration: null },
      { id: "tattoo", name: "Permanent tattoo", detail: "Design and placement planned with your artist. A consultation is recommended.", price: null, duration: null },
    ],
  },
  {
    id: "self",
    title: "Piercings and dreadlocks",
    kicker: "Individual expression",
    lede: "Distinctive details. Unmistakably you.",
    image: "/media/locs.jpg",
    imageAlt: "Portrait with long locs, pearl earrings and a lilac blouse",
    imageClass: "object-top",
    services: [
      { id: "ear-piercing", name: "Ear piercing", detail: "Placement, jewellery and care, talked through before you begin.", price: null, duration: null },
      { id: "body-piercing", name: "Body piercing", detail: "Ask about age, ID, suitability and healing before booking.", price: null, duration: null },
      { id: "dreadlocks", name: "Dreadlocks", detail: "Speak with the studio about starting or maintaining your locs.", price: null, duration: null },
    ],
  },
  {
    id: "salon",
    title: "Hair salon",
    kicker: "Ajova Salon",
    lede: "Wash, braid, treat and style. Pricing is confirmed when you book.",
    image: "/media/salon.jpg",
    imageAlt: "Portrait of a woman with sleek, freshly styled knotless box braids",
    imageClass: "object-[50%_18%]",
    services: [
      { id: "blowdry", name: "Wash and blow-dry", detail: "A clean wash and a finish that holds.", price: null, duration: null },
      { id: "braiding", name: "Braiding", detail: "Tell us the style you want and how long you can stay.", price: null, duration: null },
      { id: "treatment", name: "Hair treatment", detail: "Care chosen for what your hair needs that day.", price: null, duration: null },
      { id: "styling", name: "Styling", detail: "Set, finish or an occasion look.", price: null, duration: null },
    ],
  },
  {
    id: "barber",
    title: "Barber",
    kicker: "Ajova Barber",
    lede: "Cut, beard and lineup. Tell us how you like it kept.",
    image: "/media/barber.jpg",
    imageAlt: "Portrait of a man with a clean skin fade haircut, crisp lineup and trimmed beard",
    imageClass: "object-[50%_18%]",
    services: [
      { id: "haircut", name: "Haircut", detail: "Clean fade, shape and finish.", price: null, duration: null },
      { id: "beard", name: "Beard trim", detail: "Lined, even and tidy.", price: null, duration: null },
      { id: "shave", name: "Shave", detail: "A close, considered shave.", price: null, duration: null },
      { id: "lineup", name: "Line-up", detail: "Edges cleaned with precision.", price: null, duration: null },
    ],
  },
];

export const GROUP_BY_ID = Object.fromEntries(GROUPS.map((group) => [group.id, group]));
export const SERVICE_BY_ID = Object.fromEntries(
  GROUPS.flatMap((group) => group.services.map((service) => [service.id, service])),
);

export const TRIO_SERVICE_IDS = ["manicure", "pedicure", "lash-refill"];

export function groupsFor(branchId, serviceOverrides = {}) {
  return (BRANCH_BY_ID[branchId]?.groupIds ?? [])
    .map((id) => GROUP_BY_ID[id])
    .filter(Boolean)
    .map((group) => ({
      ...group,
      services: group.services.map((service) =>
        serviceOverrides[service.id] ? { ...service, ...serviceOverrides[service.id] } : service,
      ),
    }));
}

export const HOURS = { label: "8.30 am – 9.00 pm", openMinutes: 8 * 60 + 30, closeMinutes: 21 * 60 };

export const BRANCHES = [
  {
    id: "barber",
    name: "Ajova Barber",
    kind: "Barber shop",
    street: "Mwananchi Rd, Syokimau",
    map: { lat: -1.3626019, lng: 36.9223147 },
    phone: { tel: "+254756527752", wa: "254756527752", display: "0756 527 752" },
    groupIds: ["barber"],
  },
  {
    id: "salon",
    name: "Ajova Salon",
    kind: "Hair salon",
    street: "Mwananchi Rd, Syokimau",
    map: { lat: -1.3626019, lng: 36.9223147 },
    phone: { tel: "+254756527752", wa: "254756527752", display: "0756 527 752" },
    groupIds: ["salon"],
  },
  {
    id: "studio",
    name: "Ajova Studio",
    kind: "Nails, tattoos & the full edit",
    street: "Katani Rd, Syokimau",
    map: { lat: -1.3728251, lng: 36.9347159 },
    phone: { tel: "+254184604177", wa: "254184604177", display: "0184 604 177" },
    groupIds: ["nails", "eyes", "ink", "self", "salon", "barber"],
  },
];

export const GROUPS = [
  {
    id: "nails",
    title: "Nails and extensions",
    kicker: "The nail edit",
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
    services: [
      { id: "facial", name: "Skincare facial", detail: "A skin ritual chosen after a short consultation.", price: null, duration: null },
      { id: "temp-tattoo", name: "Temporary tattoo", detail: "Try a new detail with a non-permanent design.", price: null, duration: null },
      { id: "tattoo", name: "Permanent tattoo", detail: "Design and placement planned with your artist.", price: null, duration: null },
    ],
  },
  {
    id: "self",
    title: "Piercings and dreadlocks",
    kicker: "Individual expression",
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
    services: [
      { id: "haircut", name: "Haircut", detail: "Clean fade, shape and finish.", price: null, duration: null },
      { id: "beard", name: "Beard trim", detail: "Lined, even and tidy.", price: null, duration: null },
      { id: "shave", name: "Shave", detail: "A close, considered shave.", price: null, duration: null },
      { id: "lineup", name: "Line-up", detail: "Edges cleaned with precision.", price: null, duration: null },
    ],
  },
];

export function createSeedData() {
  return {
    branches: structuredClone(BRANCHES),
    groups: structuredClone(GROUPS),
    staff: [],
    bookings: [],
    payments: [],
  };
}

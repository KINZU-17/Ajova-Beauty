export const LOOKS = [
  { id: "lilac-almond", name: "Lilac gold almond", image: "/media/nails.jpg", alt: "Lilac and deep purple almond nails with gold line work", serviceId: "nail-art", line: "Nail art", branchId: "studio" },
  { id: "clean-fade", name: "Clean skin fade", image: "/media/barber.jpg", alt: "Clean realistic skin fade haircut with crisp lineup and trimmed beard", serviceId: "haircut", line: "Haircut & lineup", branchId: "barber", imageClass: "object-top" },
  { id: "sleek-braids", name: "Knotless braids", image: "/media/salon.jpg", alt: "Sleek knotless box braids draped over one shoulder", serviceId: "braiding", line: "Braiding", branchId: "salon", imageClass: "object-top" },
  { id: "terracotta-gloss", name: "Terracotta gloss", image: "/media/terra.jpg", alt: "Glossy terracotta almond nails with a single gold accent", serviceId: "nail-art", line: "Nail art", branchId: "studio" },
  { id: "soft-lashes", name: "Soft lash set", image: "/media/lashes.jpg", alt: "Full, soft eyelash extensions", serviceId: "lash-extensions", line: "Eyelash extensions", branchId: "studio" },
  { id: "evening-glow", name: "Evening glow", image: "/media/glow.jpg", alt: "Glowing skin, defined brows and lashes", serviceId: "facial", line: "Skincare facial", branchId: "studio" },
  { id: "botanical-sleeve", name: "Botanical sleeve", image: "/media/ink.jpg", alt: "Botanical tattoo with ferns and flowers", serviceId: "tattoo", line: "Permanent tattoo", branchId: "studio" },
  { id: "fresh-glow", name: "Fresh glow", image: "/media/skin.jpg", alt: "Bare glowing skin, eyes closed, hand at the neck", serviceId: "facial", line: "Skincare facial", branchId: "studio" },
  { id: "long-locs", name: "Long locs", image: "/media/locs.jpg", alt: "Long locs styled over one shoulder", serviceId: "dreadlocks", line: "Dreadlocks", branchId: "studio", imageClass: "object-top" },
];

export const LOOK_BY_ID = Object.fromEntries(LOOKS.map((look) => [look.id, look]));

export const GALLERY_CATEGORIES = ["All", "Nails", "Barber", "Hair", "Lashes & Skin", "Ink & Locs"];

// Photo-only gallery — zero posters, standees, booklet pages, or social graphics.
export const GALLERY = [
  { src: "/media/nails.jpg", alt: "Lilac and purple almond nails with gold detail", caption: "Nail artistry", category: "Nails" },
  { src: "/media/barber.jpg", alt: "Clean skin fade haircut with crisp hairline lineup and beard trim", caption: "Clean skin fade", category: "Barber", imageClass: "object-top" },
  { src: "/media/salon.jpg", alt: "Freshly styled knotless box braids over the shoulder", caption: "Knotless braids", category: "Hair", imageClass: "object-top" },
  { src: "/media/terra.jpg", alt: "Glossy terracotta nails with a gold accent", caption: "Terracotta gloss", category: "Nails" },
  { src: "/media/lashes.jpg", alt: "Soft eyelash extensions and shaped brows", caption: "Lashes and brows", category: "Lashes & Skin" },
  { src: "/media/ink.jpg", alt: "Botanical tattoo with fine fern and flower detail", caption: "Botanical ink", category: "Ink & Locs" },
  { src: "/media/skin.jpg", alt: "Glowing skin and a calm facial moment", caption: "Skin ritual", category: "Lashes & Skin" },
  { src: "/media/locs.jpg", alt: "Long locs styled over one shoulder", caption: "Locs and adornment", category: "Ink & Locs", imageClass: "object-top" },
  { src: "/media/glow.jpg", alt: "Warm beauty portrait with luminous skin", caption: "Evening glow", category: "Lashes & Skin" },
];

export const HOURS_LABEL = "8.30 am – 9.00 pm";
export const OPEN_MIN = 8 * 60 + 30;
export const CLOSE_MIN = 21 * 60;

// Branch phone numbers — Barber & Salon share Mwananchi Rd; Studio has Katani Rd.
export const MWANANCHI_PHONE = {
  tel: "+254756527752",
  wa: "254756527752",
  display: "0756 527 752",
};

export const STUDIO_PHONE = {
  tel: "+254184604177",
  wa: "254184604177",
  display: "0184 604 177",
};

export const PHONE_TEL = STUDIO_PHONE.tel;
export const PHONE_WA = STUDIO_PHONE.wa;
export const PHONE_DISPLAY = STUDIO_PHONE.display;

// Exact Google Maps pins:
// Mwananchi Rd: https://maps.app.goo.gl/Dfetc44GbRxnXczT8
// Katani Rd:    https://maps.app.goo.gl/uAAYmwAapcdnqdnP9
const MWANANCHI_PIN = { lat: -1.3626019, lng: 36.9223147 };
const KATANI_PIN = { lat: -1.3728251, lng: 36.9347159 };

export const BRANCHES = [
  {
    id: "barber",
    name: "Ajova Barber",
    kind: "Barber shop",
    street: "Mwananchi Rd, Syokimau",
    map: MWANANCHI_PIN,
    mapLink: "https://maps.app.goo.gl/Dfetc44GbRxnXczT8",
    phone: MWANANCHI_PHONE,
    note: "Precision cuts, skin fades, beards and crisp line-ups on Mwananchi Road.",
    image: "/media/barber.jpg",
    imageAlt: "Clean realistic skin fade haircut with crisp hairline lineup",
    imageClass: "object-top",
    groupIds: ["barber"],
  },
  {
    id: "salon",
    name: "Ajova Salon",
    kind: "Hair salon",
    street: "Mwananchi Rd, Syokimau",
    map: MWANANCHI_PIN,
    mapLink: "https://maps.app.goo.gl/Dfetc44GbRxnXczT8",
    phone: MWANANCHI_PHONE,
    note: "Hair only — wash, blow-dry, braiding, deep treatments and occasion styling.",
    image: "/media/salon.jpg",
    imageAlt: "Sleek freshly styled knotless box braids draped over the shoulder",
    imageClass: "object-top",
    groupIds: ["salon"],
  },
  {
    id: "studio",
    name: "Ajova Studio",
    kind: "Nails, tattoos & the full edit",
    street: "Katani Rd, Syokimau",
    map: KATANI_PIN,
    mapLink: "https://maps.app.goo.gl/uAAYmwAapcdnqdnP9",
    phone: STUDIO_PHONE,
    note: "Everything under one roof — nails, lashes, skin, tattoos, piercings and locs, plus hair and barbering.",
    image: "/media/ajova-studio-hero.jpg",
    imageAlt: "Ajova Studio editorial collage featuring nails, lashes, skin and tattoo artistry",
    imageClass: "object-center",
    groupIds: ["nails", "eyes", "ink", "self", "salon", "barber"],
  },
];

export const BRANCH_BY_ID = Object.fromEntries(BRANCHES.map((branch) => [branch.id, branch]));

export function validBranch(value) {
  return value === "barber" || value === "salon" || value === "studio";
}

// The supplied photos, by subject. Each has a 1600, an 800 and a 480 pixel file.
// pos: the part to keep in view when a wide photo is cropped.
const scene = (name, alt, pos = "50% 40%") => ({ src: `/images/scenes/${name}-1600.webp`, srcSet: `/images/scenes/${name}-480.webp 480w, /images/scenes/${name}-800.webp 800w, /images/scenes/${name}-1600.webp 1600w`, alt, pos });
const city = (name, alt, pos) => ({ src: `/images/cities-uk/${name}-1600.webp`, srcSet: `/images/cities-uk/${name}-480.webp 480w, /images/cities-uk/${name}-800.webp 800w, /images/cities-uk/${name}-1600.webp 1600w`, alt, pos });

export const SCENES = {
  team: scene("team-office", "Four people discussing plans around a laptop in an office", "50% 5%"),
  apartments: scene("brick-apartments", "A modern brick apartment block with balconies beside a garden", "75% 40%"),
  pastel: scene("pastel-street", "A street of pastel terraced houses with iron railings", "20% 40%"),
  newHomes: scene("new-homes", "A site manager holding plans in front of new brick homes", "78% 25%"),
  review: scene("laptop-review", "Two people comparing property figures on a laptop beside floor plans", "60% 5%"),
  renter: scene("renter-sofa", "A woman using a laptop on a sofa in a bright flat", "72% 40%"),
  agent: scene("agent-homeowner", "Two people talking outside the front door of a brick house", "75% 25%"),
  keys: scene("couple-keys", "A couple holding house keys outside a red brick terrace", "80% 25%"),
  terraces: scene("street-terraces", "A woman with a tablet on a street of brick terraces", "88% 0%"),
  arches: scene("street-arches", "A woman with a tablet on a tree-lined street of arched doorways", "82% 25%"),
  brickTerraces: scene("brick-terraces", "A row of red brick terraced houses on a hill", "40% 50%"),
  townhouses: scene("townhouses", "White townhouses with curved bays and iron balconies", "60% 60%"),

  // Real photos of each city, free to use under the Unsplash License (list in SOURCES_RECORD.md).
  london: city("london", "The Houses of Parliament and Big Ben beside the Thames in London", "70% 28%"),
  manchester: city("manchester", "Brick railway arches and new towers at Castlefield in Manchester", "50% 50%"),
  leeds: city("leeds", "Riverside flats and Crown Point Bridge on the River Aire in Leeds", "70% 55%"),
  newcastle: city("newcastle", "The Tyne Bridge and the red and white Swing Bridge in Newcastle", "60% 45%"),
  nottingham: city("nottingham", "The Council House on Old Market Square in Nottingham", "60% 60%"),
  glasgow: city("glasgow", "Glasgow City Chambers on George Square", "50% 45%"),
  edinburgh: city("edinburgh", "Old Town buildings and a church spire above autumn trees in Edinburgh", "70% 45%"),
  bristol: city("bristol", "A narrowboat and rows of coloured houses at Bristol Harbour", "60% 22%"),
};

// Covers for guides without a photo of their own, and the category headers.
export const TOPIC_SCENES = {
  "home-buying": "keys", "home-selling": "agent", renting: "renter", "property-investing": "review", "cost-of-living": "arches",
  "moving-house": "brickTerraces", "city-guides": "pastel", mortgages: "team", "property-laws-taxes": "townhouses", "property-market": "newHomes",
};

// The photo on each "Useful next" card, by address. No photo is used twice in a row
// of cards: a repeat takes the next one from SPARE.
const LINK_SCENES = {
  "/advisor/buying": "keys", "/advisor/selling": "agent", "/advisor/renting": "renter", "/advisor/investing": "review",
  "/calculators/mortgage": "team", "/calculators/roi": "apartments", "/calculators/uk-income-tax": "arches",
  "/top-uk-cities": "pastel", "/privacy-policy": "townhouses", "/terms-of-service": "brickTerraces", "/contact-us": "terraces",
};
const SPARE = ["pastel", "newHomes", "townhouses", "terraces", "apartments"];

export function linkScenes(hrefs) {
  const used = new Set();
  return hrefs.map((href) => {
    const [, area, slug] = href.split("/");
    const own = LINK_SCENES[href] || (area === "top-uk-cities" ? slug : TOPIC_SCENES[slug]);
    const name = own && !used.has(own) ? own : SPARE.find((n) => !used.has(n));
    used.add(name);
    return name;
  });
}

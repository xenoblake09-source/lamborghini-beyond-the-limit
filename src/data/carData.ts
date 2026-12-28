/**
 * All content for the site lives here: image manifest, specifications, copy
 * and photo credits.
 *
 * Specifications come from Lamborghini's published Revuelto data (launch press
 * document, 29 March 2023, and the current model brochure).
 */

/* ------------------------------------------------------------------ Images */

/** [intrinsic width, intrinsic height, width of the "-full" AVIF] */
export const images = {
  "hero-car": [2414, 1174, 2400],
  "side-profile": [2392, 600, 2392],
  front: [2400, 1708, 1920],
  rear: [2400, 1368, 1920],
  headlight: [2400, 1708, 1920],
  wheel: [1766, 1642, 1766],
  aero: [2400, 1572, 1920],
  engine: [1920, 2212, 1920],
  "form-stance": [2000, 2250, 1920],
  "form-aero": [2000, 2325, 1920],
  "form-lines": [2000, 2250, 1920],
  "form-light": [2000, 1800, 1920],
  "form-craft": [2000, 2250, 1920],
  cockpit: [2400, 1601, 1920],
  dashboard: [2400, 1742, 1920],
  display: [1920, 1691, 1920],
  "wheel-driver": [2400, 1708, 1920],
  materials: [2400, 1021, 1920],
  stage: [2400, 1675, 1920],
  "violet-front": [2400, 1600, 1920],
  "violet-rear": [2400, 1600, 1920],
  "white-rear": [2400, 1299, 1920],
  "orange-doors": [2400, 1980, 1920],
  "orange-nose": [2000, 2100, 1920],
  "orange-rear": [2400, 1260, 1920],
  final: [2400, 1800, 2400],
} as const satisfies Record<string, readonly [number, number, number]>;

export type ImageName = keyof typeof images;

/* -------------------------------------------------------------- Navigation */

export const sections = [
  { id: "performance", label: "Performance" },
  { id: "exterior", label: "Exterior" },
  { id: "design", label: "Design" },
  { id: "interior", label: "Interior" },
  { id: "gallery", label: "Gallery" },
] as const;

/* ------------------------------------------------------------- Performance */

export const power = {
  combined: 1015,
  v12: 825,
  electric: 190,
};

export const pace = {
  zeroToHundred: 2.5,
  topSpeed: 350,
  /** Marks on the speed scale, in km/h */
  marks: [
    { at: 0, note: "" },
    { at: 100, note: "2.5 s" },
    { at: 200, note: "under 7 s" },
    { at: 350, note: "and beyond" },
  ],
};

export const powertrain = [
  { term: "Engine", detail: "6,498.5 cm³ V12, naturally aspirated, 218 kg" },
  { term: "Engine output", detail: "825 CV at 9,250 rpm, 725 Nm at 6,750 rpm" },
  { term: "Rev limit", detail: "9,500 rpm" },
  { term: "Electric motors", detail: "Two on the front axle, one at the gearbox" },
  { term: "Battery", detail: "3.8 kWh lithium-ion, in the central tunnel" },
  { term: "Gearbox", detail: "Eight-speed dual-clutch, mounted transversely" },
  { term: "Drive", detail: "All four wheels, with electric torque vectoring" },
  { term: "Weight to power", detail: "1.75 kg per CV, dry" },
];

/* ---------------------------------------------------------------- Exterior */

export const dimensions = {
  length: "4,947 mm",
  wheelbase: "2,779 mm",
  height: "1,160 mm",
};

/* ------------------------------------------------------------------ Design */

export const designStudies: {
  image: ImageName;
  title: string;
  text: string;
  alt: string;
}[] = [
  {
    image: "form-stance",
    title: "Aggressive body styling",
    text: "The nose drops to a blade and the cabin sits forward. Seen from the front corner, the whole car reads as a single wedge.",
    alt: "Black and white view of the Revuelto's low nose, bonnet and front splitter",
  },
  {
    image: "form-aero",
    title: "Aerodynamic architecture",
    text: "The roof channels air back to an active wing. At high load, Lamborghini quotes 66% more downforce than the Aventador Ultimae.",
    alt: "Black and white view across the rear deck to the exhausts and diffuser",
  },
  {
    image: "form-lines",
    title: "Sharp body lines",
    text: "Look at the reflections. They run straight across the bonnet, then snap at every crease in the surface.",
    alt: "Black and white view of strip lights reflected across the bonnet",
  },
  {
    image: "form-light",
    title: "Futuristic lighting",
    text: "The daytime running light draws a Y on each front corner. It is the car's signature, and you will find the shape again in the wheels.",
    alt: "Black and white close view of the Y-shaped daytime running light",
  },
  {
    image: "form-craft",
    title: "Premium craftsmanship",
    text: "Beneath the skin is a carbon fibre monofuselage: 10% lighter than the Aventador's chassis and 25% stiffer in torsion.",
    alt: "Black and white view of woven carbon fibre on the engine cover",
  },
];

/* ---------------------------------------------------------------- Interior */

export const displays = [
  { size: 12.3, label: "Driver" },
  { size: 8.4, label: "Centre" },
  { size: 9.1, label: "Passenger" },
];

/* ----------------------------------------------------------------- Gallery */

export type GalleryItem = {
  image: ImageName;
  title: string;
  caption: string;
  alt: string;
  /** Tailwind classes for the desktop grid cell */
  cell: string;
  /** Tailwind aspect ratio classes */
  frame: string;
  position?: string;
  sizes: string;
};

export const gallery: GalleryItem[] = [
  {
    image: "stage",
    title: "Opera Unica",
    caption: "A hand-painted one-off, lit for the stage in 2024",
    alt: "Red and black hand-painted Revuelto on a dark stage with its headlights on",
    cell: "lg:col-span-12",
    frame: "aspect-[4/3] lg:aspect-[21/10]",
    position: "object-[50%_78%]",
    sizes: "100vw",
  },
  {
    image: "violet-rear",
    title: "Violet",
    caption: "The exhausts sit level with the tail lamps",
    alt: "Violet Revuelto seen from the rear corner in low light",
    cell: "lg:col-span-7",
    frame: "aspect-[3/2]",
    sizes: "(min-width: 1024px) 58vw, 100vw",
  },
  {
    image: "orange-nose",
    title: "Orange",
    caption: "A ceiling of hexagons, folded over the bonnet",
    alt: "Orange Revuelto nose with hexagonal ceiling lights reflected in the paint",
    cell: "lg:col-span-5",
    frame: "aspect-[4/5] lg:aspect-auto lg:h-full",
    position: "object-[50%_30%]",
    sizes: "(min-width: 1024px) 42vw, 100vw",
  },
  {
    image: "white-rear",
    title: "White",
    caption: "Auto Zürich, November 2023",
    alt: "White Revuelto from the rear corner, showing the carbon diffuser",
    cell: "lg:col-span-12",
    frame: "aspect-[3/2] lg:aspect-[2/1]",
    sizes: "100vw",
  },
  {
    image: "orange-doors",
    title: "Doors up",
    caption: "Lamborghini's V12 flagships have opened this way since the Countach",
    alt: "Orange Revuelto with both scissor doors raised in a workshop lined with strip lights",
    cell: "lg:col-span-5",
    frame: "aspect-square lg:aspect-auto lg:h-full",
    position: "object-[46%_50%]",
    sizes: "(min-width: 1024px) 42vw, 100vw",
  },
  {
    image: "violet-front",
    title: "Violet, front",
    caption: "Paint this deep turns blue in shadow",
    alt: "Violet Revuelto seen from the front corner in low light",
    cell: "lg:col-span-7",
    frame: "aspect-[3/2]",
    sizes: "(min-width: 1024px) 58vw, 100vw",
  },
  {
    image: "orange-rear",
    title: "Festival of Speed",
    caption: "Goodwood, July 2023",
    alt: "Orange Revuelto from the rear corner on a dark show floor",
    cell: "lg:col-span-12",
    frame: "aspect-[3/2] lg:aspect-[21/10]",
    sizes: "100vw",
  },
];

/* ----------------------------------------------------------- Photo credits */

const commons = "https://commons.wikimedia.org/wiki/File:";
const licences = {
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
  "Pexels License": "https://www.pexels.com/license/",
} as const;

export type Credit = {
  author: string;
  licence: keyof typeof licences;
  licenceUrl: string;
  works: { label: string; url: string }[];
};

const credit = (
  author: string,
  licence: keyof typeof licences,
  works: [label: string, url: string][],
): Credit => ({
  author,
  licence,
  licenceUrl: licences[licence],
  works: works.map(([label, url]) => ({ label, url })),
});

export const credits: Credit[] = [
  credit("Charles from Port Chester, New York", "CC BY 2.0", [
    ["Opening image", `${commons}Lamborghini_Revuelto_(2024)_(53622083054).jpg`],
    ["Side profile", `${commons}Lamborghini_Revuelto_(2024)_(53621960073).jpg`],
    ["Rear wing", `${commons}Lamborghini_Revuelto_(2024)_(53620872937).jpg`],
    ["Wheel", `${commons}Lamborghini_Revuelto_(2024)_(53621960033).jpg`],
    ["Closing image", `${commons}Lamborghini_Revuelto_(2024)_(53621749716).jpg`],
  ]),
  credit("Calreyn88", "CC BY-SA 4.0", [
    ["Front and headlight", `${commons}2024_Lamborghini_Revuelto_7.jpg`],
    ["Rear", `${commons}Lamborghini_Revuelto_2025_5.jpg`],
  ]),
  credit("Alexander-93", "CC BY-SA 4.0", [
    ["Cockpit and materials", `${commons}Lamborghini_Revuelto_Auto_Zuerich_2023_1X7A1364.jpg`],
    ["Central display", `${commons}Lamborghini_Revuelto_Auto_Zuerich_2023_1X7A1366.jpg`],
    ["White, rear", `${commons}Lamborghini_Revuelto_Auto_Zuerich_2023_1X7A1103.jpg`],
  ]),
  credit("Aos.1905", "CC BY 4.0", [
    ["Engine bay", `${commons}Lamborghini_Revuelto_(rear_view)_at_EV_LIFE_KOBE_2026.jpg`],
    ["Dashboard", `${commons}Lamborghini_Revuelto_(interior)_at_EV_LIFE_KOBE_2026.jpg`],
  ]),
  credit("Y.Leclercq", "CC BY-SA 4.0", [
    ["Steering wheel", `${commons}Lamborghini_Revuelto_int%C3%A9rieur_02.jpg`],
  ]),
  credit("John Bauld from Toronto, Canada", "CC BY 2.0", [
    ["Violet, front", `${commons}Lamborghini_Revuelto_-_2024_(54326348094).jpg`],
    ["Violet, rear", `${commons}Lamborghini_Revuelto_-_2024_(54326531380).jpg`],
  ]),
  credit("MrWalkr", "CC BY-SA 4.0", [
    ["Orange, rear", `${commons}2023_Lamborghini_Revuelto_Rear.jpg`],
  ]),
  credit("JustAnotherCarDesigner", "CC0", [
    ["Opera Unica", `${commons}Lamborghini_Revuelto_Opera_Unica_001.jpg`],
  ]),
  credit("egeardaphotos", "Pexels License", [
    ["Design studies", "https://www.pexels.com/@egeardaphotos-2148533277"],
    ["Doors up", "https://www.pexels.com/photo/sleek-orange-sports-car-in-modern-indoor-showroom-34054719/"],
  ]),
  credit("Tejas JR", "Pexels License", [
    ["Orange, nose", "https://www.pexels.com/photo/vibrant-orange-supercar-in-modern-garage-38883336/"],
  ]),
];

export const officialPage = "https://www.lamborghini.com/en-en/models/revuelto";

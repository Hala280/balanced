/* ==========================================================================
   Operating policy, in one editable file.

   The structure follows what Egyptian direct to consumer brands actually do:
   zone based shipping rather than a flat national rate, cash on delivery
   confirmed by phone before dispatch, WhatsApp as the primary support
   channel, and a 14 day return window because that is what Consumer
   Protection Law 181 of 2018 requires.

   Change the numbers, addresses and roles here. The pages read from this.
   ========================================================================== */

/* ------------------------------- contact ---------------------------------- */

export const CONTACT = {
  // PLACEHOLDER: swap for your real line before launch.
  whatsapp: "+20 10 2345 6789",
  whatsappHref: "https://wa.me/201023456789",
  phone: "+20 2 2358 4471",
  phoneHref: "tel:+20223584471",
  email: "hello@balanced.eg",
  careEmail: "care@balanced.eg",
  wholesaleEmail: "wholesale@balanced.eg",
  pressEmail: "press@balanced.eg",
  jobsEmail: "jobs@balanced.eg",
  address: ["Balanced Studio", "12 Road 231, Degla, Maadi", "Cairo 11431, Egypt"],
  hours: [
    { days: "Saturday to Thursday", time: "10:00 to 18:00" },
    { days: "Friday and public holidays", time: "Closed" },
  ],
  /** What we promise to hit, not what we hope for. */
  responseTimes: [
    { channel: "WhatsApp", time: "Within 2 working hours" },
    { channel: "Email", time: "Within one working day" },
    { channel: "Phone", time: "During opening hours" },
  ],
} as const;

/* ------------------------------- delivery --------------------------------- */

export interface ShippingZone {
  zone: number;
  name: string;
  areas: string;
  fee: number;
  days: string;
}

export const SHIPPING_ZONES: ShippingZone[] = [
  {
    zone: 1,
    name: "Greater Cairo",
    areas: "Cairo, Giza, Sixth of October, New Cairo, Shorouk, Obour",
    fee: 50,
    days: "1 to 2 working days",
  },
  {
    zone: 2,
    name: "Alexandria",
    areas: "Alexandria and Borg El Arab",
    fee: 60,
    days: "2 to 3 working days",
  },
  {
    zone: 3,
    name: "Delta",
    areas:
      "Qalyubia, Menoufia, Gharbia, Dakahlia, Sharqia, Beheira, Kafr El Sheikh, Damietta",
    fee: 65,
    days: "2 to 4 working days",
  },
  {
    zone: 4,
    name: "Canal",
    areas: "Port Said, Ismailia, Suez",
    fee: 70,
    days: "3 to 4 working days",
  },
  {
    zone: 5,
    name: "Upper Egypt, coast and Sinai",
    areas:
      "Fayoum, Beni Suef, Minya, Assiut, Sohag, Qena, Luxor, Aswan, Red Sea, Matrouh, North Coast, Sinai, New Valley",
    fee: 110,
    days: "4 to 6 working days",
  },
];

export const DELIVERY = {
  /** Matches the announcement bar and the cart drawer. Change all three together. */
  freeShippingThreshold: 2500,
  dispatchWindow: "1 to 2 working days",
  workingWeek: "Saturday to Thursday. Friday and public holidays are closed.",
  cutOff: "14:00",
  courier: "Bosta",
  codHandlingFee: 15,
  codCeiling: 10000,
  deliveryAttempts: 2,
  holdDays: 3,
} as const;

/* ------------------------------- payment ---------------------------------- */

export interface PaymentMethod {
  name: string;
  detail: string;
}

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    name: "Card",
    detail:
      "Visa, Mastercard and Meeza, plus Apple Pay and Google Pay. Charged when the order is confirmed, in Egyptian pounds.",
  },
  {
    name: "InstaPay and bank transfer",
    detail:
      "Send to our account at checkout and upload the reference. The order is released once the transfer lands, usually within minutes.",
  },
  {
    name: "Mobile wallet",
    detail: "Vodafone Cash, Orange Cash, e& Cash and WE Pay.",
  },
  {
    name: "Fawry",
    detail:
      "Pay the reference number at any Fawry point within 24 hours. The order is held for you until then.",
  },
  {
    name: "Cash on delivery",
    detail:
      "Available nationwide up to EGP 10,000, with an EGP 15 handling fee. We confirm the order on WhatsApp before it is dispatched.",
  },
  {
    name: "Instalments",
    detail:
      "ValU and Sympl on orders over EGP 1,000. The plan is agreed with the provider at checkout, not with us.",
  },
];

/* -------------------------- returns and exchanges -------------------------- */

export const RETURNS = {
  windowDays: 14,
  faultyWindowDays: 30,
  cancelBeforeDispatchDays: 7,
  refundWorkingDays: "7 to 10 working days",
  returnShippingFee: 60,
  freeExchangePickupZones: "Greater Cairo and Alexandria",
} as const;

export const RETURN_CONDITIONS = [
  "Unworn and unwashed, with the tags still attached",
  "In the original packaging, with the invoice or the order number",
  "Started within 14 days of the parcel arriving",
];

export const RETURN_EXCLUSIONS = [
  "Pieces marked final sale on the product page",
  "Anything altered, tailored or repaired outside our studio",
  "Items returned without tags, or showing wear, scent or washing",
];

/* --------------------------------- care ----------------------------------- */

export interface CareGroup {
  fabric: string;
  found: string;
  wash: string;
  dry: string;
  press: string;
  note: string;
}

export const CARE_GROUPS: CareGroup[] = [
  {
    fabric: "Cotton jersey",
    found: "Tees, tanks, sweats and jersey dresses",
    wash: "Machine wash cold, gentle cycle, inside out",
    dry: "Dry flat or tumble low, out of direct sun",
    press: "Warm iron on the reverse",
    note:
      "Jersey shrinks from heat, not from washing. Cold water and a low dryer setting keep the length you bought.",
  },
  {
    fabric: "Denim",
    found: "Every jean and the denim short",
    wash: "Cold, inside out, as rarely as the wear allows",
    dry: "Line dry in shade, never the tumble dryer",
    press: "Iron on the reverse while slightly damp",
    note:
      "Raw denim keeps its colour longest if the first wash is delayed. Air it on the balcony between wears instead.",
  },
  {
    fabric: "Linen",
    found: "Shirts, blouses, the midi dress and the linen short",
    wash: "Machine wash cold, gentle cycle, no bleach",
    dry: "Dry flat in shade so the shape holds",
    press: "Iron on the reverse while damp",
    note:
      "Linen creases. That is the fabric working, not a fault. Store folded rather than hung so the shoulders stay clean.",
  },
  {
    fabric: "Knitwear",
    found: "The crew knits, the merino and the rib dress",
    wash: "Hand wash cold or use the wool cycle",
    dry: "Dry flat in shade, reshaped while damp",
    press: "Steam rather than iron",
    note:
      "Do not hang a wet knit. The water weight pulls the shoulders out and it does not come back.",
  },
  {
    fabric: "Poplin and twill",
    found: "Shirts, the shirt dress, the overshirts and chino shorts",
    wash: "Machine wash cold with like colours",
    dry: "Tumble low and remove while slightly damp",
    press: "Medium iron for a crisp finish",
    note:
      "Taking a shirt out of the dryer damp and hanging it straight away removes most of the ironing.",
  },
];

export const CARE_LOCAL_NOTES = [
  {
    title: "Cairo water is hard",
    body:
      "Use about half the detergent the box suggests. The rest does not rinse out, and the residue is what turns whites grey and stiffens cotton over a year.",
  },
  {
    title: "The sun bleaches faster here",
    body:
      "Dry in shade, on a balcony or indoors. Two hours of direct summer sun does more to a dark cotton than ten washes.",
  },
  {
    title: "Repairs are free for the first year",
    body:
      "Buttons, seams, hems and belt loops, done in the Maadi studio at no charge. Bring the piece in or send it with any return pickup.",
  },
];

/* ------------------------------- stockists -------------------------------- */

export interface Stockist {
  name: string;
  address: string[];
  hours: string;
  note?: string;
}

/** Add each retail partner here as it opens. The studio is the only place
 *  currently carrying the full range. */
export const STOCKISTS: Stockist[] = [
  {
    name: "Balanced Studio, Maadi",
    address: ["12 Road 231, Degla, Maadi", "Cairo 11431"],
    hours: "Saturday to Thursday, 10:00 to 18:00",
    note: "Full range, every colourway, and the fitting room. Walk in or book a slot.",
  },
];

/* -------------------------------- careers --------------------------------- */

export interface Role {
  title: string;
  team: string;
  type: string;
  location: string;
  summary: string;
}

/** Empty this array when nothing is open. The page handles that state. */
export const OPEN_ROLES: Role[] = [
  {
    title: "Patternmaker",
    team: "Product",
    type: "Full time",
    location: "Maadi studio",
    summary:
      "Draft and grade across the range, sit in every fitting, and own the block as it evolves. Five years or more on womenswear and menswear.",
  },
  {
    title: "Studio and fulfilment assistant",
    team: "Operations",
    type: "Full time",
    location: "Maadi studio",
    summary:
      "Pick, pack, quality check and handle returns. The person who makes sure the right parcel reaches the right doorstep.",
  },
  {
    title: "Customer care, part time",
    team: "Care",
    type: "Part time, afternoons",
    location: "Maadi studio or remote",
    summary:
      "Answer WhatsApp and email, solve sizing questions before they become returns. Fluent written Arabic and English.",
  },
];

export const EMPLOYMENT_TERMS = [
  "A written contract and social insurance from your first day",
  "Private medical cover after the probation period",
  "Twenty one days of annual leave, and the official holidays",
  "Salaries paid on the twenty fifth of each month, never in arrears",
  "A clothing allowance, because we would rather you wore it than described it",
];

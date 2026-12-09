import { DEFAULT_ORDER } from "./sections";
import type { CustomFont, FontRole, Sizes } from "./theme";
// ─────────────────────────────────────────────────────────────
//  ALL INVITATION CONTENT LIVES HERE — edit this file per client.
// ─────────────────────────────────────────────────────────────

export const defaultWedding = {
  // The couple's lettering reads "Sherry and Zeke" (public/monogram/couplename.png); typed text shows the groom first.
  groom: "Zeke",
  bride: "Sherry",
  groomFull: "Ezekiel Thomas Cruz",
  brideFull: "Sherezade Betita",
  monogram: ["S", "Z"] as [string, string],
  monogramImage: "/monogram/monogram-web.png", // shape-only PNG used as a CSS mask (made from monogram.png)
  // the couple's names as lettering (loader, envelope card, hero); "" = typed names instead (made from couplename.png)
  nameImage: "/monogram/couple-name.webp",
  // cream lettering for the dark loading screen and the hero photo (made from couplename.png); "" = nameImage
  nameImageLight: "/monogram/couple-name-light.webp",
  hashtag: "", // the couple's wedding hashtag ("" hides it)

  // ISO date with Philippine timezone offset (+08:00) — ceremony at 4:00 PM, reception at the same farm
  dateISO: "2027-03-23T16:00:00+08:00",
  dateLabel: "March 23, 2027",
  endISO: "2027-03-23T21:00:00+08:00", // end of the program (for search engines' event listing)

  meta: {
    title: "Sherry & Zeke · March 23, 2027 · Wedding Invitation",
    description: "Ezekiel Thomas Cruz and Sherezade Betita joyfully invite you to celebrate their wedding on Tuesday, March 23, 2027 at 4:00 PM at Savanna Farm, Tagaytay. Welcome to the Season of Us — open your invitation and kindly RSVP.",
    // link preview shown in Messenger, Viber, WhatsApp, iMessage… (made from og/LinkPreview.png: a light JPEG,
    // as WhatsApp skips preview images over about 600 KB)
    image: "/og/LinkPreview.jpg",
    imageWidth: 1200, // the real size of the picture above, sent with the preview so apps can lay it out before loading it
    imageHeight: 630,
  },

  // Background music (loops after the envelope opens)
  music: "/audio/Mazzy%20Star%20-%20Fade%20Into%20You%20(Official%20Stereo%20Instrumental).mp3",

  // Ceremony and reception both at Savanna Farm (components/Venues.tsx shows one venue when the names match).
  ceremony: {
    label: "Ceremony",
    name: "Savanna Farm",
    address: "Tagaytay City, Cavite",
    time: "4:00 PM",
    image: "ceremony",
    // Savanna Farm (both venues share one card, so these four play as one slideshow)
    images: ["/images/details/ceremony-and-reception%20(1).png", "/images/details/ceremony-and-reception%20(2).png", "/images/details/ceremony-and-reception%20(3).png", "/images/details/ceremony-and-reception%20(4).png"] as string[],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Savanna+Farm+Tagaytay",
  },
  reception: {
    label: "Reception",
    name: "Savanna Farm",
    address: "Tagaytay City, Cavite",
    time: "6:00 PM",
    image: "reception",
    images: [] as string[], // same venue as the ceremony: its photos are listed above
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Savanna+Farm+Tagaytay",
  },

  // Save the Date film (YouTube), shown right after the calendar. Paste any YouTube link in the dashboard.
  // thumbnail: picture shown before playing (empty = YouTube's own thumbnail)
  video: {
    url: "", // "" hides the section
    thumbnail: "",
    eyebrow: "A little film for you",
    title: "Save the Date",
  },

  // Love story timeline (after the video). Each chapter: when, title, text and a photo. Edit in the dashboard.
  loveStory: {
    eyebrow: "Our love story",
    title: "Through Every Season",
    intro: "",
    chapters: [] as StoryChapter[],
    // closing verse under the last chapter ("" = none)
    verse: "",
    verseRef: "",
  },

  // Order of the day (edit times in the dashboard; the list hides itself while it is empty)
  schedule: [
    { time: "3:30 PM", label: "Assembly", icon: "guests-arrive" },
    { time: "4:00 PM", label: "Wedding Ceremony", icon: "ceremony" },
    { time: "5:00 PM", label: "Photo Op", icon: "photos" },
    { time: "5:30 PM", label: "Cocktails", icon: "cocktail" },
    { time: "6:00 PM", label: "Start of the Program", icon: "program" },
    { time: "7:00 PM", label: "Dinner", icon: "feast" },
    { time: "9:00 PM", label: "End of Program", icon: "sendoff" },
  ] as { time: string; label: string; place?: string; note?: string; icon?: string }[], // place = location; icon: picked from the label (lib/timeline.ts), or name one

  // Where to Stay: recommended hotels for out-of-town guests (the section hides itself when the list is empty)
  accommodation: {
    eyebrow: "For Our Out-of-Town Guests",
    title: "Where to Stay",
    intro:
      "Travelling from afar to celebrate with us? We are so grateful, and we want you to rest well.",
    note: "Rooms in Tagaytay fill up quickly, so we suggest booking early. If you need any help planning your stay, don’t hesitate to reach out to us.",
    hotels: [] as Hotel[],
  },

  // "Explore": sights near the venue, for guests staying a day or two.
  explore: {
    eyebrow: "While You’re in Town",
    title: "Explore Tagaytay",
    intro: "Staying a little longer? Here are a few places we love near the farm.",
    spots: [] as Spot[],
  },

  // Color motif: Autumn (from the couple's Attire & Color Palette Guide)
  motif: [
    { name: "Rust", hex: "#A5481F" },
    { name: "Terracotta", hex: "#C2693F" },
    { name: "Sage", hex: "#A9AC86" },
    { name: "Burgundy", hex: "#6D2128" },
    { name: "Navy", hex: "#2B3448" },
    { name: "Golden", hex: "#D9A24A" },
    { name: "Chocolate", hex: "#6A3B22" },
    { name: "Olive", hex: "#6E6A2E" },
  ],

  dressCode: {
    subtitle: "Warm · Earthy · Romantic", // under the title (the motif's name); "" = none
    guideImage: "", // one attire picture under the banner; "" = none (each group below shows its own)
    showGuide: true,
    kind: "Autumn", // heading above the color circles; "" = none
    showMotif: true, // the color circles
    intro: "We’d love to see you incorporate these colors into your attire. Kindly avoid white, ivory, cream, champagne and other shades reserved for the bride.", // "" = none
    showGroups: true, // the dress groups (all start closed; tap to open)
    groups: [
      {
        title: "Principal Sponsors · Formal Attire",
        gentlemen: "Formal suits with dress shirts. Neckties or bow ties are encouraged.",
        ladies: "Floor-length gowns or sophisticated midi dresses.",
        note: "A more refined look for our honored guests, in shades inspired by the beauty of autumn.",
        colors: ["#A5481F", "#6E6A2E", "#D9A24A", "#6D2128", "#2B3448", "#6A3B22"],
        image: "/images/details/SponsorsAttire.webp",
        hidden: false,
      },
      {
        title: "Wedding Guests · Semi-Formal Attire",
        gentlemen: "Button-down shirts paired with tailored trousers or chinos. Blazers optional.",
        ladies: "Midi or knee-length dresses, jumpsuits, or coordinated separates.",
        note: "Dress up for an intimate garden celebration with a relaxed yet polished look.",
        colors: ["#6D2128", "#A9AC86", "#D9A24A", "#C2693F", "#2B3448", "#6E6A2E"],
        image: "/images/details/guestAttire.webp",
        hidden: false,
      },
    ] as DressGroup[],
  },

  // Personal letter shown when the link has ?to=<slug> (slug = full name, lowercased, dashes).
  // See /invites for every guest's personal link. The Entourage section is built from the invites
  // (role → group) and shows only Approved people.
  letter: {
    lines: [
      "Yes, you read that right!",
      "As we count down the days to saying “I do,” we keep thinking about the people who have loved us, guided us and prayed for us — the ones we want closest to us when that moment comes.",
      "You are one of them.",
    ],
    // a short paragraph for each kind of role, shown just before the question ({nickname} works here too)
    notes: {
      sponsors: "Our day would not be complete without you walking down the aisle with us.",
      honor: "You have been there through every chapter of our story. There is no one we would rather have standing right beside us when we say “I do.”",
      squad: "You have filled our lives with laughter, support and so many memories. Our day would not be complete without you walking down the aisle with us.",
      little: "We have a very special job for you on our wedding day, and we can’t wait to see you walk down the aisle!",
      special: "You hold a special place in our hearts, and we would be honored to have you play a part in our ceremony.",
    },
    signoff: "With love,",
    // message the dashboard pre-fills when you share someone's link. {nickname} {name} {role} {couple} {link}
    shareMessage:
      "Hi {nickname}! 💌\n\n{couple} have a special question for you. Open your personal invitation here:\n{link}",
  },
  // Roles you add in the dashboard (Personal Invites → Roles), each with its own heading in the Entourage.
  // label = heading on the site, ask = the "Will you be …?" text. e.g. { label: "Candle Sponsors", ask: "our candle sponsor" }
  customRoles: [
    { label: "Officiant", ask: "our officiant" },
    { label: "Brother of the Groom", ask: "the brother of the groom" },
    { label: "Brother of the Bride", ask: "the brother of the bride" },
  ] as CustomRole[],
  // the line under "The Entourage" heading: the two families' surnames ("" = none)
  entourageFamilies: "",
  // The approved Entourage. The "Invites" tab of the Google Sheet (lib/content.ts) wins as soon as it has anyone in it;
  // while it is empty, this list is shown. Principal Sponsors: one person per line, Ninong (gentlemen, left) and Ninang (ladies, right); a Ninong followed
  // by a Ninang share a row, anyone else sits alone on their own side. Order = the printed entourage.
  invites: [
    { name: "Ptr. Lou Alain Cruz", nickname: "", role: "Officiant", status: "approved" as InviteStatus },
    ...([
      ["Emmanuel Mallari", "Mylene Mallari"],
      ["Conrado Yang", "Primarose Yang"],
      ["Willymitz Chavez", "Mary Anne Chavez"],
      ["Leimar Umbao", "Marichel Umbao"],
      ["Manuel Kristoff Delos Reyes", "Melissa Delos Reyes"],
      ["", "Miriniza Castro"],
      ["", "Kristine Broadhurst"],
      ["", "Karen Delos Reyes"],
    ] as [string, string][]).flatMap(([ninong, ninang]) => [
      ...(ninong ? [{ name: ninong, nickname: "", role: "Ninong", status: "approved" as InviteStatus }] : []),
      { name: ninang, nickname: "", role: "Ninang", status: "approved" as InviteStatus },
    ]),
    ...([
      ["Noel Aranha", "Parent of the Groom"], ["Sheryll Aranha", "Parent of the Groom"],
      ["Rodolfo Betita", "Parent of the Bride"], ["Phoebe Betita", "Parent of the Bride"],
      ["Kevin Aranha", "Brother of the Groom"],
      ["Rodolfo Betita, Jr.", "Brother of the Bride"],
      ["Liam Chavez", "Ring Bearer"],
      ["Mariah Aranha", "Flower Girl"], ["Sophia Umbao", "Flower Girl"],
    ] as [string, string][]).map(([name, role]) => ({ name, nickname: "", role, status: "approved" as InviteStatus })),
  ] as Invite[],
  // Shown under the Entourage, each person with their part (not personal invites: some also have a role above).
  crew: [] as CrewGroup[],

  // "Welcome to the Season of Us": Bible verse, then the welcome message (blank line = new paragraph)
  invitationVerse: "“And above all these, put on love, which binds everything together in perfect harmony.”",
  invitationVerseRef: "Colossians 3:14",
  invitationTitle: "Welcome to the Season of Us",
  invitation:
    "Through every season,\nwe find new reasons to fall in love.\n\nAs we begin this beautiful new chapter,\nwe invite you to witness the beginning of our forever.",
  invitationSignoff: "With all our hearts,",
  invitationNames: "Ezekiel & Sherry", // signed in script under the sign-off; "" = the couple's lettering instead

  rsvp: {
    deadline: "", // "Kindly reply by …" ("" = no date shown)
    // "A note on guests"
    message:
      "As much as we would love to invite everyone, we’re keeping our celebration intimate. We appreciate your understanding that we are unable to accommodate additional guests.",
    maxGuests: 1,
    // "input": guests type their own name. "search": guests find their name in the guest list below
    // (encoded in the dashboard) and confirm pax, phone number and message. The list never reaches the browser.
    mode: "input" as RsvpMode,
    guestList: [] as GuestEntry[],
    // wishes wall below the RSVP: guests' messages, newest first
    showWishes: true,
    hiddenWishes: [] as string[], // submittedAt of messages hidden from the dashboard
  },

  // Reception seating, set in the dashboard (RSVP Responses). Guests look themselves up at /table
  // (the QR code at the venue door). Keyed by the guest's name, slugified, so a re-sent RSVP keeps its table.
  seating: {
    tables: {} as Record<string, string>,
    note: "Our ushers will be happy to help you find your seat.",
  },

  // "Wedding Reminders" (the reminders section): a row of small photos, then short titled notes. Add, edit and reorder them in the dashboard (Reminders).
  reminders: {
    title: "A Few Friendly Reminders",
    intro: "A few notes to help everyone prepare for our autumn celebration.",
    photos: [
      "/images/portrait/couples%20(9).webp", "/images/portrait/couples%20(10).webp",
      "/images/portrait/couples%20(11).webp", "/images/portrait/couples%20(12).webp",
    ] as string[],
    items: [
      { title: "Dress Code", text: "Warm · Earthy · Romantic. Principal sponsors: formal attire. Guests: semi-formal attire in our autumn palette — rust, terracotta, sage, burgundy, navy, golden, chocolate and olive." },
      { title: "Kindly Avoid Bridal Shades", text: "Please refrain from wearing white, ivory, cream, champagne, and other shades reserved for the bride." },
      { title: "Choose Comfortable Footwear", text: "Opt for shoes suitable for an outdoor garden setting." },
      { title: "Leave the Stilettos at Home", text: "Avoid stilettos or narrow heels that may sink into the grass." },
      { title: "Be On Time", text: "Guests are kindly asked to arrive by 3:30 PM. The ceremony begins promptly at 4:00 PM." },
      { title: "Gift Guide", text: "Your presence is the greatest gift. Should you wish to bless us further, a monetary gift for our new beginning would be sincerely appreciated." },
    ] as { title: string; text: string }[],
  },

  thanks: {
    title: ["Thank You,", "from the bottom of our hearts."],
    body:
      "Thank you for your love, prayers, and support. Your presence on our special day means so much to us and is truly the greatest gift we could ask for.",
  },

  gifts: {
    intro:
      "Your presence is the greatest gift of all.\nShould you wish to bless us further,\na monetary gift for our new beginning\nwould be sincerely appreciated.",
    // accountNumber may be masked ("****7060"): it is then shown as is, without a "Copy number" button
    accounts: [
      { bank: "MariBank", accountName: "", accountNumber: "*******4598", qr: "/QR/MariBank.png" },
      { bank: "GCash", accountName: "SH **** E B.", accountNumber: "", qr: "/QR/Gcash.png" },
    ] as { bank: string; accountName: string; accountNumber: string; qr: string }[], // the section hides itself until an account is added
  },

  // Wedding playlist: a few favourite songs (YouTube links). Playing one pauses the background song; pausing or
  // stopping the playlist lets the background song carry on. The section hides itself until a valid link is added.
  playlist: {
    intro: "A few of the songs that carried us here. Press play — the background music will wait for you.",
    songs: [] as { title: string; artist: string; url: string }[],
  },

  // Snap & Share: page QR, share buttons and guest photo uploads (saved privately to a "Guest Photos" Drive folder).
  // albumUrl (optional): a shared album link (Google Photos / Drive) shown as "Open the shared album".
  // Snap & Share section. Each part can be switched off in the dashboard (Photos & Video → Snap & Share).
  snap: {
    eyebrow: "Snap & Share",
    title: "Capture the Moments",
    intro: "Help us capture our day! Scan to open our invitation, share it with family and friends, and send us the photos you take on our day.",
    albumUrl: "",
    scan: true, // QR code + "Save QR"
    share: true, // share buttons, copy link, hashtag
    uploads: true, // guests send their photos
  },

  // "Shared Moments": photos guests sent from Snap & Share, shown on the site (dashboard → Snap & Share).
  // The section appears on its own as soon as there is a guest photo to show (and stays away while there is none).
  moments: {
    enabled: true, // false = never on the site
    approval: false, // true = only photos marked "Show" appear; false = every upload appears unless marked "Hide"
    eyebrow: "From our guests",
    title: "Shared Moments",
    intro: "Our day through your eyes — thank you for every photo you sent us.",
    count: "{n} photos shared", // the little badge under the intro ({n} = number of photos; empty = hidden)
    byLabel: "Shared by", // above the guest's name on each print (empty = just the name)
    cta: "Share your photos", // button under the wall, to Snap & Share's upload (empty = no button)
  },

  // Page layout: order of the sections between the hero and the footer, and which are switched off.
  layout: {
    order: [...DEFAULT_ORDER] as string[],
    hidden: ["stay", "explore"] as string[], // Where to Stay / Explore: no hotels or places listed for this wedding
    // sections left out on personal invite links (?to=…). RSVP by default: their Yes/No on the letter is their reply.
    inviteHidden: ["rsvp"] as string[],
  },

  // Fonts & colours (dashboard → Fonts & Colors). Empty = the original design. See lib/theme.ts.
  theme: {
    fonts: { display: "", body: "", script: "" } as Partial<Record<FontRole, string>>,
    customFonts: [] as CustomFont[],
    colors: {} as Record<string, string>,
    sizes: {} as Sizes, // text sizes per part of the site, in % (Fonts & Colors → Text sizes)
  },

  // Opening screen (the envelope). Dashboard → Opening. Names, date, time and venue come from the other tabs.
  opening: {
    eyebrow: "Together with their families",
    hint: "Tap the seal to open",
    invited: "You are invited",
    to: "to the wedding of",
    showTime: true,
    showVenue: true,
    // lower part of the card (seen while it is drawn out, and when it pops up on "View Invitation")
    cardNote: "", // ceremony and reception are both at Savanna Farm, named above on the card
    showReception: false,
    cardClosing: "We can't wait to celebrate with you",
    showHashtag: true,
    button: "View Invitation",
    countdown: true,
    countText: "to go", // "48 days to go"
    todayText: "Today is the day",
    // handwritten captions on the 12 collage prints (only the polaroids — 1, 3, 5, 7, 8, 10, 12 — show one)
    captions: ["first chapter", "", "you & me", "", "forever", "", "us, always", "", "", "♡", "", "03 · 23 · 27"] as string[],
    bouquet: "/decoration/bottom-left.webp", // transparent image over an envelope corner; "" = none (see BOUQUETS in lib/opening.ts)
    bouquetSide: "left" as "left" | "right",
    seal: "/monogram/newseal.webp", // wax seal picture (from newseal.png) (cracks in two on opening); "" = the drawn seal in the envelope colours
    liner: "/decoration/envelope-liner.webp", // picture inside the envelope and its flap (from Autumn Eucalyptus Watercolor Pattern.png); "" = the drawn striped liner
    dust: true, // floating golden specks
    colors: {} as Record<string, string>, // envelope / liner / seal colours, see lib/opening.ts ({} = original)
  },

  // Every photo on the site. Local defaults live in /public/images; dashboard uploads become /api/photo/<driveId>.
  // m = portrait crop for phones, d = landscape crop for desktop (either may be missing).
  photos: {
    slots: {
      hero: { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      savedate: { m: "/images/savedate-m.webp", d: "/images/savedate-d.webp" },
      ceremony: { d: "/images/details/ceremony-and-reception%20(1).png" },
      reception: { d: "/images/details/ceremony-and-reception%20(4).png" },
      stay: { m: "/images/portrait/couples%20(9).webp", d: "/images/landscape/couples%20(7).webp" },
      dresscode: { m: "/images/dresscode-m.webp", d: "/images/dresscode-d.webp" },
      entourage: { m: "/images/entourage-m.webp", d: "/images/entourage-d.webp" },
      rsvp: { m: "/images/rsvp-m.webp", d: "/images/rsvp-d.webp" },
      thanks: { m: "/images/thanks-m.webp", d: "/images/thanks-d.webp" },
      card: { d: "/images/loader-d.webp" },
      // photos fanned out of the envelope, either side of the card (opening screen)
      envLeft: { m: "/images/c3.webp" },
      envRight: { m: "/images/c8.webp" },
      envCenter: { m: "/images/polaroid-m.webp" },
    } as Record<PhotoSlotKey, PhotoSlot>,
    // Save the Date top photo on phones: crossfades through these portrait photos (empty = use the slot above)
    savedateSlides: [
      "/images/portrait/couples%20(1).webp",
      "/images/portrait/couples%20(8).webp",
      "/images/portrait/couples%20(11).webp",
    ] as string[],
    gallery: [
      "/images/portrait/couples%20(6).webp", "/images/landscape/couples%20(10).webp", "/images/portrait/couples%20(2).webp",
      "/images/landscape/couples%20(12).webp", "/images/portrait/couples%20(5).webp", "/images/landscape/couples%20(14).webp",
      "/images/portrait/couples%20(4).webp", "/images/landscape/couples%20(22).webp", "/images/portrait/couples%20(7).webp",
      "/images/landscape/couples%20(25).webp", "/images/portrait/couples%20(3).webp", "/images/landscape/couples%20(28).webp",
      "/images/portrait/couples%20(12).webp", "/images/landscape/couples%20(30).webp",
    ] as string[],
    // hero background slideshow (crossfades in a loop); phone = portrait, computer = landscape.
    // Photos used in Save the Date are skipped automatically (components/Hero.tsx).
    heroSlides: [
      { m: "/images/hero-m.webp", d: "/images/hero-d.webp" },
      { m: "/images/portrait/couples%20(9).webp", d: "/images/landscape/couples%20(9).webp" },
      { m: "/images/portrait/couples%20(10).webp", d: "/images/landscape/couples%20(23).webp" },
      { m: "/images/portrait/couples%20(2).webp", d: "/images/landscape/couples%20(27).webp" },
      { m: "/images/portrait/couples%20(5).webp", d: "/images/landscape/couples%20(29).webp" },
    ] as { m?: string; d?: string }[],
    // opening-screen collage: exactly 12 prints (positions are fixed in CSS .c1 … .c12)
    collage: Array.from({ length: 12 }, (_, i) => `/images/c${i + 1}.webp`) as string[],
  },
};

export type PhotoSlot = { m?: string; d?: string };
/** A recommended place to stay (Where to Stay section). credit/creditUrl: photo attribution, shown on the card. */
export type Hotel = { name: string; address: string; mapUrl: string; note?: string; images: string[]; credit?: string; creditUrl?: string; hidden?: boolean };
/** A place worth visiting near the venues (Explore section). credit/creditUrl: photo attribution, shown on the card. */
export type Spot = { name: string; kind?: string; distance?: string; address?: string; note?: string; images: string[]; mapUrl?: string; credit?: string; creditUrl?: string; hidden?: boolean };
/** One dropdown in the Dress Code section (Principal Sponsors, Guests, …). */
export type DressGroup = { title: string; gentlemen: string; ladies: string; colors: string[]; note?: string; image?: string; hidden?: boolean };
export type StoryChapter = { when: string; title: string; text: string; image: string; side?: "auto" | "left" | "right" };
/** Which side a chapter's photo sits on: alternating, unless the chapter sets it. */
export const photoSide = (c: StoryChapter, i: number): "left" | "right" =>
  c.side === "left" || c.side === "right" ? c.side : i % 2 ? "right" : "left";
export type RsvpMode = "input" | "search";
/** A name the couple encoded for the RSVP search, with the number of seats reserved for them. */
export type GuestEntry = { name: string; pax: number };
export type InviteStatus = "pending" | "approved" | "declined";
export type CustomRole = { label: string; ask: string };
/** People listed under the Entourage with their part (singers, musicians, coordinators). */
export type CrewGroup = { title: string; people: { name: string; part?: string }[] };
export type Invite = { name: string; nickname: string; role: string; status?: InviteStatus; respondedAt?: string };
export const photoSlotInfo = {
  hero: "Hero (top of the page)",
  savedate: "Save the Date background",
  ceremony: "Ceremony venue",
  reception: "Reception venue",
  stay: "Where to Stay banner",
  dresscode: "Dress Code banner",
  entourage: "Entourage banner",
  rsvp: "RSVP background",
  thanks: "Thank You background",
  card: "Invitation card (inside the envelope)",
  envLeft: "Envelope photo — left of the card",
  envRight: "Envelope photo — right of the card",
  envCenter: "Envelope photo — center, in front",
} as const;
export type PhotoSlotKey = keyof typeof photoSlotInfo;

export type Wedding = typeof defaultWedding;

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function findInvite(w: Wedding, slug: string | null) {
  if (!slug) return undefined;
  return w.invites.find((i) => slugify(i.name) === slugify(slug));
}

/** Content for the browser: the RSVP guest list stays on the server (guests search it through /api/rsvp). */
export const forClient = <T extends Wedding>(w: T): T => ({ ...w, rsvp: { ...w.rsvp, guestList: [] } });

// Saved content wins; objects merge key by key so fields added later still get their defaults.
export function mergeContent<T>(base: T, saved: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(saved) ? saved : base) as T;
  if (base && typeof base === "object") {
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return base;
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(saved as Record<string, unknown>)) {
      out[k] = k in out ? mergeContent(out[k], v) : v;
    }
    return out as T;
  }
  return (saved === undefined || saved === null ? base : saved) as T;
}

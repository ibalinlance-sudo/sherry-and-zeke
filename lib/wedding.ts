import { DEFAULT_ORDER } from "./sections";
import type { CustomFont, FontRole, Sizes } from "./theme";
// ─────────────────────────────────────────────────────────────
//  ALL INVITATION CONTENT LIVES HERE — edit this file per client.
// ─────────────────────────────────────────────────────────────

export const defaultWedding = {
  // The couple's lettering reads "Kenneth and Rochelle": the site shows the groom first.
  groom: "Kenneth",
  bride: "Rochelle",
  groomFull: "John Kenneth C. Viernes",
  brideFull: "Rochelle G. Nava",
  monogram: ["K", "R"] as [string, string],
  monogramImage: "/monogram/monogram-web.png", // shape-only PNG used as a CSS mask (made from Monogram.png)
  // the couple's names as lettering (loader, envelope card, hero); "" = typed names instead (made from coupleName.png)
  nameImage: "/monogram/couple-name.webp",
  // white lettering for the dark loading screen and the hero photo (made from coupleName.png); "" = nameImage
  nameImageLight: "/monogram/couple-name-light.webp",
  hashtag: "#forevertaKENbyROCHELLE", // the couple's wedding hashtag ("" hides it)

  // ISO date with Philippine timezone offset (+08:00) — ceremony at 2:00 PM, reception to follow
  dateISO: "2027-04-28T14:00:00+08:00",
  dateLabel: "April 28, 2027",
  endISO: "2027-04-28T21:00:00+08:00", // estimated end of the reception (for search engines' event listing)

  meta: {
    title: "Kenneth & Rochelle · April 28, 2027 · Wedding Invitation",
    description: "Together with their families, Kenneth & Rochelle joyfully invite you to celebrate their wedding on Wednesday, April 28, 2027 — ceremony at 2:00 PM at Notre Dame De Vie Chapel, with the reception to follow at Brittany Palazzo, Villar City, Daang Reyna, Muntinlupa. Open your invitation and kindly RSVP by February 28, 2027.",
    // link preview shown in Messenger, Viber, WhatsApp, iMessage… (og/LinkPreview.png)
    image: "/og/LinkPreview.png",
    imageWidth: 1732, // the real size of the picture above, sent with the preview so apps can lay it out before loading it
    imageHeight: 908,
  },

  // Background music (loops after the envelope opens)
  music: "/audio/backgroundmusic.mp3",

  // Ceremony at the chapel, reception at Brittany Palazzo (components/Venues.tsx shows them as two venues).
  ceremony: {
    label: "Ceremony",
    name: "Notre Dame De Vie Chapel",
    address: "Villar City, Daang Reyna, Almanza Dos, Muntinlupa, Metro Manila",
    time: "2:00 PM",
    image: "ceremony",
    images: ["/images/details/ceremony.png"] as string[],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Notre+Dame+De+Vie+Chapel+Daang+Reyna+Muntinlupa",
  },
  reception: {
    label: "Reception",
    name: "Brittany Palazzo",
    address: "Villar City, Daang Reyna, Almanza Dos, Muntinlupa, Metro Manila",
    time: "To follow",
    image: "reception",
    images: ["/images/details/reception.png"] as string[],
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Brittany+Palazzo+Daang+Reyna+Muntinlupa",
  },

  // Save the Date film (YouTube), shown right after the calendar. Paste any YouTube link in the dashboard.
  // thumbnail: picture shown before playing (empty = YouTube's own thumbnail)
  video: {
    url: "https://youtu.be/qSpEqttcT18", // "" hides the section
    thumbnail: "/images/landscape/couples%20(50).webp",
    eyebrow: "A little film for you",
    title: "Save the Date",
  },

  // Love story timeline (after the video). Each chapter: when, title, text and a photo. Edit in the dashboard.
  loveStory: {
    eyebrow: "Our love story",
    title: "From Strangers to Forever",
    intro: "",
    chapters: [
      { when: "May 2022", title: "It Started Online", image: "/images/story/story%20(1).png",
        text: "Two strangers crossed paths online, exchanged a few messages, and discovered they shared the same career field of Engineering and had mutual friends.\n\nWhat began as a simple conversation soon led us to meet in person. Little did we know that this first meeting would mark the beginning of a beautiful love story." },
      { when: "April 28, 2024", title: "Officially Together", image: "/images/story/story%20(1).jpg",
        text: "After two years of courtship, and getting to know each other, I said my first yes and officially became his girlfriend.\n\nEverything felt right, as two souls who shared a love for discovering new places, playing computer games, trying different foods, and experiencing new activities together, we dreamed of all the memories we would make." },
      { when: "April 28, 2024 – March 28, 2026", title: "Everything Is Worth It", image: "/images/story/story%20(2).jpg",
        text: "Our relationship has never been easy. It has been a roller coaster, filled with trials, challenges, and moments that tested our love and commitment.\n\nYet through it all, God has been with us. He has changed us into better versions of ourselves, teaching us patience, understanding, forgiveness, and a deeper kind of love.\n\nIn His perfect timing, God guided us through our toughest trials and gave our relationship a new, stronger foundation, Him. Since then, our love has grown deeper, more intentional, and more rooted in faith.\n\nLooking back, every challenge was worth it because it brought us closer to each other and to God." },
      { when: "March 28, 2026", title: "The Proposal", image: "/images/story/story%20(3).jpg",
        text: "I said my second “Yes” to you when you asked me to marry you.\n\nIt was a moment filled with love, gratitude, and so much joy—a confirmation that I want to spend the rest of my life with you.\n\nIn that moment, I didn’t just say “Yes” to a proposal, but also to a lifetime of partnership, adventures, and building the future we have always dreamed of together." },
      { when: "April 28, 2027", title: "Our Wedding Day", image: "/images/story/story%20(4).jpg",
        text: "And now, I get to say my third “Yes” to you, as your wife.\n\nMy first “Yes” began our love story. My second “Yes” marked the beginning of our forever. And today, my third “Yes” is a promise to love you, stand by you, and choose you for the rest of my life.\n\nA “Yes” to a lifetime of love, partnership, and growing together in faith. A “Yes” to building our home, pursuing our dreams, and creating a future filled with God’s grace.\n\nAfter everything we have been through, I am grateful that God led us to this beautiful moment. And now, hand in hand, with Him at the center of our marriage, we begin our greatest adventure yet." },
    ] as StoryChapter[],
    // closing verse under the last chapter ("" = none)
    verse: "“Therefore, what God has joined together, let no one separate.”",
    verseRef: "Mark 10:9",
  },

  // Order of the day (edit times in the dashboard; the list hides itself while it is empty)
  schedule: [] as { time: string; label: string; place?: string; note?: string; icon?: string }[], // place = location; icon: picked from the label (lib/timeline.ts), or name one

  // Where to Stay: recommended hotels for out-of-town guests (the section hides itself when the list is empty)
  accommodation: {
    eyebrow: "For Our Out-of-Town Guests",
    title: "Where to Stay",
    intro:
      "Travelling from afar to celebrate with us? We are so grateful, and we want you to rest well.",
    note: "Rooms may fill up around the wedding date, so we suggest booking early. If you need any help planning your stay, don’t hesitate to reach out to us.",
    hotels: [] as Hotel[],
  },

  // "Explore": sights near the ceremony and reception, for guests staying a day or two.
  explore: {
    eyebrow: "While You’re in Town",
    title: "Explore Muntinlupa",
    intro: "Staying a little longer? Here are a few places we love near the chapel and the reception.",
    spots: [] as Spot[],
  },

  // Color motif: Dusty Pink, Soft Cream, Lavender
  motif: [
    { name: "Dusty Pink", hex: "#D8A4AD" },
    { name: "Soft Cream", hex: "#F6EBDF" },
    { name: "Lavender", hex: "#B9A6D6" },
  ],

  dressCode: {
    subtitle: "Dusty Pink · Soft Cream · Lavender", // under the title (the motif's name); "" = none
    guideImage: "/images/details/guestAttire.webp", // attire illustration under the banner; "" = none
    showGuide: true,
    kind: "Formal Attire", // heading above the color circles; "" = none
    showMotif: true, // the color circles
    intro: "We kindly request that our guests avoid wearing white or bridal-inspired attire.", // "" = none
    showGroups: true, // the dress groups (all start closed; tap to open)
    groups: [
      {
        title: "Preferred Wedding Attire",
        gentlemen: "Barong short sleeves and black pants",
        ladies: "Long gown in shades of Pink and Lavender",
        colors: ["#D8A4AD", "#E9C6CC", "#B9A6D6", "#DCD0EC"],
        image: "",
        hidden: false,
      },
      {
        title: "Also Welcome",
        gentlemen: "Coat & tie, suit & tie, or long sleeves, with black pants and formal shoes",
        ladies: "Long dress, elegant long gown or cocktail dress, with heels, wedges or sandals",
        colors: ["#D8A4AD", "#F6EBDF", "#B9A6D6"],
        image: "",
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
    { label: "Little Groom", ask: "our little groom" },
    { label: "Little Bride", ask: "our little bride" },
  ] as CustomRole[],
  // the line under "The Entourage" heading: the two families' surnames ("" = none)
  entourageFamilies: "",
  // The approved Entourage. The "Invites" tab of the Google Sheet (lib/content.ts) wins as soon as it has anyone in it;
  // while it is empty, this list is shown. Principal Sponsors: one person per line, Ninong (gentlemen, left) and Ninang (ladies, right); a Ninong followed
  // by a Ninang share a row, anyone else sits alone on their own side. Order = the printed entourage.
  invites: [
    ...([
      ["Mr. German Jeremy E. Pampolina III", "Mrs. Flor Wu"],
      ["Mr. Sonny Co", "Mrs. Natalie Co"],
      ["Mr. Eduardo Viernes", "Mrs. Merlina Wong"],
      ["Col. Roberto Go Jr., MNSA (Ret.)", "LTC Rowena Thea Go (Ret.)"],
      ["Mr. Ritchie Go", "Mrs. Mary Grace Go"],
      ["Mr. Gerson Co", "Mrs. Gina Go"],
      ["Kgd. Ronald Go", "Usec. Penelope Belmonte"],
      ["Mr. Maximo Sayen", "Mr. Rowena Sayen"],
      ["Engr. Frederick Nava", "Ms. Marisol Nava"],
      ["Mr. Crisanto Fajardo Talon", "Mrs. Lourdes Talon"],
      ["Councilor Ramon \"Toto\" Medalla", "Chair. Evangelina Dungca"],
      ["Hon. Feliciano Santos", "Kgd. Fatima Cabanag"],
    ] as [string, string][]).flatMap(([ninong, ninang]) => [
      { name: ninong, nickname: "", role: "Ninong", status: "approved" as InviteStatus },
      { name: ninang, nickname: "", role: "Ninang", status: "approved" as InviteStatus },
    ]),
    ...([
      ["Rhoxanne Go", "Candle Sponsor"], ["Adrian Ng", "Candle Sponsor"],
      ["Rosalyn Go", "Veil Sponsor"], ["Edwin Villalon", "Veil Sponsor"],
      ["Engr. Christine May Salvaloza", "Cord Sponsor"], ["Engr. Neil Constantine Salvaloza", "Cord Sponsor"],
      ["James Nicole Dave", "Best Man"],
      ["Kathleen Mae Comador", "Maid of Honor"],
      ["Engr. Dhale Angelo Santos", "Groomsman"], ["Engr. Ryan Tan", "Groomsman"], ["Engr. Richard De Guzman", "Groomsman"],
      ["Mr. Ken Vincely Go", "Groomsman"], ["Mr. Joshua Sayen", "Groomsman"], ["Mr. Christian Sayen", "Groomsman"],
      ["Mr. Nathan James Batalon", "Groomsman"],
      ["Engr. Kathleen Mae Viernes", "Bridesmaid"], ["Ms. Shaira Vhea Cassandra Borja", "Bridesmaid"], ["Ms. Dianne Tecson", "Bridesmaid"],
      ["Ms. Shaina Marie Go", "Bridesmaid"], ["Ms. Kristel Natalie Go", "Bridesmaid"], ["Ms. Kei Natasha Go", "Bridesmaid"],
      ["Ms. Jonalyn Reambonanza", "Bridesmaid"],
      ["Francis Harry Zion Borja", "Bible Bearer"],
      ["Jhonrhyx Nava", "Ring Bearer"],
      ["Dylan Brant Baran", "Coin Bearer"],
      ["Samantha Viernes", "Flower Girl"], ["Celestine Jan Salvaloza", "Flower Girl"],
      ["Sabbryna Reign G. Caperocho", "Flower Girl"], ["Athena Viernes", "Flower Girl"],
      ["Andrea Luka Leynes", "Little Groom"],
      ["Maria Elisse Go", "Little Bride"],
    ] as [string, string][]).map(([name, role]) => ({ name, nickname: "", role, status: "approved" as InviteStatus })),
  ] as Invite[],
  // Shown under the Entourage, each person with their part (not personal invites: some also have a role above).
  crew: [] as CrewGroup[],

  // "With Grateful Hearts": Bible verse, then the welcome message (blank line = new paragraph)
  invitationVerse: "“A cord of three strands is not quickly broken.”",
  invitationVerseRef: "Ecclesiastes 4:12",
  invitation:
    "Dear family and friends,\n\nWith grateful hearts, we welcome you to the beginning of our forever.\n\nGod has faithfully led us to this day, and we are blessed to start a new chapter together as husband and wife.\n\nHere you’ll find the wedding details and gentle reminders to help you prepare for our celebration.\n\nThank you for your love, prayers, and support. We can’t wait to share this special day with you.",
  invitationSignoff: "With all our love,",

  rsvp: {
    deadline: "February 28, 2027",
    // "A note on guests"
    message:
      "As much as we would love to invite everyone, we’re keeping our celebration intimate. We appreciate your understanding that we are unable to accommodate additional guests. Kindly respond on or before February 28, 2027.\n\nFor questions, reach Kenneth at 0945 806 5658 or Rochelle at 0995 981 7005.",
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
    title: "Gentle Reminders",
    intro: "A few notes to help everyone prepare for our celebration.",
    photos: [
      "/images/portrait/couples%20(20).webp", "/images/portrait/couples%20(26).webp",
      "/images/portrait/couples%20(30).webp", "/images/portrait/couples%20(32).webp",
    ] as string[],
    items: [
      { title: "RSVP", text: "Please respond by February 28, 2027. As much as we would love to invite everyone, we’re keeping our celebration intimate. We appreciate your understanding that we are unable to accommodate additional guests." },
      { title: "Dress Code", text: "Ladies: a long gown in shades of pink and lavender. Gentlemen: barong short sleeves and black pants. We kindly request that our guests avoid wearing white or bridal-inspired attire." },
      { title: "Gift Request", text: "With all that we have, we have been truly blessed.\nYour presence and prayers are all we request.\nBut if you desire to give, nonetheless;\nmonetary gift is one we suggest." },
      { title: "Adults Only Affair", text: "While children are a blessing and joy, we respectfully ask that this be an adults-only ceremony and reception, unless they are part of the entourage." },
      { title: "Photo Sharing", text: "After we tie the knot, help us document our Best Day Ever. Share your photos using our hashtag: #forevertaKENbyROCHELLE" },
      { title: "Contact Us", text: "Kenneth: 0945 806 5658\nRochelle: 0995 981 7005" },
    ] as { title: string; text: string }[],
  },

  thanks: {
    title: ["Thank You,", "from the bottom of our hearts."],
    body:
      "Thank you for your love, prayers, and support. Your presence on our special day means so much to us and is truly the greatest gift we could ask for.",
  },

  gifts: {
    intro:
      "With all that we have, we have been truly blessed.\nYour presence and prayers are all we request.\nBut if you desire to give, nonetheless;\nmonetary gift is one we suggest.",
    // accountNumber may be masked ("****7060"): it is then shown as is, without a "Copy number" button
    accounts: [
      { bank: "GCash", accountName: "JO*AN KE**** H. V.", accountNumber: "+63 945 806 ****", qr: "/QR/Gcash.png" },
      { bank: "BDO", accountName: "KEN", accountNumber: "********1580", qr: "/QR/BDO.png" },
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
    intro: "After we tie the knot, help us document our Best Day Ever. Scan to open our invitation, share it with family and friends, and send us the photos you take on our day.",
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
    cardNote: "Reception to follow at", // the chapel is named above it on the card; the reception below
    showReception: true,
    cardClosing: "We can't wait to celebrate with you",
    showHashtag: true,
    button: "View Invitation",
    countdown: true,
    countText: "to go", // "48 days to go"
    todayText: "Today is the day",
    // handwritten captions on the 12 collage prints (only the polaroids — 1, 3, 5, 7, 8, 10, 12 — show one)
    captions: ["first chapter", "", "you & me", "", "forever", "", "us, always", "", "", "♡", "", "04 · 28 · 27"] as string[],
    bouquet: "/decoration/left-bottom.webp", // transparent image over an envelope corner; "" = none (see BOUQUETS in lib/opening.ts)
    bouquetSide: "left" as "left" | "right",
    seal: "/monogram/seal.webp", // wax seal picture (cracks in two on opening); "" = the drawn seal in the envelope colours
    liner: "/decoration/backgroundimage.webp", // picture inside the envelope and its flap; "" = the drawn striped peony liner
    dust: true, // floating golden specks
    colors: {} as Record<string, string>, // envelope / liner / seal colours, see lib/opening.ts ({} = original)
  },

  // Every photo on the site. Local defaults live in /public/images; dashboard uploads become /api/photo/<driveId>.
  // m = portrait crop for phones, d = landscape crop for desktop (either may be missing).
  photos: {
    slots: {
      hero: { m: "/images/portrait/couples%20(5).webp", d: "/images/landscape/couples%20(50).webp" },
      savedate: { m: "/images/portrait/couples%20(29).webp", d: "/images/landscape/couples%20(38).webp" },
      ceremony: { d: "/images/details/ceremony.png" },
      reception: { d: "/images/details/reception.png" },
      stay: { m: "/images/portrait/couples%20(3).webp", d: "/images/landscape/couples%20(65).webp" },
      dresscode: { m: "/images/portrait/couples%20(24).webp", d: "/images/landscape/couples%20(58).webp" },
      entourage: { m: "/images/portrait/couples%20(31).webp", d: "/images/landscape/couples%20(40).webp" },
      rsvp: { m: "/images/portrait/couples%20(25).webp", d: "/images/landscape/couples%20(63).webp" },
      thanks: { m: "/images/portrait/couples%20(28).webp", d: "/images/landscape/couples%20(61).webp" },
      card: { d: "/images/landscape/couples%20(34).webp" },
      // photos fanned out of the envelope, either side of the card (opening screen)
      envLeft: { m: "/images/portrait/couples%20(13).webp" },
      envRight: { m: "/images/portrait/couples%20(23).webp" },
      envCenter: { m: "/images/portrait/couples%20(10).webp" },
    } as Record<PhotoSlotKey, PhotoSlot>,
    // Save the Date top photo on phones: crossfades through these portrait photos (empty = use the slot above)
    savedateSlides: [
      "/images/portrait/couples%20(29).webp",
      "/images/portrait/couples%20(26).webp",
      "/images/portrait/couples%20(21).webp",
    ] as string[],
    gallery: [
      "/images/portrait/couples%20(3).webp", "/images/landscape/couples%20(68).webp", "/images/portrait/couples%20(14).webp",
      "/images/landscape/couples%20(34).webp", "/images/portrait/couples%20(18).webp", "/images/landscape/couples%20(60).webp",
      "/images/portrait/couples%20(6).webp", "/images/landscape/couples%20(73).webp", "/images/portrait/couples%20(20).webp",
      "/images/landscape/couples%20(59).webp", "/images/portrait/couples%20(27).webp", "/images/landscape/couples%20(70).webp",
      "/images/portrait/couples%20(32).webp", "/images/landscape/couples%20(57).webp",
    ] as string[],
    // hero background slideshow (crossfades in a loop); phone = portrait, computer = landscape.
    // Photos used in Save the Date are skipped automatically (components/Hero.tsx).
    heroSlides: [
      { m: "/images/portrait/couples%20(5).webp", d: "/images/landscape/couples%20(50).webp" },
      { m: "/images/portrait/couples%20(10).webp", d: "/images/landscape/couples%20(61).webp" },
      { m: "/images/portrait/couples%20(15).webp", d: "/images/landscape/couples%20(68).webp" },
      { m: "/images/portrait/couples%20(24).webp", d: "/images/landscape/couples%20(57).webp" },
      { m: "/images/portrait/couples%20(30).webp", d: "/images/landscape/couples%20(41).webp" },
    ] as { m?: string; d?: string }[],
    // opening-screen collage: exactly 12 prints (positions are fixed in CSS .c1 … .c12)
    collage: [3, 4, 6, 7, 13, 14, 16, 18, 19, 21, 23, 27].map((n) => `/images/portrait/couples%20(${n}).webp`) as string[],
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

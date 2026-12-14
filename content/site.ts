// ─────────────────────────────────────────────────────────────
// All site text lives here. Edit words in this file without
// touching the design. Anything in [square brackets] or marked
// "placeholder" still needs real information from the owner.
// ─────────────────────────────────────────────────────────────

// Unsplash photos are stand-ins.
// TODO: replace every image below with the owner's own photos.
const unsplash = (id: string, w = 2000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const site = {
  name: "Clear Calm Home",
  domain: "clearcalmhome.com",
  owner: "Hannah",
  location: "Surrey and surrounding areas",
  email: "hannah@clearcalmhome.com", // her chosen address; works once email is set up on the domain (see CLAUDE.md)
  phone: "07758 368258",
  // WhatsApp number in international format, digits only, e.g. "447700900123". Empty = placeholder.
  whatsapp: "447758368258", // her mobile, 07758 368258
  // Enquiry form delivery: a free access key from web3forms.com, made with the email enquiries should go to.
  // Empty = demo mode (the form shows the thank-you message but nothing is sent).
  formAccessKey: "eea4f52b-ffc6-4ccd-a39a-7a0e34ac9111", // Web3Forms key; enquiries go to Hannah's inbox (address stored with Web3Forms, not here)
  // Instagram is hidden for now: the owner has reserved her handle but isn't using it yet.
  // Set showInstagram to true to bring it back on the Contact page and in the footer.
  showInstagram: false,
  instagram: "https://instagram.com/clearcalmspace", // the handle she reserved (confirm exact spelling before switching on)
  instagramHandle: "@clearcalmspace",
  tagline: "Clear your space. Clear your mind.",
  descriptor: "Decluttering and Organising", // small line under the name in the header
  description:
    "Calm, kind home decluttering and organising in Surrey. Clear your space, clear your mind, and feel at ease at home again.",

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
  bookCta: "Enquire now", // header button; goes to the Contact page (could become a booking calendar later)
};

export const images = {
  // TODO: replace with owner's photo
  hero: { src: unsplash("1764526612515-6b4ab2868a6e", 2400), alt: "A bright kitchen with a warm wooden island, white walls and big sunny windows" },
  // Backup home page photos, kept in case we want to switch back. To use one, swap it with the `hero` line above.
  // heroBackupKitchen: { src: unsplash("1556912167-f556f1f39fdf", 2400), alt: "A light, homely kitchen with a clear island, wooden stools and soft daylight" },
  // heroOriginal: { src: unsplash("1493809842364-78817add7ffb", 2400), alt: "A bright, airy living room with pale wooden floors and soft daylight" },
  // TODO: replace with owner's photo
  philosophy: { src: unsplash("1513694203232-719a280e022f", 1400), alt: "A quiet corner with a single plant, a lamp and a white chest of drawers" },
  // Hannah's own before & after (a family living room). Cropped so the fireplace lines up;
  // photos of the family are blurred and all file metadata removed.
  before: { src: "/photos/living-room-before-v2.jpg", alt: "A family living room before: toys, boxes and games covering the floor and shelves" },
  after: { src: "/photos/living-room-after-v2.jpg", alt: "The same living room after: clear floor, labelled boxes and baskets, and tidy bookshelves" },
  // TODO: replace with owner's photo
  about: { src: unsplash("1484101403633-562f891dc89a", 1400), alt: "A simple sofa against a pale wall in a light-filled room" },
  // TODO: replace with owner's photo
  servicesHero: { src: unsplash("1586023492125-27b2c045efd7", 2400), alt: "A minimal room with a yellow armchair, a floor lamp and clear floor space" },
  // TODO: replace with owner's photo
  contact: { src: unsplash("1600210492486-724fe5c67fb0", 1400), alt: "A sunlit living space with tall windows and room to breathe" },
};

export const home = {
  // Tip: wrap a word in *asterisks* to set it in italic.
  hero: {
    kicker: "Clear · Calm · Home",
    heading: "Clear your space.\nClear your *mind.*",
    subheading: "Gentle, personal decluttering for a home that feels lighter, and a life that feels calmer.",
    cta: "Arrange a free call",
  },

  philosophy: {
    eyebrow: "The idea",
    heading: "It's more than *tidying.*",
    // Each inner list is one paragraph (sentences are joined with a space).
    paragraphs: [
      [
        "The things around us quietly shape how we feel.",
        "When there's less to look at, less to move and less to think about, there's more room to breathe.",
        "Letting go of what you don't need is the first step to a calmer, clearer, lighter way of living.",
      ],
    ],
  },

  method: {
    eyebrow: "The method",
    heading: "Three simple steps.",
    // The intro beside "Three simple steps.": Hannah's own words about how she works
    // (swapped with "The idea" paragraph in Dec 2026: the idea is the why, the method is the how).
    intro:
      "I won't just come in and tidy up around you. Together, we go through your things, keep what you use and love, and let go of what isn't serving you any more. Then we give everything a home, so keeping it tidy feels easy, not like a chore.",
    // Saved for reuse (Hannah wants to keep it): "No rules to memorise. No pressure. Just a kind, steady way through."
    introSaved: "No rules to memorise. No pressure. Just a kind, steady way through.",
    steps: [
      {
        number: "01",
        title: "Notice",
        text: "We walk through your space together and talk about how it makes you feel, and how you'd like it to feel.",
      },
      {
        number: "02",
        title: "Release",
        text: "We sort, decide and let go, kindly and at your pace. What you no longer need is donated, recycled or rehomed.",
      },
      {
        number: "03",
        title: "Reset",
        text: "We create simple systems that suit the way you live, so the calm lasts. In the home, and in the head.",
      },
    ],
  },

  services: {
    eyebrow: "Services",
    heading: "Ways we can work together.",
    cta: "See all services",
  },

  feel: {
    eyebrow: "How you'll feel",
    heading: "A home that gives back.",
    outcomes: [
      "Calmer, easier mornings",
      "Knowing where things are",
      "More room to think",
      "Surfaces that stay clear",
      "Coming home and exhaling",
      "A home that feels like yours again",
    ],
  },

  beforeAfter: {
    eyebrow: "Before & after",
    heading: "The playroom, reset.",
    beforeLabel: "Before",
    afterLabel: "After",
    note: "Drag to compare.",
  },

  testimonials: {
    // Real testimonials only. Each needs the client's own words and the name they agreed to.
    // "detail" (the service) is optional. Set show to false to hide the section.
    show: true,
    eyebrow: "Kind words",
    heading: "From people who've made space.",
    items: [
      {
        quote:
          "We've got three little kids and honestly, the house had just gotten away from us. Stuff in boxes everywhere, no systems, nothing had a proper home. Hannah came in and didn't judge anything — she just got stuck in, gently kept me on task, and helped us clear out a ton of stuff. She even took all the donation bags herself, which was a game-changer. She organised everything room by room, and now no matter what item we pick up, we know where it belongs! It's such a relief not to feel overwhelmed by stuff, and it genuinely feels like we have more time now to spend playing with the kids, cooking and enjoying our time together.",
        name: "Mary F.",
        detail: "Whole Home Declutter",
      },
      {
        quote:
          "Before Hannah came, our kitchen was full of mismatched containers, overflowing cupboards and drawers. Hannah completely transformed the space—grouping items logically and introducing simple storage solutions that made everything more accessible. Now, I can see exactly what we have and plan meals with ease.",
        name: "Liz, London",
        detail: "Single Room Reset",
      },
    ],
  },

  finalCta: {
    heading: "Ready for a *lighter* home?",
    text: "It starts with a relaxed, no-obligation chat about your space and how you'd like it to feel.",
    cta: "Get in touch",
  },
};

export const services = [
  {
    slug: "single-room",
    title: "Single Room Reset",
    short: "One room, fully cleared and calmly reset. A wardrobe, a kitchen, a spare room.",
    price: "", // prices hidden for now (she charges by the hour); add text here to show one again
    image: { src: unsplash("1513694203232-719a280e022f", 1200), alt: "A pared-back room with a plant and a white chest of drawers" }, // TODO: replace with owner's photo
    description:
      "Perfect if one space is weighing on you more than the rest. We focus on a single room and leave it clear, calm and easy to keep that way.",
    included: [
      "A free call beforehand to talk it through",
      "One focused session in your home",
      "Sorting, decisions and letting go, at your pace",
      "Donations and recycling taken care of",
      "Simple storage ideas that suit how you live",
    ],
  },
  {
    slug: "whole-home",
    title: "Whole Home Declutter",
    short: "Room by room, a lighter home from top to bottom, over a few calm sessions.",
    price: "", // prices hidden for now (she charges by the hour); add text here to show one again
    image: { src: unsplash("1772797583328-f83bc3f94f80", 1200), alt: "A warm, open-plan home with wooden shelving, plants and a cosy seating area" }, // chosen by Hannah; was the old blue-sofa living room (1493809842364-78817add7ffb)
    description:
      "For when the whole house feels full. We work through it room by room, over as many sessions as you need, so every space feels lighter.",
    included: [
      "A walk-through and a gentle plan for the whole home",
      "A series of sessions, booked around your life",
      "Sorting, letting go and rehoming throughout",
      "Practical systems for every room",
      "A follow-up visit to help the calm stick",
    ],
  },
  {
    slug: "moving",
    title: "Moving & Fresh Starts",
    short: "Before a move, after a change, or whenever life asks for a new beginning.",
    price: "", // prices hidden for now (she charges by the hour); add text here to show one again
    image: { src: unsplash("1600210492486-724fe5c67fb0", 1200), alt: "A sunny, freshly set-up living space with large windows" }, // TODO: replace with owner's photo
    description:
      "Moving home, downsizing, or starting a new chapter. We help you decide what comes with you, so you begin again with only what you need and love.",
    included: [
      "Planning around your moving date",
      "Deciding what to keep, sell, donate or recycle",
      "Packing support for the things that are coming",
      "Unpacking and setting up the new space calmly",
      "Simple routines for the fresh start",
    ],
  },
];

export const servicesPage = {
  eyebrow: "Services",
  heading: "Calm, kind help for every kind of space.",
  intro: "Every home and every person is different. These are starting points, and we'll shape the work around you.",
  includedLabel: "What's included",
  process: {
    eyebrow: "How a session works",
    heading: "What to expect.",
    steps: [
      { title: "A free call", text: "A relaxed chat about your space, how it feels now and how you'd like it to feel." },
      { title: "A gentle plan", text: "I suggest where to start, how long it might take and what it will cost. No surprises." },
      { title: "The session", text: "We work side by side. You make the decisions; I keep things moving, kindly and without pressure." },
      { title: "Letting go", text: "I take care of donations, recycling and rehoming, so nothing lingers by the door." },
      { title: "The reset", text: "We set up simple systems that suit you, so your space stays clear and easy to live in." },
    ],
  },
  // Shown quietly at the end of "What to expect" on the Services page.
  pricing: {
    eyebrow: "Pricing",
    rates: [
      { label: "Weekdays", value: "£40", unit: "per hour" },
      { label: "Saturdays", value: "£45", unit: "per hour" },
      { label: "Minimum session", value: "4", unit: "hours" },
    ],
    note: "Every home is different, so I charge by the hour. On your free call we'll talk through roughly how long it might take, so there are no surprises.",
  },
  cta: { heading: "Not sure which is right?", text: "Arrange a free call and we'll work it out together.", button: "Arrange a free call" },
};

export const about = {
  // The photo beside the story is hidden until Hannah has a photo of herself.
  // Put it in public/photos/, set images.about to it, then set showPhoto to true.
  showPhoto: false,
  eyebrow: "About",
  heading: "Hello, I'm Hannah.",
  intro: "I help people clear their homes, and in doing so, find a little more calm.",
  story: [
    "I've always noticed how a room makes me feel. A cluttered table, an overflowing cupboard, a hallway you have to squeeze past. They don't seem like much, but they add up.",
    "I've always had a knack for keeping things tidy and organised, and I've always enjoyed helping others bring order to their spaces. For most of my work life I worked in a high-pressure role at an energy company, where my ability to stay meticulously organised was crucial. When lockdown hit it shifted my perspective on life, and I realised it was time for a change! That's when I took the leap to start my own decluttering and organising business, turning my passion for creating calm, functional spaces into a career helping you transform your home.",
    "I've seen first hand how clutter can hold people back, bogging down brilliant minds and beautiful homes with chaos. It's overwhelming, it's stressful, and usually impossible to know where to start. So that's where I come in! Whether it's just to get you started or to transform your home, let's have a chat to see if I can help.",
  ],
  belief: {
    heading: "Why clear space clears the mind.",
    text: "Every object asks for a little of our attention. When we keep only what we use and love, our homes become quieter, and so do we. That's the whole idea, really.",
  },
  values: [
    { title: "Kind", text: "No judgement, ever. Every home has its reasons." },
    { title: "Calm", text: "We go at your pace. Nothing is rushed or forced." },
    { title: "Lasting", text: "Simple systems that fit your life, so the calm stays." },
  ],
  cta: "Arrange a free call",
};

export const contact = {
  eyebrow: "Contact",
  heading: "Let's talk about your *space.*",
  intro: "However feels easiest. Send a message below, drop me a note on WhatsApp, or ask me to give you a call. There's no pressure, and no obligation.",
  noCall: "", // removed at Hannah's request; add a sentence here to show a highlighted note under the intro
  replyTime: "I usually reply within 2 working days.",

  // Ways to get in touch, shown beside the form.
  channels: {
    heading: "Other ways to reach me",
    whatsapp: { label: "WhatsApp", text: "Send a message", prefill: "Hello! I'd love to hear more about decluttering my home." },
    email: { label: "Email" },
    instagram: { label: "Instagram", text: "Follow along" },
  },

  form: {
    heading: "Send an enquiry",
    name: "Your name",
    email: "Email",
    phone: "Phone (optional)",
    // When someone picks one of these reply options, the phone number becomes required.
    phoneRequired: "Phone",
    phoneNeeded: "Please add your number so I can call or message you.",
    phoneNeededFor: ["WhatsApp", "A phone call"],
    preferred: "How would you like me to reply?",
    preferredOptions: ["Email", "WhatsApp", "A phone call"],
    space: "What would you like help with?",
    spaceOptions: [
      "A single room",
      "The whole home",
      "Moving or a fresh start",
      "Not sure yet",
    ],
    message: "Tell me a little about your space",
    messageHint: "Which rooms, how it feels now, how you'd like it to feel. As much or as little as you like.",
    submit: "Send enquiry",
    sending: "Sending…",
    privacyNote: "I'll only use your details to reply to your enquiry.",
    privacyLink: "Privacy notice",
  },
  thanks: {
    heading: "Thank you.",
    text: "Your message is on its way. I'll be in touch soon, in the way you prefer.",
  },
  error: {
    heading: "Sorry, that didn't send.",
    text: "Please try again in a moment, or message me on WhatsApp or by email instead.",
    retry: "Try again",
  },
};

export const footer = {
  line: "Clear your space. Clear your *mind.*",
};

// ─────────────────────────────────────────────────────────────
// Brand board (/brand): a private page for shaping the brand.
// Not linked from the menu and hidden from search engines.
// ─────────────────────────────────────────────────────────────
export const brand = {
  intro:
    "A working board for Clear Calm Home: the logo, the colours, the type and the words. Something to react to, circle and cross out.",

  logos: [
    {
      id: "doorway",
      name: "The Doorway",
      note: "An open arch with a low sun inside. Home, light and room to breathe. The one used on the site for now.",
    },
    {
      id: "letting-go",
      name: "Letting Go",
      note: "A simple roofline over three lines that get shorter. Less, and lighter, as you go.",
    },
    {
      id: "seal",
      name: "The Seal",
      note: "A fine monogram stamp. Quiet and classic. Lovely on tissue paper, cards and labels.",
    },
  ],

  palette: [
    { name: "White", hex: "#FFFFFF", use: "Most of every page" },
    { name: "Linen", hex: "#F7F5F2", use: "Soft sections and cards" },
    { name: "Charcoal", hex: "#2B2B2B", use: "Text, buttons, the logo" },
    { name: "Sage", hex: "#9AA894", use: "The one accent. Used sparingly" },
    { name: "Deep sage", hex: "#5F6D5A", use: "Small text in the accent colour" },
    { name: "Stone", hex: "#C9B8A3", use: "An alternative accent to try" },
  ],

  // Words that describe how the brand should feel.
  words: [
    "Clear", "Calm", "Light", "Space", "Breathe", "Ease", "Unhurried", "Kind",
    "Fresh start", "Quiet", "Simple", "Enough", "Room to think", "Exhale", "Gentle", "Lighter",
    "Settled", "Open", "Steady", "At home",
  ],

  // Lines to try in the hero, on social, on cards and on the van.
  taglines: [
    "Clear your space. Clear your mind.",
    "Clear. Calm. Home.",
    "Less to carry. More room to breathe.",
    "Make room for calm.",
    "A lighter home. A clearer head.",
    "Come home to calm.",
    "Space to breathe, at home.",
    "The calm starts at the front door.",
  ],

  voice: {
    is: ["Warm and grown-up", "Short sentences", "Gentle, never pushy", "Practical and reassuring", "Hopeful about what comes next"],
    isNot: ["Clinical or medical", "Guilt-tripping about mess", "Preachy or rule-heavy", "Busy, loud or salesy", "A copy of anyone else's method"],
  },

  // Questions to answer together before the words are final.
  questions: [
    "How should someone feel in the first five seconds on the site?",
    "What's the first thing you say when you arrive at a client's door?",
    "What do clients most often say to you afterwards?",
    "What does a calm home look like to you, in one sentence?",
    "Which room do you love working in most, and why?",
    "What would you never say to a client?",
    "Who is your ideal client? Where are they in life?",
    "What made you start doing this?",
    "What do you want people to do with what they let go of?",
    "If the business were a place, what would it smell and sound like?",
  ],

  // Photos to plan for, so the site feels like hers.
  shotList: [
    "A natural portrait of you, by a window, in soft daylight",
    "Your hands folding, sorting or placing something",
    "Real before & after pairs, taken from exactly the same spot",
    "Small calm details: a clear shelf, a folded throw, light on a wall",
    "Donation bags and boxes, ready to go to a new home",
    "You and a client talking (with their permission)",
  ],

  // Ideas for what comes next.
  nextSteps: [
    "Set up email for hannah@clearcalmhome.com (domain already bought)",
    "Instagram @clearcalmspace is reserved; claim the same name on Facebook and Pinterest",
    "Choose a logo direction, then refine it",
    "Book a short photoshoot using the shot list",
    "Set prices and write the real About story",
    "Add an online booking calendar for free calls",
    "A free download, e.g. 'The 10-Minute Reset', to collect emails",
    "Gift vouchers: a lovely present for a new home or a fresh start",
    "A Google Business Profile, so local people find her",
    "A short FAQ: how long it takes, what happens to things, privacy",
  ],
};

// Privacy notice (linked from the footer). Plain-English summary of how
// enquiry and client details are handled. Review if anything changes,
// e.g. a booking calendar, analytics, or a newsletter is added.
export const privacy = {
  eyebrow: "Privacy",
  heading: "Your privacy.",
  updated: "Last updated: December 2026",
  intro:
    "This notice explains what information I collect when you get in touch or work with me, why I need it, and how I look after it. I keep things simple: I only ask for what I need to help you, and I never sell your details.",
  sections: [
    {
      title: "Who I am",
      body: [
        "Clear Calm Home is a home decluttering and organising business run by me, Hannah, in Surrey. I'm responsible for any personal information you share with me.",
        "If you have a question about your information, you can email me at hannah@clearcalmhome.com or call 07758 368258.",
      ],
    },
    {
      title: "What I collect",
      body: [
        "When you send an enquiry through this website, I receive the details you choose to give me: your name, email address, phone number (if you add one), how you'd like me to reply, what you'd like help with, and your message.",
        "If you contact me by email, phone or WhatsApp, I'll have your contact details and whatever you tell me.",
        "If we work together, I'll also keep your address, the dates of our sessions, notes about the work, and payment records.",
      ],
    },
    {
      title: "Why I use it",
      body: [
        "To reply to your enquiry, arrange a free call, plan and carry out sessions, and keep basic business and tax records. I use your details because you've asked me to help you, or because the law requires me to keep certain records.",
        "I won't add you to a mailing list or send you marketing without asking first.",
      ],
    },
    {
      title: "Photos of your home",
      body: [
        "I may take before and after photos to plan the work and to show you the difference. I'll only ever share them, for example on this website, with your permission, and I'll blur or remove anything personal, such as faces, family photos, house numbers and post.",
      ],
    },
    {
      title: "Who else sees it",
      body: [
        "I use a small number of trusted services to run the business: Web3Forms passes enquiries from the website form to my email inbox and keeps a copy for a limited time (up to three years), Cloudflare passes emails sent to hannah@clearcalmhome.com on to my inbox, my email provider stores my messages, and Vercel hosts this website. If you message me on WhatsApp, that conversation is handled by WhatsApp.",
        "I don't share your details with anyone else unless the law requires it.",
      ],
    },
    {
      title: "How long I keep it",
      body: [
        "If an enquiry doesn't lead to any work, I'll delete your details within 12 months. The copy kept by the website's form service is deleted automatically after three years, and I can ask for it to be deleted sooner if you'd like.",
        "If we work together, I keep business and payment records for six years, as HMRC requires, and then delete them.",
      ],
    },
    {
      title: "Cookies",
      body: [
        "This website doesn't use advertising or tracking cookies.",
      ],
    },
    {
      title: "Your rights",
      body: [
        "You can ask me for a copy of the information I hold about you, ask me to correct it, or ask me to delete it. Just email or call me, and I'll respond within a month.",
        "If you're unhappy with how I've handled your information, please talk to me first. You also have the right to complain to the Information Commissioner's Office (ICO) at ico.org.uk.",
      ],
    },
  ],
};

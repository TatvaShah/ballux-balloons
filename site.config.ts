import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Ballux Balloons",
  tagline: "Balloon and event decoration across the GTA, for birthdays, baby showers, bridal showers and milestones.",
  category: "Balloon and event decoration",
  schemaType: "LocalBusiness",
  area: "Greater Toronto Area, ON",
  siteUrl: "https://ballux-balloons-ca.vercel.app",

  theme: {
    preset: "floral-elegant",
    colors: { accent: "#8e4f5b" },
  },

  hero: {
    eyebrow: "Balloon decor in the GTA",
    headline: "Birthday, baby, bridal and milestone setups",
    subhead: "Ballux Balloons offers balloon and event decoration across the GTA, including themed birthday backdrops, baby showers, bridal showers and milestone celebrations. Message on Instagram to book.",
    primaryCta: { label: "DM to book", href: "https://ig.me/m/balluxballoons" },
    images: [
      { src: "/images/post-5.jpg", alt: "A cowboy and Toy Story themed first birthday balloon setup by Ballux Balloons", width: 1080, height: 810 },
      { src: "/images/post-1.jpg", alt: "A dinosaur themed birthday balloon setup by Ballux Balloons", width: 1080, height: 810 },
      { src: "/images/post-8.jpg", alt: "A colourful bridal fiesta balloon arch by Ballux Balloons", width: 1080, height: 1440 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Balloon garlands and themed backdrops",
    "Kids' birthdays, baby and bridal showers",
    "Milestone celebrations",
    "Serving the GTA",
  ],

  about: {
    title: "Welcome to Ballux Balloons",
    body: [
      "Ballux Balloons provides balloon and event decoration across the GTA. Recent work includes themed kids' birthday setups such as dinosaur, astronaut, cowboy, princess and unicorn, as well as baby showers, a bridal fiesta and 50th birthday backdrops.",
      "Send an Instagram message to book.",
    ],
    image: { src: "/images/post-5.jpg", alt: "A cowboy and Toy Story themed first birthday balloon setup by Ballux Balloons", width: 1080, height: 810 },
  },

  menu: {
    label: "Services",
    title: "Event decoration",
    variant: "list",
    showPrices: false,
    priceNote: "Message for a quote on your date, theme and venue. Prices were not listed on recent posts.",
    groups: [
      {
        title: "Setups",
        items: [
          { name: "Balloon garlands and themed backdrops", description: "Custom balloon setups for celebrations." },
          { name: "Kids' birthday setups", description: "Themes in recent work include dinosaur, astronaut, cowboy, princess, unicorn and farm." },
          { name: "Baby shower decor", description: "Soft, floral and pastel balloon setups." },
          { name: "Bridal shower decor", description: "Including a bright bridal fiesta setup." },
          { name: "Milestone birthday decor", description: "Including 50th birthday backdrops in black, gold and colour themes." },
        ],
      },
    ],
    footnote: "Serving the GTA. Message on Instagram to book.",
  },

  gallery: {
    title: "Recent setups",
    items: [
      { src: "/images/post-5.jpg", width: 1080, height: 810, alt: "A cowboy and Toy Story themed first birthday balloon setup by Ballux Balloons", caption: "A cowboy first birthday", href: "https://www.instagram.com/p/DfCdJkyNkM7/" },
      { src: "/images/post-1.jpg", width: 1080, height: 810, alt: "A dinosaur themed birthday balloon setup by Ballux Balloons", caption: "A dinosaur birthday", href: "https://www.instagram.com/p/DgYoLh9BAtn/" },
      { src: "/images/post-8.jpg", width: 1080, height: 1440, alt: "A colourful bridal fiesta balloon arch by Ballux Balloons", caption: "A bridal fiesta", href: "https://www.instagram.com/p/DdaQUvHxXQX/" },
      { src: "/images/post-3.jpg", width: 1080, height: 1440, alt: "An astronaut themed first birthday balloon setup by Ballux Balloons", caption: "An astronaut first birthday", href: "https://www.instagram.com/p/Dfs6YMMBQG2/" },
      { src: "/images/post-9.jpg", width: 1080, height: 1239, alt: "A pastel unicorn and rainbow birthday balloon setup by Ballux Balloons", caption: "A unicorn fourth birthday", href: "https://www.instagram.com/p/DdMjO8gpdpU/" },
      { src: "/images/post-2.jpg", width: 1080, height: 812, alt: "A black, green and gold 50th birthday balloon backdrop by Ballux Balloons", caption: "A 50th birthday backdrop", href: "https://www.instagram.com/p/Df50IlABMHG/" },
      { src: "/images/post-7.jpg", width: 1080, height: 1080, alt: "A princess castle birthday balloon setup by Ballux Balloons", caption: "A princess birthday", href: "https://www.instagram.com/p/DeDYxKEJAyi/" },
      { src: "/images/post-12.jpg", width: 1080, height: 1440, alt: "A purple, black and silver balloon setup by Ballux Balloons", caption: "A purple and black setup", href: "https://www.instagram.com/p/DcDrkX_tgJJ/" },
      { src: "/images/post-4.jpg", width: 1080, height: 1349, alt: "A pastel baby shower balloon setup with flowers by Ballux Balloons", caption: "A baby shower", href: "https://www.instagram.com/p/Dff9uebMoMt/" },
      { src: "/images/post-6.jpg", width: 1080, height: 810, alt: "A farm themed balloon setup by Ballux Balloons", caption: "A farm birthday", href: "https://www.instagram.com/p/DeZRouet7LZ/" },
      { src: "/images/post-10.jpg", width: 1080, height: 1440, alt: "A black and gold 50th birthday balloon garland by Ballux Balloons", caption: "A black and gold 50th", href: "https://www.instagram.com/p/Dc9J2V_JcrV/" },
      { src: "/images/post-11.jpg", width: 1080, height: 1440, alt: "A teddy bear themed balloon setup by Ballux Balloons", caption: "A teddy bear setup", href: "https://www.instagram.com/p/DcgAu9hhxi9/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "balluxballoons",
    embeds: ["https://www.instagram.com/p/DfCdJkyNkM7/", "https://www.instagram.com/p/DgYoLh9BAtn/", "https://www.instagram.com/p/DdaQUvHxXQX/"],
  },

  order: {
    label: "How to book",
    title: "Book a setup",
    intro: "Send an Instagram message to enquire about balloon and event decoration in the GTA.",
    headerCtaLabel: "DM to book",
    dmMessage: "Hi Ballux Balloons! I would like to enquire about balloon decoration.\nEvent date:\nEvent type and theme:\nVenue or area in the GTA:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/balluxballoons" },
    ],
    note: "Serving the GTA.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Send an Instagram message with your date, theme and where the event is in the GTA." },
    { q: "What events do you decorate?", a: "Kids' birthdays, baby showers, bridal showers and milestone celebrations, with custom balloon garlands and backdrops." },
    { q: "Where do you work?", a: "Across the Greater Toronto Area." },
  ],

  contact: {
    title: "Contact",
    area: "Greater Toronto Area, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/balluxballoons/" },
    ],
  },

  seo: {
    title: "Ballux Balloons | Balloon decor in the GTA",
    description: "GTA balloon and event decoration for kids birthdays, baby showers, bridal showers and milestone celebrations, with custom backdrops. Message to book.",
    keywords: ["Ballux Balloons", "balloon decor GTA", "birthday balloons Toronto", "baby shower balloons GTA"],
    ogPhoto: "/images/og-photo.jpg",
  },
};

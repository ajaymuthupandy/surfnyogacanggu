/**
 * FAQs from the live FAQ and Surf pages. Edits from the source are noted inline:
 * - The COVID answer referred to Sri Lankan government guidelines and was removed.
 * - The meals answer said "weekly Indonesian dinner"; current packages include dinner every night.
 */

export type Faq = { q: string; a: string; links?: { label: string; href: string }[] };
export type FaqGroup = { id: string; title: string; items: Faq[] };

export const faqGroups: FaqGroup[] = [
  {
    id: "booking",
    title: "Booking & stays",
    items: [
      {
        q: "How can I book or check availability?",
        a: "Book online through our booking system, or get in touch if you'd like to ask first. We're open every day of the week and normally reply within 24 hours.",
        links: [
          { label: "See packages", href: "/packages" },
          { label: "Contact us", href: "/contact" },
        ],
      },
      {
        q: "Do I have to stay the number of nights in your standard packages?",
        a: "Not necessarily. You can tailor a package to the number of days you have. Get in touch with your dates and we'll put it together.",
        links: [{ label: "Send us your dates", href: "/contact" }],
      },
      {
        q: "What is the cancellation policy?",
        a: "Bookings are secured with a 30% deposit, which is non-refundable. The full refund schedule is set out in our terms and conditions.",
        links: [{ label: "Read the cancellation terms", href: "/terms-conditions#cancellation" }],
      },
      {
        q: "Can a non-surfer come too?",
        a: "Your partner or child is very welcome to come along as a non-surfing guest, and a discount is available. Non-surfers can enjoy everything else: yoga, massages, the pool, the beach and the food. Contact us for details and pricing.",
      },
      {
        q: "Can kids come? Is there an age limit?",
        a: "Surfing guests need to be at least 6 years old and accompanied by at least one participating adult. Children who need their own room are charged the adult rate.",
      },
    ],
  },
  {
    id: "camp",
    title: "Life at the camp",
    items: [
      {
        q: "How do meals work?",
        a: "Breakfast and dinner are freshly prepared at the camp and included in every package, with vegetarian options. Drinking water, tea and coffee are unlimited.",
      },
      {
        q: "What happens with surf photos and videos?",
        a: "Videos taken for your surf analysis are shared with you free of charge. Our in-house photographer can also shoot from the land, by drone or in the water, and you can buy those photos directly from him.",
      },
      {
        q: "Will I need travel insurance?",
        a: "Yes. We advise every guest to buy medical and travel insurance that covers adventure sports such as surfing.",
      },
    ],
  },
  {
    id: "surf",
    title: "Surfing",
    items: [
      {
        q: "What times do we go surfing?",
        a: "Lesson times are fixed the night before, depending on the best conditions for your level. Sessions usually begin after the morning yoga class.",
      },
      {
        q: "Where do the lessons take place?",
        a: "Bali's west coast has more than ten surf spots within easy reach of the camp. Complete beginners usually start at Batu Bolong, about 10 minutes away by car or scooter. Every morning we check the surf online and with local surfing friends, then choose the beach that suits your level and the swell.",
      },
      {
        q: "What does a typical surf session look like?",
        a: "Your coach takes you to the spot with the best conditions, warms you up, then teaches and helps you improve your technique in the water. A session lasts about four hours including driving, after which you return to the camp together.",
      },
      {
        q: "What about my first surf lesson?",
        a: "If it's your first time, or you've only had a lesson or two, we start from the basics: an introduction to the board and the spot, a warm-up, a dry session on the beach covering the pop-up and safety, and then your first waves in warm water.",
      },
      {
        q: "What boards do we use?",
        a: "Level 1 surfers start on soft-tops. Once your coach decides you're an advanced beginner, you move to a hard board. Level 2 surfers and above choose from a range of hard boards.",
      },
      {
        q: "Do I need to bring my own board?",
        a: "No. Boards, a rash vest and zinc are included for the duration of your lessons. If you have a favourite board of your own, you're welcome to bring it.",
      },
      {
        q: "What is the instructor to student ratio?",
        a: "We keep to an upper limit of one instructor to five students, and we never mix ability levels.",
      },
      {
        q: "How are the waves in South Bali?",
        a: "We run the camp here for the consistency of the surf and the favourable weather and winds. It rarely gets big and rarely goes flat. There is soft white water on the inside for building confidence, and usually smooth unbroken waves each morning for more experienced surfers.",
      },
      {
        q: "Do I need to be able to swim?",
        a: "It isn't a must, but it is an advantage: you'll feel more confident in the water and progress faster.",
      },
      {
        q: "What should I bring for surfing?",
        a: "Bali is warm, so a rash vest and board shorts or a bikini are all you need. We'll lend you a rash vest if you don't have one. Don't forget sunscreen.",
      },
    ],
  },
  {
    id: "travel",
    title: "Getting here",
    items: [
      {
        q: "How do I get a visa for Bali?",
        a: "Check the official Indonesian government e-visa website for the current requirements for your nationality before you travel.",
        links: [{ label: "Indonesian e-Visa (official)", href: "https://evisa.imigrasi.go.id/" }],
      },
      {
        q: "Do you provide airport transfers?",
        a: "Yes. We can arrange a private air-conditioned car to meet you at the airport for IDR 550,000 (about €30). The drive takes 45 minutes to an hour. Pickup is currently free with stays of 7 nights or more.",
        links: [{ label: "How to find us", href: "/location" }],
      },
    ],
  },
];

/** A short selection for the homepage and section pages. */
export const featuredFaqs: Faq[] = [
  faqGroups[1].items[0],
  faqGroups[2].items[1],
  faqGroups[0].items[3],
  faqGroups[3].items[1],
];

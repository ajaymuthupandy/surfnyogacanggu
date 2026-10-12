/** Surf levels, verbatim in substance from surfnyogacanggu.com/surf. */

export type SurfLevel = {
  id: string;
  code: string;
  name: string;
  profile: string;
  focus: string[];
};

export const surfLevels: SurfLevel[] = [
  {
    id: "level-1-1",
    code: "1.1",
    name: "Total beginner",
    profile: "You have never tried surfing, but you can swim.",
    focus: [
      "Introduction to the surfboard and equipment",
      "Correct position on the board",
      "Paddling technique",
      "How to protect yourself, your board and others in the water",
      "Surf etiquette",
      "Passing the white water",
      "Correct pop-up and stance",
    ],
  },
  {
    id: "level-1-2",
    code: "1.2",
    name: "Tried surfing before",
    profile:
      "You've surfed a couple of times. Other schools may have taught different techniques, so we review everything using the ISA method.",
    focus: [
      "Reviewing the basics and comparing them with what you learned before",
      "Stance, balance, pop-up and paddling",
      "The stages of a wave and its shape at each beach",
      "Positioning in the line-up to catch unbroken waves",
      "The angled take-off, going left or right",
      "Slowing down or accelerating for each section of the wave",
    ],
  },
  {
    id: "level-1-3",
    code: "1.3",
    name: "Advanced beginner",
    profile:
      "You understand wave and board mechanics and feel comfortable in the water most of the time. You catch waves with control, but only go straight.",
    focus: [
      "Reviewing the basics of levels 1.1 and 1.2",
      "Wave reading and positioning in the line-up",
      "Improving the angled take-off and stance",
      "The basics of trimming on a wave",
    ],
  },
  {
    id: "level-2-1",
    code: "2.1",
    name: "Beginner intermediate",
    profile:
      "You paddle well, get out back, catch unbroken waves and go left or right. You understand waves and ocean conditions.",
    focus: [
      "Generating speed on the wave",
      "Wave-reading ability",
      "Duck-diving",
      "A more mobile stance",
      "Bottom turn and top turn fundamentals",
    ],
  },
  {
    id: "level-2-2",
    code: "2.2",
    name: "Advanced intermediate",
    profile:
      "You control your board well and turn to change direction, riding a shortboard or mini-mal.",
    focus: [
      "Speeding down the line on different types of waves",
      "Positioning for different types of waves",
      "The cutback",
      "Technical analysis of your top and bottom turns",
      "Small floaters to pass sections",
      "Improving your duck-dive",
    ],
  },
];

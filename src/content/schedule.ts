/**
 * Weekly activities, transcribed from the schedule graphic published on the
 * live Yoga page (uploaded January 2026). "extra" marks sessions shown as
 * "Extra workshop" on the original; "workshop" marks the regular workshops.
 */

export type Slot = { time: string; title: string; kind?: "workshop" | "extra" };
export type Day = { day: string; short: string; slots: Slot[] };

export const schedule: Day[] = [
  {
    day: "Monday",
    short: "Mon",
    slots: [
      { time: "07:15", title: "Hatha yoga" },
      { time: "10:00", title: "Vinyasa" },
      { time: "11:00", title: "Ice bath", kind: "workshop" },
      { time: "15:00", title: "Breathwork", kind: "workshop" },
      { time: "16:00", title: "Surf & stretch" },
      { time: "17:00", title: "Mala making", kind: "extra" },
      { time: "18:00", title: "Yin" },
    ],
  },
  {
    day: "Tuesday",
    short: "Tue",
    slots: [
      { time: "07:15", title: "Hip opener" },
      { time: "10:00", title: "Moon flow" },
      { time: "11:00", title: "Ice bath", kind: "workshop" },
      { time: "15:00", title: "Headstand", kind: "workshop" },
      { time: "16:00", title: "Yin" },
      { time: "17:00", title: "Somatic healing", kind: "extra" },
      { time: "18:00", title: "Restorative" },
    ],
  },
  {
    day: "Wednesday",
    short: "Wed",
    slots: [
      { time: "07:15", title: "Vinyasa" },
      { time: "10:00", title: "Arm balance" },
      { time: "11:00", title: "Ice bath", kind: "workshop" },
      { time: "15:00", title: "Journaling", kind: "workshop" },
      { time: "16:00", title: "Yin" },
      { time: "18:00", title: "Meditation" },
      { time: "19:00", title: "Sound healing", kind: "extra" },
    ],
  },
  {
    day: "Thursday",
    short: "Thu",
    slots: [
      { time: "07:15", title: "Warrior flow" },
      { time: "10:00", title: "Hatha" },
      { time: "11:00", title: "Ice bath", kind: "workshop" },
      { time: "15:00", title: "Offering", kind: "workshop" },
      { time: "16:00", title: "Yin" },
      { time: "18:00", title: "Restorative" },
      { time: "20:00", title: "Tea ceremony", kind: "workshop" },
    ],
  },
  {
    day: "Friday",
    short: "Fri",
    slots: [
      { time: "07:15", title: "Power flow" },
      { time: "10:00", title: "Asana lab" },
      { time: "11:00", title: "Ice bath", kind: "workshop" },
      { time: "15:00", title: "Bahasa class", kind: "workshop" },
      { time: "16:00", title: "Yin" },
      { time: "18:00", title: "Restorative" },
      { time: "20:00", title: "Bar hopping", kind: "workshop" },
    ],
  },
  {
    day: "Saturday",
    short: "Sat",
    slots: [
      { time: "07:15", title: "Arm balance" },
      { time: "10:00", title: "Vinyasa" },
      { time: "11:00", title: "Ice bath", kind: "workshop" },
      { time: "15:00", title: "Cooking class", kind: "workshop" },
      { time: "16:00", title: "Yin" },
      { time: "17:00", title: "Inversion yoga", kind: "workshop" },
      { time: "18:00", title: "Meditation" },
    ],
  },
  {
    day: "Sunday",
    short: "Sun",
    slots: [
      { time: "07:15", title: "Asana lab" },
      { time: "10:00", title: "Hatha" },
      { time: "11:00", title: "Ice bath", kind: "workshop" },
      { time: "15:00", title: "Herbal drinks", kind: "workshop" },
      { time: "16:00", title: "Restorative" },
      { time: "18:00", title: "Nidra" },
      { time: "20:00", title: "Movie night", kind: "workshop" },
    ],
  },
];

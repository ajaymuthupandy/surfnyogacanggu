import { images, type Img } from "./images";

/** Team bios from surfnyogacanggu.com/team (updated 1 Oct 2026). */
export type Member = { name: string; role: string; image: Img; bio: string[] };

export const team: Member[] = [
  {
    name: "Priyal",
    role: "Co-founder",
    image: images.priyal,
    bio: [
      "Priyal's lifelong love affair with surfing began in the south of Sri Lanka, and he has always felt at home in the deep blue. He launched his first surf school in 2012 and his first Surf & Yoga camp in 2016.",
      "If he isn't catching waves, he's always up for a chat about secret spots and surfing in the tropics.",
    ],
  },
  {
    name: "Atre",
    role: "Manager",
    image: images.atre,
    bio: [
      "Atre holds a bachelor's degree in tourism and has a deep passion for the industry. She is a strong advocate for eco-friendly travel and closely follows how women are shaping the travel landscape.",
      "Having lived with indigenous communities in West Kalimantan, North Kalimantan and West Sumatra, she brings a rich understanding of Indonesia's cultures to camp. Away from work you'll find her reading, exploring Indonesia, or at a beach clean-up.",
    ],
  },
  {
    name: "Id Yani",
    role: "Main yoga teacher",
    image: images.idYani,
    bio: [
      "Id stepped onto the mat for her first class in 2014 and knew straight away that yoga was more than a physical practice. She kept deepening it alongside work and study.",
      "For her, teaching is a lifelong journey of learning: “My teaching is my learning, my learning is my teaching.”",
    ],
  },
];

export const houseTeam = {
  names: "Wayan, Kadek, Tiny & Rindho",
  role: "Cooks & housekeeping",
  image: images.kitchenTeam,
  bio: "Behind the scenes, our cooking and housekeeping team is the heart of the camp. Four Balinese souls who take care of every detail from early morning to quiet evening, so everything feels easy, clean and nourishing, and every guest feels at home from the moment they arrive.",
};

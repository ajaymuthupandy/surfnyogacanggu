/**
 * Photography registry. All photos come from the live site's media library
 * (surfnyogacanggu.com/wp-content/uploads), resized to ≤2000px for /public/images.
 * `position` is the CSS object-position focal point used when an image is cropped.
 */

export type Img = {
  src: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
};

const img = (name: string, width: number, height: number, alt: string, position?: string): Img => ({
  src: `/images/${name}.jpg`,
  width,
  height,
  alt,
  position,
});

export const images = {
  // Coast
  oceanRocks: img("ocean-rocks-band", 1201, 145, "Turquoise water breaking white over dark rocks along the Bali coast", "50% 50%"),
  // Surf
  surfWalk: img("surf-walk-to-the-water", 800, 1200, "Two surfers carrying their boards across dark sand towards the ocean under a blue sky", "50% 60%"),
  surfWhitewater: img("surf-coaching-whitewater", 1500, 846, "A coach pushes a student into the whitewater on a blue soft-top board", "45% 55%"),
  surfPopup: img("surf-beach-popup-lesson", 1500, 930, "A coach demonstrates the pop-up while two students practise on their boards on the sand", "40% 50%"),
  surfDryLand: img("surf-dry-land-practice", 801, 1200, "Two surfers practise their stance on boards laid out on the beach", "50% 50%"),
  surfBoard: img("surf-board-on-the-beach", 801, 1200, "A surfer in a rash vest stands a soft-top board upright on the beach", "40% 40%"),
  surfShaka: img("surf-shaka-on-the-shore", 800, 1200, "A surfer with a board under her arm throws a shaka towards the waves", "40% 45%"),
  surfFirstWave: img("surf-first-wave", 675, 1200, "A surfer standing up on a small wave, arms out and laughing", "50% 40%"),
  surfRack: img("surf-board-rack", 800, 1200, "A rack of colourful surfboards in the camp's board room", "50% 50%"),
  sunset: img("beach-sunset-canggu", 801, 1200, "Sunset over the beach in Canggu with palms on the horizon", "50% 60%"),
  balanceBoard: img("surf-balance-board-training", 1500, 998, "A guest practises surf stance on a balance board beneath a surfboard on the wall", "45% 40%"),

  // Yoga
  shalaSeated: img("yoga-shala-group-seated", 1500, 1002, "A group sits cross-legged on mats in the open bamboo shala at the start of class", "50% 55%"),
  shalaTriangle: img("yoga-shala-triangle-pose", 1500, 1002, "Students hold an extended side angle pose in the shala", "50% 50%"),
  shalaStanding: img("yoga-shala-standing-flow", 1500, 998, "Two women in a standing flow in the shala surrounded by garden greenery", "60% 45%"),
  bowPose: img("yoga-bow-pose", 1500, 998, "A woman in bow pose on the shala floor with tropical plants behind", "45% 50%"),
  crowPose: img("yoga-crow-pose-shala", 802, 1200, "A woman balances in crow pose on a mat in the shala", "45% 50%"),
  headstand: img("yoga-headstand-assist", 875, 1200, "A teacher assists a student into a headstand", "50% 40%"),
  workshopCircle: img("yoga-workshop-circle", 1500, 1000, "Three guests sit together on cushions during a workshop beside a stone statue", "55% 50%"),
  malaMaking: img("workshop-mala-making", 800, 1200, "Hands threading wooden beads during a mala-making workshop", "50% 50%"),
  oracleCards: img("workshop-oracle-cards", 800, 1200, "Oracle cards and flower petals laid out on the shala floor", "50% 60%"),
  journaling: img("workshop-journaling", 800, 1200, "A guest writes in a journal on her mat during an afternoon workshop", "50% 50%"),
  morningClass: img("yoga-shala-morning-class", 2000, 1334, "A teacher and students stand with hands in prayer under the shala's bamboo roof", "55% 45%"),
  restorative: img("yoga-restorative-twist", 1334, 2000, "Three guests lie in a reclined twist on teal mats on the bamboo floor", "50% 50%"),
  schedule: img("yoga-weekly-schedule", 1800, 1273, "Weekly activities schedule for Surf & Yoga Canggu"),

  // Retreat
  poolAerial: img("pool-aerial-board", 1500, 842, "Aerial view of the curved pool with a guest floating on a yellow board beside the Buddha statue", "50% 50%"),
  poolBuddha: img("pool-buddha-yoga", 1500, 998, "A guest sits on a paddle board in the pool in front of the white Buddha statue", "50% 45%"),
  poolDeck: img("pool-deck-sunbed", 800, 1200, "A guest reads on a sunbed on the wooden pool deck", "50% 60%"),
  shalaLounge: img("shala-lounge-umbrellas", 800, 1200, "Umbrellas and loungers on the upper terrace beside the shala roof", "50% 60%"),
  loungeStatues: img("lounge-statues-reading", 1500, 998, "Guests relax on bean bags behind carved Balinese stone statues", "55% 50%"),
  gazebo: img("garden-gazebo-friends", 1500, 998, "Three friends chat in the garden gazebo surrounded by palms", "45% 50%"),
  gardenTable: img("garden-table-conversation", 1500, 998, "Two guests talk at a garden table framed by tropical leaves", "45% 50%"),
  ganesha: img("garden-ganesha-shrine", 1500, 998, "A Ganesha shrine in the garden, seen through long grass", "50% 40%"),
  readingWall: img("lounge-reading-surfboard-wall", 1500, 998, "A guest reads cross-legged on a bench beneath a surfboard mounted on the brick wall", "40% 50%"),
  positivity: img("lounge-positivity-door", 1500, 976, "A guest reads on the bench by the door marked Positivity", "50% 50%"),
  scooter: img("street-scooter-canggu", 1500, 1020, "A guest walks past a scooter on the lane outside the retreat", "45% 50%"),
  breakfast: img("food-breakfast-avocado-toast", 1500, 998, "Poached eggs on avocado toast with tomatoes", "50% 50%"),
  dinnerCheers: img("food-dinner-cheers", 1500, 1000, "Guests raise their glasses over the shared dinner table", "50% 45%"),
  buddhaPool: img("garden-buddha-pool", 1067, 1600, "The white Buddha statue between yellow umbrellas at the head of the pool", "50% 45%"),
  templeShrine: img("garden-temple-shrine", 1067, 1600, "A stone temple shrine with white parasols in the garden", "50% 40%"),
  stoneStatue: img("garden-stone-statue", 2000, 1333, "A weathered carved stone figure in the garden", "35% 45%"),
  diningTerrace: img("dining-terrace-group", 2000, 1333, "Guests share a long table on the covered dining terrace", "45% 50%"),
  diningShared: img("dining-shared-table", 2000, 1333, "Guests eat breakfast together at the long teak table", "45% 50%"),
  diningSet: img("dining-table-set", 2000, 1333, "The long teak dining table set with ceramic plates, glass bottles and pink flowers", "50% 50%"),
  diningDetail: img("dining-table-detail", 1067, 1600, "Detail of a ceramic place setting with a woven napkin ring", "50% 55%"),
  towel: img("room-towel-frangipani", 1067, 1600, "A rolled white towel with frangipani flowers on a bed", "50% 60%"),

  // Rooms
  roomDouble: img("room-private-double", 2000, 1333, "Private double room with a queen bed, terracotta cushions and a rattan mirror", "50% 55%"),
  roomDoubleAlt: img("room-private-double-alt", 2000, 1333, "Private double room with a carved wooden wardrobe and dressing table", "50% 55%"),
  roomDoubleDetail: img("room-private-double-detail", 1067, 1600, "Terracotta cushions on the bed in the private double room", "50% 50%"),
  roomTwin: img("room-shared-twin", 2000, 1333, "Shared twin room with two single beds and wooden bedside tables", "50% 55%"),
  roomTwinAlt: img("room-shared-twin-alt", 2000, 1333, "Shared twin room with a rattan eye mirror above the beds", "50% 55%"),
  roomQuad: img("room-quadruple", 2000, 1333, "A bright guest room with white walls, two beds and a polished concrete floor", "50% 55%"),
  roomQuadAlt: img("room-quadruple-alt", 2000, 1333, "Beds and a woven rug in a bright guest room", "50% 55%"),
  bathroom: img("room-open-air-bathroom", 2000, 1333, "En-suite bathroom with pebble floor and open-air shower", "50% 55%"),

  // Team (pairings follow the live Team page)
  priyal: img("team-priyal", 400, 400, "Priyal walking out of the ocean with a surfboard under his arm", "50% 35%"),
  atre: img("team-atre", 854, 1280, "Portrait of Atre smiling in the garden", "50% 30%"),
  idYani: img("team-id-yani", 400, 400, "Id Yani sitting in the splits on the grass with her hands in prayer", "50% 50%"),
  kitchenTeam: img("team-kitchen-housekeeping", 2000, 1330, "The kitchen and housekeeping team standing together in the garden", "50% 40%"),

  // Context (Unsplash photo already used on the live site)
  penjor: img("bali-ceremony-penjor", 1125, 2000, "A Balinese village street lined with bamboo penjor during a ceremony", "50% 40%"),
} satisfies Record<string, Img>;

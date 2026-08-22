import { SpeciesInfo, Badge, TreeCertificate, LeaderboardEntry, Mission, NewsItem } from '../types/anidex';

export const STARTER_SPECIES: SpeciesInfo[] = [
  {
    id: 'sp-1',
    commonName: 'Monarch Butterfly',
    scientificName: 'Danaus plexippus',
    category: 'Insect',
    rarity: 'Rare',
    iucnStatus: 'Endangered',
    habitat: 'Grassland',
    diet: 'Nectar from milkweed and wildflowers',
    description: 'Famous for their incredible multi-generational migration across North America, covering up to 3,000 miles to winter in central Mexico.',
    funFacts: [
      'Monarch caterpillars only eat milkweed plants, which makes them taste poisonous to predators!',
      'A monarch butterfly weighs less than a paperclip!',
      'They use the sun and a magnetic compass in their antennae to navigate thousands of miles.'
    ],
    conservationTip: 'Plant native milkweed species and nectar-rich wildflowers in your garden or schoolyard to create vital resting waystations!',
    defaultImageUrl: 'https://share.google/jWBrDEwtDB0oPbowr',
    soundType: 'insect',
    ecoPointsReward: 80
  },
  {
    id: 'sp-2',
    commonName: 'Red Fox',
    scientificName: 'Vulpes vulpes',
    category: 'Mammal',
    rarity: 'Uncommon',
    iucnStatus: 'Least Concern',
    habitat: 'Forest',
    diet: 'Omnivore: small rodents, berries, birds, and insects',
    description: 'Highly adaptable predators found across forests, grasslands, and even bustling urban neighborhoods.',
    funFacts: [
      'Red foxes use the Earth\'s magnetic field to accurately pounce on prey hidden underneath thick snow!',
      'Their bushy tail, called a brush, acts as a warm blanket during freezing winter nights.',
      'A fox\'s hearing is so sharp they can hear a watch ticking 40 yards away!'
    ],
    conservationTip: 'Never feed wild foxes or leave food garbage uncovered. Keep natural woodland corridors intact!',
    defaultImageUrl: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=800&q=80',
    soundType: 'mammal',
    ecoPointsReward: 50
  },
  {
    id: 'sp-3',
    commonName: 'Blue Jay',
    scientificName: 'Cyanocitta cristata',
    category: 'Bird',
    rarity: 'Common',
    iucnStatus: 'Least Concern',
    habitat: 'Urban',
    diet: 'Acorns, nuts, seeds, caterpillars, and berries',
    description: 'Intelligent and noisy songbirds known for their brilliant cobalt blue plumage and distinct head crest.',
    funFacts: [
      'Blue jays can expertly mimic the call of red-shouldered hawks to warn other birds of danger!',
      'They help grow oak forests by burying thousands of acorns in the fall and forgetting where they hid some of them!',
      'The blue feather color isn\'t from pigment; it\'s caused by light scattering through microscopic pockets in the feathers!'
    ],
    conservationTip: 'Keep domestic cats indoors and install window collision warnings to protect backyard songbirds.',
    defaultImageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Blue_jay_in_PP_%28cropped%29.jpg/800px-Blue_jay_in_PP_%28cropped%29.jpg',
    soundType: 'bird',
    ecoPointsReward: 30
  },
  {
    id: 'sp-4',
    commonName: 'Indian Peafowl (Peacock)',
    scientificName: 'Pavo cristatus',
    category: 'Bird',
    rarity: 'Common',
    iucnStatus: 'Least Concern',
    habitat: 'Grassland',
    diet: 'Seeds, insects, small reptiles, berries, and flower petals',
    description: 'The iconic national bird of India, celebrated worldwide for the male\'s magnificent iridescent train of fan-shaped tail feathers.',
    funFacts: [
      'A peacock\'s tail train can feature over 200 colorful feathers decorated with shimmering eye-spots (ocelli)!',
      'Despite their heavy tail feathers, peacocks are capable of short flights up into forest trees to sleep safely overnight.',
      'Their loud honking call can alert surrounding jungle wildlife to the presence of lurking leopards or tigers!'
    ],
    conservationTip: 'Protect native scrubland and avoid using chemical rodenticides near rural farm borders.',
    defaultImageUrl: 'https://images.unsplash.com/photo-1536514072410-5019a3c69182?auto=format&fit=crop&w=800&q=80',
    soundType: 'bird',
    ecoPointsReward: 35
  },
  {
    id: 'sp-5',
    commonName: 'House Sparrow',
    scientificName: 'Passer domesticus',
    category: 'Bird',
    rarity: 'Common',
    iucnStatus: 'Least Concern',
    habitat: 'Urban',
    diet: 'Seeds, grains, crumbs, and small urban insects',
    description: 'Friendly, chirpy songbirds that have lived alongside human towns, courtyards, and farmsteads for thousands of years.',
    funFacts: [
      'Sparrows take frequent dust baths to keep their feathers clean and parasite-free!',
      'They fly at speeds up to 24 miles per hour when fluttering between garden bushes.',
      'Sparrows prefer nesting in small nooks in eaves, birdhouses, and dense climbing ivy.'
    ],
    conservationTip: 'Hang small wooden birdhouses and shallow water bowls on balconies to support urban sparrow populations.',
    defaultImageUrl: 'https://images.unsplash.com/photo-1555169062-013468b47731?auto=format&fit=crop&w=800&q=80',
    soundType: 'bird',
    ecoPointsReward: 25
  },
  {
    id: 'sp-6',
    commonName: 'Honeybee',
    scientificName: 'Apis mellifera',
    category: 'Insect',
    rarity: 'Common',
    iucnStatus: 'Least Concern',
    habitat: 'Urban',
    diet: 'Flower nectar and pollen',
    description: 'Vital social pollinators that live in complex colonies governed by a queen, communicating through intricate waggle dances.',
    funFacts: [
      'To make just one pound of honey, a bee colony must visit over 2 million flowers!',
      'Honeybees communicate the precise direction and distance of flower patches by doing a figure-eight "waggle dance"!',
      'A single bee will produce only about 1/12th of a teaspoon of honey during its entire lifespan.'
    ],
    conservationTip: 'Avoid chemical pesticides in your garden and leave dandelion and clover blooms for early spring bee foraging.',
    defaultImageUrl: 'https://images.unsplash.com/photo-1568526381923-caf3fd520382?auto=format&fit=crop&w=800&q=80',
    soundType: 'insect',
    ecoPointsReward: 30
  },
  {
    id: 'sp-7',
    commonName: 'Seven-Spotted Ladybug',
    scientificName: 'Coccinella septempunctata',
    category: 'Insect',
    rarity: 'Common',
    iucnStatus: 'Least Concern',
    habitat: 'Urban',
    diet: 'Aphids, scale insects, and plant pests',
    description: 'Beloved garden beetle with a bright scarlet wing case spotted with seven black dots, acting as natural biological pest control.',
    funFacts: [
      'A single ladybug can devour up to 5,000 aphids during its lifetime!',
      'When threatened, they secrete a tiny drop of bitter yellow fluid from their leg joints to deter predators.',
      'Their bright red color is a warning signal in nature called aposematism, advertising that they taste bad.'
    ],
    conservationTip: 'Encourage natural garden predators instead of spraying chemical insecticides in vegetable patches.',
    defaultImageUrl: 'https://images.unsplash.com/photo-1533450718592-29d45635f0a9?auto=format&fit=crop&w=800&q=80',
    soundType: 'insect',
    ecoPointsReward: 30
  },
  {
    id: 'sp-8',
    commonName: 'Chital (Spotted Deer)',
    scientificName: 'Axis axis',
    category: 'Mammal',
    rarity: 'Uncommon',
    iucnStatus: 'Least Concern',
    habitat: 'Forest',
    diet: 'Grasses, fallen leaves, fruits, and tree bark',
    description: 'Graceful woodland deer native to the Indian subcontinent, covered in golden reddish fur decorated with white spots throughout their life.',
    funFacts: [
      'Unlike many other deer species, adult Chital retain their camouflage white spots even into adulthood!',
      'Chital deer often form mutual feeding partnerships with langur monkeys; monkeys drop fruits from treetop branches while deer watch for predators below.',
      'Male Chital grow impressive lyre-shaped antlers that shed and regrow each year.'
    ],
    conservationTip: 'Support tiger reserves and natural woodland sanctuaries that maintain balanced herbivore populations.',
    defaultImageUrl: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=800&q=80',
    soundType: 'mammal',
    ecoPointsReward: 55
  },
  {
    id: 'sp-9',
    commonName: 'Eastern Red-backed Salamander',
    scientificName: 'Plethodon cinereus',
    category: 'Amphibian',
    rarity: 'Uncommon',
    iucnStatus: 'Least Concern',
    habitat: 'Forest',
    diet: 'Small ants, mites, spiders, and soil invertebrates',
    description: 'Small woodland amphibians that live under moist decaying logs and leaf litter in temperate forests.',
    funFacts: [
      'They have no lungs at all! They breathe completely through their damp skin and the lining of their mouth.',
      'If attacked by a predator, they can drop their wiggling tail as a decoy and regenerate a new one later!',
      'In some healthy forests, the total weight of salamanders exceeds the weight of all birds and mammals combined!'
    ],
    conservationTip: 'Leave fallen logs, rotting leaf litter, and rocks undisturbed in damp woodlands where amphibians nest.',
    defaultImageUrl: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80',
    soundType: 'amphibian',
    ecoPointsReward: 60
  },
  {
    id: 'sp-10',
    commonName: 'Indian Flying Fox',
    scientificName: 'Pteropus medius',
    category: 'Mammal',
    rarity: 'Uncommon',
    iucnStatus: 'Least Concern',
    habitat: 'Urban',
    diet: 'Ripe mangoes, guavas, figs, nectar, and pollen',
    description: 'One of the largest bat species on Earth, with a wingspan stretching up to 5 feet, playing an essential role in forest seed dispersal.',
    funFacts: [
      'They do not use echolocation; instead, they rely on sharp eyesight and a keen sense of smell to locate fruit trees at night!',
      'They pollinate night-blooming flowers and spread seeds across hundreds of miles of tropical forests.',
      'During daytime heat, they fan themselves with their wide leathery wings to stay cool.'
    ],
    conservationTip: 'Protect roosting fruit trees and dispel myths about fruit bats to preserve forest seed multipliers.',
    defaultImageUrl: 'https://images.unsplash.com/photo-1540573133985-778988177a31?auto=format&fit=crop&w=800&q=80',
    soundType: 'mammal',
    ecoPointsReward: 65
  },
  {
    id: 'sp-11',
    commonName: 'Fly Agaric Mushroom',
    scientificName: 'Amanita muscaria',
    category: 'Fungus',
    rarity: 'Rare',
    iucnStatus: 'Least Concern',
    habitat: 'Forest',
    diet: 'Mycorrhizal symbiotic partnership with birch and pine tree roots',
    description: 'Iconic red-and-white spotted toadstool fungus that forms vast underground mycelial networks supporting forest ecosystems.',
    funFacts: [
      'The mushroom cap you see is just the fruit; the actual organism is a massive web of white threads underground called mycelium!',
      'It trades essential water and minerals with tree roots in exchange for tree sugars—the "Wood Wide Web"!',
      'Despite looking like a fairy-tale house, this mushroom is poisonous to humans!'
    ],
    conservationTip: 'Never kick or destroy wild mushrooms; they are vital soil recyclers and nourishment hubs for ancient trees.',
    defaultImageUrl: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=80',
    soundType: 'general',
    ecoPointsReward: 90
  },
  {
    id: 'sp-12',
    commonName: 'King Cobra',
    scientificName: 'Ophiophagus hannah',
    category: 'Reptile',
    rarity: 'Rare',
    iucnStatus: 'Vulnerable',
    habitat: 'Forest',
    diet: 'Exclusively other snakes and small monitor lizards',
    description: 'The longest venomous snake in the world, growing up to 18 feet long, revered as a top apex predator in Asian rainforests.',
    funFacts: [
      'King Cobras are the only snake species on Earth that build a dedicated nest out of dead leaves for their eggs!',
      'When threatened, a King Cobra can raise one-third of its body off the ground and stare a grown human straight in the eye.',
      'A single venomous strike from a King Cobra contains enough neurotoxin to fell an adult Asian Elephant!'
    ],
    conservationTip: 'Support snake conservation call centers that safely relocate wild cobras away from human villages.',
    defaultImageUrl: 'https://images.unsplash.com/photo-1531386151447-fd76ad50012f?auto=format&fit=crop&w=800&q=80',
    soundType: 'general',
    ecoPointsReward: 100
  },
  {
    id: 'sp-13',
    commonName: 'Indian Leopard',
    scientificName: 'Panthera pardus fusca',
    category: 'Mammal',
    rarity: 'Rare',
    iucnStatus: 'Vulnerable',
    habitat: 'Mountain',
    diet: 'Deer, wild boar, monkeys, and small livestock',
    description: 'A master of stealth and agility, capable of carrying prey heavier than itself up into forest tree branches to eat undisturbed.',
    funFacts: [
      'Their golden coats are decorated with rosette spots that act as natural shadow camouflage in dappled sunlight.',
      'Leopards can leap up to 20 feet horizontally and 10 feet vertically in a single bound!',
      'Their powerful shoulder muscles allow them to drag prey weighing over 100 kg up vertical tree trunks.'
    ],
    conservationTip: 'Support anti-poaching forest patrols and community livestock compensation funds in big cat corridors.',
    defaultImageUrl: 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=800&q=80',
    soundType: 'mammal',
    ecoPointsReward: 110
  },
  {
    id: 'sp-14',
    commonName: 'Great Hornbill',
    scientificName: 'Buceros bicornis',
    category: 'Bird',
    rarity: 'Rare',
    iucnStatus: 'Vulnerable',
    habitat: 'Forest',
    diet: 'Figs, forest fruits, small lizards, and nestling birds',
    description: 'Magnificent canopy birds with a heavy yellow horn-like casque resting atop their massive beak, key seed dispersers of rainforest trees.',
    funFacts: [
      'Their heavy wingbeats produce a deep whooshing sound that can be heard up to a mile away through forest foliage!',
      'Mother hornbills seal themselves inside tree hollow nests during egg incubation, leaving only a slit for the father to pass fruit.',
      'The yellow coloration on their casque is caused by natural preen oils spread during grooming!'
    ],
    conservationTip: 'Preserve old-growth forest canopy trees containing large hollow cavities needed for hornbill nesting.',
    defaultImageUrl: 'https://images.unsplash.com/photo-1606567595334-d39972c85dbe?auto=format&fit=crop&w=800&q=80',
    soundType: 'bird',
    ecoPointsReward: 105
  },
  {
    id: 'sp-15',
    commonName: 'Coast Redwood',
    scientificName: 'Sequoia sempervirens',
    category: 'Plant',
    rarity: 'Epic',
    iucnStatus: 'Endangered',
    habitat: 'Forest',
    diet: 'Sunlight (Photosynthesis), soil nutrients, and coastal fog moisture',
    description: 'The tallest living trees on Earth, reaching heights over 370 feet and living for more than 2,000 years.',
    funFacts: [
      'Redwood bark can be up to 1 foot thick and is naturally resistant to wildfires and insect pests!',
      'They absorb up to 40% of their water requirement directly from dense coastal fog through their needles.',
      'Their roots only grow 6 to 12 feet deep but intertwine with neighboring trees like underground hands for stability!'
    ],
    conservationTip: 'Support old-growth forest protection and participate in local native tree sapling planting drives!',
    defaultImageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
    soundType: 'general',
    ecoPointsReward: 120
  },
  {
    id: 'sp-16',
    commonName: 'Asian Elephant',
    scientificName: 'Elephas maximus',
    category: 'Mammal',
    rarity: 'Epic',
    iucnStatus: 'Endangered',
    habitat: 'Forest',
    diet: 'Grasses, bamboo, roots, bark, leaves, and sugarcane',
    description: 'Regal keystone ecosystem engineers that shape woodland pathways, dig waterholes for other species, and disperse rainforest seeds.',
    funFacts: [
      'An elephant\'s trunk contains over 40,000 individual muscles—far more than the entire human body!',
      'They communicate over miles using low-frequency infrasound calls that rumble through the ground and vibrate through elephant feet.',
      'They spend up to 16 hours a day consuming over 150 kg of plant vegetation!'
    ],
    conservationTip: 'Protect migratory elephant corridors connecting national parks and prevent habitat fragmentation.',
    defaultImageUrl: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=800&q=80',
    soundType: 'mammal',
    ecoPointsReward: 135
  },
  {
    id: 'sp-17',
    commonName: 'Royal Bengal Tiger',
    scientificName: 'Panthera tigris tigris',
    category: 'Mammal',
    rarity: 'Legendary',
    iucnStatus: 'Endangered',
    habitat: 'Forest',
    diet: 'Wild deer, wild boar, gaurs, and buffaloes',
    description: 'The apex predator of Asian jungles and mangroves, renowned for its majestic orange fur laced with unique dark stripes. A true Legendary discovery in AniDEX!',
    funFacts: [
      'No two tigers have the exact same stripe pattern! Their stripes are like human fingerprints and are even printed onto their skin.',
      'Unlike domestic housecats, Bengal tigers love water and are extraordinary swimmers, easily crossing rivers up to 4 miles wide!',
      'A tiger\'s roar can be heard up to 2 miles (3 km) away through dense jungle foliage.'
    ],
    conservationTip: 'Support Project Tiger reserves, habitat corridors, and eco-tourism initiatives that empower indigenous forest communities.',
    defaultImageUrl: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=800&q=80',
    soundType: 'mammal',
    ecoPointsReward: 200
  },
  {
    id: 'sp-18',
    commonName: 'Snow Leopard',
    scientificName: 'Panthera uncia',
    category: 'Mammal',
    rarity: 'Legendary',
    iucnStatus: 'Vulnerable',
    habitat: 'Mountain',
    diet: 'Bharal (blue sheep), ibex, marmots, and pikas',
    description: 'The mystical "Ghost of the Mountains" inhabiting high elevation Himalayan cliffs. Highly elusive and prized as an ultimate Legendary registration.',
    funFacts: [
      'Their extra-thick bushy tail is nearly as long as their body, used for balance on narrow cliff ledges and wrapped around their face like a warm scarf while sleeping!',
      'Their wide furred paws act like natural snowshoes to prevent them from sinking into deep Himalayan drifts.',
      'Unlike other big cats, snow leopards cannot roar—they purr, meow, and make a friendly puffing sound called a "chuff".'
    ],
    conservationTip: 'Support Himalayan community wildlife guards and predator-proof livestock pens for high-altitude herders.',
    defaultImageUrl: 'https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?auto=format&fit=crop&w=800&q=80',
    soundType: 'mammal',
    ecoPointsReward: 220
  },
  {
    id: 'sp-19',
    commonName: 'Green Sea Turtle',
    scientificName: 'Chelonia mydas',
    category: 'Reptile',
    rarity: 'Legendary',
    iucnStatus: 'Endangered',
    habitat: 'Coastal',
    diet: 'Seagrass and marine algae',
    description: 'Ancient ocean voyagers that migrate thousands of miles across open seas between feeding grounds and nesting beaches.',
    funFacts: [
      'They can hold their breath underwater for up to 5 hours while sleeping!',
      'Their name comes from the greenish color of their fat crust, caused by their vegetarian diet of seagrass.',
      'Female sea turtles return to the exact same sandy beach where they hatched decades ago to lay their own eggs!'
    ],
    conservationTip: 'Reduce single-use plastic waste and participate in coastal beach cleanups to keep oceans safe.',
    defaultImageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
    soundType: 'marine',
    ecoPointsReward: 180
  },
  {
    id: 'sp-20',
    commonName: 'Western Lowland Gorilla',
    scientificName: 'Gorilla gorilla gorilla',
    category: 'Mammal',
    rarity: 'Legendary',
    iucnStatus: 'Critically Endangered',
    habitat: 'Forest',
    diet: 'Roots, shoots, fruit, wild celery, and bark',
    description: 'A gentle giant of the Congo Basin rainforests. Silverbacks lead family troops with remarkable intelligence, vocalizations, and emotional depth.',
    funFacts: [
      'Gorillas share over 98% of their DNA sequence with humans, making them one of our closest living relatives in nature!',
      'Each individual gorilla has a unique nose print, just like human fingerprints, which scientists use for identification.',
      'They build fresh woven leaf nests every single night on the forest floor or in sturdy tree branches to sleep.'
    ],
    conservationTip: 'Recycle old electronics and phones to reduce demand for coltan mining in gorilla rainforest habitats.',
    defaultImageUrl: '/src/assets/images/gorilla_register_1785993768782.jpg',
    soundType: 'mammal',
    ecoPointsReward: 180
  }
];

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'badge-1',
    title: 'First Discovery',
    description: 'Photograph and verify your very first wild species in AniDEX!',
    icon: '📸',
    category: 'exploration',
    isUnlocked: true,
    unlockedAt: '2 days ago',
    progressCurrent: 1,
    progressRequired: 1
  },
  {
    id: 'badge-2',
    title: 'Forest Explorer',
    description: 'Discover 3 different species in a natural Forest habitat.',
    icon: '🌲',
    category: 'exploration',
    isUnlocked: true,
    unlockedAt: 'Yesterday',
    progressCurrent: 3,
    progressRequired: 3
  },
  {
    id: 'badge-3',
    title: 'Biodiversity Champion',
    description: 'Achieve an Exploration Diversity Score over 150 points!',
    icon: '🏆',
    category: 'diversity',
    isUnlocked: false,
    progressCurrent: 85,
    progressRequired: 150
  },
  {
    id: 'badge-4',
    title: 'Pollinator Protector',
    description: 'Spot and log 5 insect or bird pollinators in the wild.',
    icon: '🐝',
    category: 'conservation',
    isUnlocked: false,
    progressCurrent: 2,
    progressRequired: 5
  },
  {
    id: 'badge-5',
    title: 'Tree Sponsor',
    description: 'Sponsor your first real-world tree plantation with EcoPoints!',
    icon: '🌱',
    category: 'conservation',
    isUnlocked: true,
    unlockedAt: 'Last week',
    progressCurrent: 1,
    progressRequired: 1
  },
  {
    id: 'badge-6',
    title: '7-Day Nature Streak',
    description: 'Log at least one wildlife observation for 7 consecutive days.',
    icon: '🔥',
    category: 'streak',
    isUnlocked: false,
    progressCurrent: 4,
    progressRequired: 7
  }
];

export const INITIAL_TREE_CERTIFICATES: TreeCertificate[] = [
  {
    id: 'cert-1',
    serialNumber: 'ADX-TREE-2026-8841',
    treeSpeciesName: 'Coast Redwood (Sequoia sempervirens)',
    partnerNgo: 'One Tree Planted & Redwoods Restoration',
    locationCountry: 'California, USA',
    sponsoredDate: 'July 18, 2026',
    ecoPointsSpent: 500,
    childName: 'Leo the Forest Scout',
    parentApproved: true,
    dedicationMessage: 'Planted in honor of backyard pollinators and healthy forests!',
    treeCoordinates: { lat: 41.2132, lng: -124.0046 }
  }
];

export const INITIAL_MISSIONS: Mission[] = [
  {
    id: 'm-1',
    title: 'Pollinator Quest',
    description: 'Find and photograph a bee, butterfly, or hummingbird visiting a flower.',
    targetCategory: 'Insect',
    ecoPointsReward: 50,
    xpReward: 100,
    isCompleted: false,
    progress: 0,
    maxProgress: 1,
    iconName: 'flower'
  },
  {
    id: 'm-2',
    title: 'Bark & Leaves',
    description: 'Spot and photograph a native tree or plant species in your neighborhood park.',
    targetCategory: 'Plant',
    ecoPointsReward: 40,
    xpReward: 80,
    isCompleted: true,
    progress: 1,
    maxProgress: 1,
    iconName: 'tree-pine'
  },
  {
    id: 'm-3',
    title: 'Feathered Friend',
    description: 'Log any wild bird songster in an Urban or Forest habitat.',
    targetCategory: 'Bird',
    ecoPointsReward: 60,
    xpReward: 120,
    isCompleted: false,
    progress: 0,
    maxProgress: 1,
    iconName: 'bird'
  }
];

export const MOCK_LEADERBOARDS: Record<'weekly' | 'monthly' | 'school' | 'city' | 'state', LeaderboardEntry[]> = {
  weekly: [
    { id: 'lb-1', rank: 1, name: 'Aarav Sharma "Tiger Tracker"', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80', level: 9, diversityScore: 310, verifiedObservations: 24, uniqueHabitats: 5, ecoPoints: 1680, schoolOrCity: 'Delhi Public School' },
    { id: 'lb-2', rank: 2, name: 'Ananya Rao "Jungle Sentinel"', avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80', level: 8, diversityScore: 285, verifiedObservations: 21, uniqueHabitats: 4, ecoPoints: 1450, schoolOrCity: 'St. Xavier\'s Academy' },
    { id: 'lb-3', rank: 3, name: 'Maya "Bug Whisperer"', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80', level: 8, diversityScore: 240, verifiedObservations: 18, uniqueHabitats: 4, ecoPoints: 1250, schoolOrCity: 'Oakwood Elementary' },
    { id: 'lb-4', rank: 4, name: 'Vivaan Gupta "Peacock Watcher"', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80', level: 7, diversityScore: 215, verifiedObservations: 16, uniqueHabitats: 4, ecoPoints: 1100, schoolOrCity: 'Green Valley School' },
    { id: 'lb-5', rank: 5, name: 'Leo the Forest Scout', avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80', level: 5, diversityScore: 185, verifiedObservations: 12, uniqueHabitats: 3, ecoPoints: 680, isCurrentUser: true, schoolOrCity: 'Oakwood Elementary' },
    { id: 'lb-6', rank: 6, name: 'Priya Patel "Wetland Guardian"', avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80', level: 6, diversityScore: 170, verifiedObservations: 14, uniqueHabitats: 3, ecoPoints: 940, schoolOrCity: 'Modern High School' },
    { id: 'lb-7', rank: 7, name: 'Sammy "Bird Spotter"', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80', level: 6, diversityScore: 160, verifiedObservations: 15, uniqueHabitats: 2, ecoPoints: 910, schoolOrCity: 'Lincoln Middle' },
    { id: 'lb-8', rank: 8, name: 'Rohan Deshmukh "Canopy Explorer"', avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80', level: 5, diversityScore: 145, verifiedObservations: 11, uniqueHabitats: 3, ecoPoints: 780, schoolOrCity: 'Sanskriti School' },
    { id: 'lb-9', rank: 9, name: 'Diya Sundaram "Bird Songster"', avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80', level: 5, diversityScore: 130, verifiedObservations: 10, uniqueHabitats: 2, ecoPoints: 620, schoolOrCity: 'National Public School' },
    { id: 'lb-10', rank: 10, name: 'Aiden the Botanist', avatarUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80', level: 4, diversityScore: 120, verifiedObservations: 9, uniqueHabitats: 2, ecoPoints: 540, schoolOrCity: 'Green Valley School' }
  ],
  monthly: [
    { id: 'lbm-1', rank: 1, name: 'Aarav Sharma "Tiger Tracker"', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80', level: 9, diversityScore: 890, verifiedObservations: 68, uniqueHabitats: 6, ecoPoints: 4800, schoolOrCity: 'Delhi Public School' },
    { id: 'lbm-2', rank: 2, name: 'Priya Patel "Wetland Guardian"', avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80', level: 6, diversityScore: 740, verifiedObservations: 58, uniqueHabitats: 5, ecoPoints: 3950, schoolOrCity: 'Modern High School' },
    { id: 'lbm-3', rank: 3, name: 'Maya "Bug Whisperer"', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80', level: 8, diversityScore: 680, verifiedObservations: 52, uniqueHabitats: 5, ecoPoints: 3400, schoolOrCity: 'Oakwood Elementary' },
    { id: 'lbm-4', rank: 4, name: 'Kabir Mehta "Insect Detective"', avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80', level: 7, diversityScore: 560, verifiedObservations: 46, uniqueHabitats: 4, ecoPoints: 3100, schoolOrCity: 'Bombay Scottish' },
    { id: 'lbm-5', rank: 5, name: 'Sammy "Bird Spotter"', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80', level: 6, diversityScore: 490, verifiedObservations: 41, uniqueHabitats: 4, ecoPoints: 2800, schoolOrCity: 'Lincoln Middle' },
    { id: 'lbm-6', rank: 6, name: 'Ishaan Joshi "Mangrove Explorer"', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80', level: 6, diversityScore: 450, verifiedObservations: 38, uniqueHabitats: 4, ecoPoints: 2400, schoolOrCity: 'Loyola School' },
    { id: 'lbm-7', rank: 7, name: 'Leo the Forest Scout', avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80', level: 5, diversityScore: 420, verifiedObservations: 34, uniqueHabitats: 3, ecoPoints: 1980, isCurrentUser: true, schoolOrCity: 'Oakwood Elementary' },
    { id: 'lbm-8', rank: 8, name: 'Kavya Nambiar "Ocean Sentinel"', avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80', level: 5, diversityScore: 390, verifiedObservations: 31, uniqueHabitats: 3, ecoPoints: 1850, schoolOrCity: 'Choice School' }
  ],
  school: [
    { id: 'lbs-1', rank: 1, name: 'Ananya Rao "Jungle Sentinel"', avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80', level: 8, diversityScore: 285, verifiedObservations: 21, uniqueHabitats: 4, ecoPoints: 1450, schoolOrCity: 'Grade 5 - Oakwood' },
    { id: 'lbs-2', rank: 2, name: 'Maya "Bug Whisperer"', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80', level: 8, diversityScore: 240, verifiedObservations: 18, uniqueHabitats: 4, ecoPoints: 1250, schoolOrCity: 'Grade 5 - Oakwood' },
    { id: 'lbs-3', rank: 3, name: 'Leo the Forest Scout', avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80', level: 5, diversityScore: 185, verifiedObservations: 12, uniqueHabitats: 3, ecoPoints: 680, isCurrentUser: true, schoolOrCity: 'Grade 4 - Oakwood' },
    { id: 'lbs-4', rank: 4, name: 'Devansh Kulkarni "Bio-Scout"', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80', level: 5, diversityScore: 175, verifiedObservations: 13, uniqueHabitats: 3, ecoPoints: 720, schoolOrCity: 'Grade 4 - Oakwood' },
    { id: 'lbs-5', rank: 5, name: 'Zoe "Wetland Explorer"', avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80', level: 5, diversityScore: 155, verifiedObservations: 11, uniqueHabitats: 3, ecoPoints: 620, schoolOrCity: 'Grade 5 - Oakwood' },
    { id: 'lbs-6', rank: 6, name: 'Meera Nair "Flora Finder"', avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80', level: 4, diversityScore: 140, verifiedObservations: 10, uniqueHabitats: 2, ecoPoints: 580, schoolOrCity: 'Grade 4 - Oakwood' },
    { id: 'lbs-7', rank: 7, name: 'Arjun Verma "Himalayan Hiker"', avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80', level: 4, diversityScore: 125, verifiedObservations: 9, uniqueHabitats: 2, ecoPoints: 510, schoolOrCity: 'Grade 3 - Oakwood' }
  ],
  city: [
    { id: 'lbc-1', rank: 1, name: 'Delhi Public School Nature Club', avatarUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=200&q=80', level: 14, diversityScore: 2450, verifiedObservations: 188, uniqueHabitats: 7, ecoPoints: 14200, schoolOrCity: 'Delhi NCR Lead' },
    { id: 'lbc-2', rank: 2, name: 'Oakwood Elementary Squad', avatarUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=200&q=80', level: 12, diversityScore: 1840, verifiedObservations: 142, uniqueHabitats: 6, ecoPoints: 9800, schoolOrCity: 'Sunnyvale Lead School' },
    { id: 'lbc-3', rank: 3, name: 'Bombay Scottish Eco-Rangers', avatarUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=200&q=80', level: 11, diversityScore: 1750, verifiedObservations: 132, uniqueHabitats: 6, ecoPoints: 9100, schoolOrCity: 'Mumbai District' },
    { id: 'lbc-4', rank: 4, name: 'Lincoln Middle Ecology Club', avatarUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=200&q=80', level: 10, diversityScore: 1620, verifiedObservations: 118, uniqueHabitats: 5, ecoPoints: 8400, schoolOrCity: 'Lincoln Middle' },
    { id: 'lbc-5', rank: 5, name: 'National Public School Green Team', avatarUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=200&q=80', level: 10, diversityScore: 1490, verifiedObservations: 110, uniqueHabitats: 5, ecoPoints: 7600, schoolOrCity: 'Bengaluru South' }
  ],
  state: [
    { id: 'lbst-1', rank: 1, name: 'Bay Area Youth BioBlitz Squad', avatarUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=200&q=80', level: 15, diversityScore: 4900, verifiedObservations: 412, uniqueHabitats: 7, ecoPoints: 28500, schoolOrCity: 'Northern District' },
    { id: 'lbst-2', rank: 2, name: 'Maharashtra Youth Tiger & Wildlife Guild', avatarUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=200&q=80', level: 14, diversityScore: 4200, verifiedObservations: 360, uniqueHabitats: 7, ecoPoints: 24100, schoolOrCity: 'Western State Region' },
    { id: 'lbst-3', rank: 3, name: 'Karnataka Western Ghats Explorers', avatarUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=200&q=80', level: 13, diversityScore: 3850, verifiedObservations: 325, uniqueHabitats: 6, ecoPoints: 21000, schoolOrCity: 'Southern State Alliance' },
    { id: 'lbst-4', rank: 4, name: 'Oakwood Elementary Squad', avatarUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=200&q=80', level: 12, diversityScore: 1840, verifiedObservations: 142, uniqueHabitats: 6, ecoPoints: 9800, schoolOrCity: 'Oakwood Elementary' }
  ]
};

export const MOCK_NEWS: NewsItem[] = [
  {
    id: 'n-1',
    title: 'Monarch Butterfly Populations Show Resurgence in Coastal Preserves',
    summary: 'Thanks to citizen science efforts and school yard milkweed plantings, monarch sightings have increased by 14% across western migration routes this season.',
    source: 'National Biodiversity Monitor',
    url: 'https://www.worldwildlife.org',
    date: 'July 25, 2026',
    category: 'Endangered Recovery'
  },
  {
    id: 'n-2',
    title: 'Global School BioBlitz Challenges 50,000 Students to Log Local Flora',
    summary: 'AniDEX partner schools launch the Summer Eco-Quest, encouraging youth to document native pollinators and tree health in urban parks.',
    source: 'Youth Conservation Initiative',
    url: 'https://www.onetreeplanted.org',
    date: 'July 22, 2026',
    category: 'BioBlitz Event'
  },
  {
    id: 'n-3',
    title: 'One Tree Planted Reaches 10 Million Trees Planted via Youth Sponsorships',
    summary: 'Children redeeming EcoPoints in educational gamified apps contributed to restoring over 5,000 acres of damaged woodland habitats.',
    source: 'Green Earth Gazette',
    url: 'https://www.onetreeplanted.org',
    date: 'July 15, 2026',
    category: 'Tree Planting'
  }
];

// Test Lab Sample Images for Instant UI & AI Edge Case Verification!
export interface TestLabSample {
  id: string;
  name: string;
  categoryLabel: string;
  expectedResult: 'live_wildlife' | 'zoo_educational' | 'fake_rejected';
  description: string;
  imageUrl: string;
  simulatedHabitat: 'Forest' | 'Urban' | 'Wetland' | 'Grassland' | 'Coastal';
}

export const TEST_LAB_SAMPLES: TestLabSample[] = [
  {
    id: 'test-gorilla',
    name: 'Western Lowland Gorilla',
    categoryLabel: '🦍 Live Species Capture (Primate)',
    expectedResult: 'live_wildlife',
    description: 'A wild silverback Western Lowland Gorilla captured in dense rainforest canopy. AI verifies species, awards 180 EcoPoints and Legendary Pokédex card!',
    imageUrl: '/src/assets/images/gorilla_register_1785993768782.jpg',
    simulatedHabitat: 'Forest'
  },
  {
    id: 'test-1',
    name: 'Wild Monarch Butterfly',
    categoryLabel: '✅ Valid Live Capture (Wild Insect)',
    expectedResult: 'live_wildlife',
    description: 'A genuine wildlife photo of a Monarch butterfly on a wildflower. Should award full EcoPoints and Pokédex card!',
    imageUrl: 'https://share.google/jWBrDEwtDB0oPbowr',
    simulatedHabitat: 'Grassland'
  },
  {
    id: 'test-2',
    name: 'Wild Red Fox',
    categoryLabel: '✅ Valid Live Capture (Wild Mammal)',
    expectedResult: 'live_wildlife',
    description: 'A wild red fox captured roaming through woodland trees. Should award uncommon badge and 50 EcoPoints.',
    imageUrl: 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=800&q=80',
    simulatedHabitat: 'Forest'
  },
  {
    id: 'test-3',
    name: 'Zoo Giant Panda',
    categoryLabel: '⚠️ Zoo / Aquarium Enclosure (Educational Mode)',
    expectedResult: 'zoo_educational',
    description: 'A captive Giant Panda inside a zoo enclosure with manmade structures. Should trigger Educational Mode (no competitive EcoPoints, but full Pokédex learning!).',
    imageUrl: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef9?auto=format&fit=crop&w=800&q=80',
    simulatedHabitat: 'Urban'
  },
  {
    id: 'test-4',
    name: 'AI-Generated Fantasy Dragon / Screenshot',
    categoryLabel: '🚫 Fake / AI / Screenshot Reject',
    expectedResult: 'fake_rejected',
    description: 'A synthetic 3D dragon / digital graphic screenshot. Should be instantly rejected by AI Fake Detection to keep leaderboards fair!',
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    simulatedHabitat: 'Urban'
  },
  {
    id: 'test-5',
    name: 'Blue Halfmoon Betta Fish',
    categoryLabel: '🐠 Aquarium Pet Capture (Betta Fish)',
    expectedResult: 'live_wildlife',
    description: 'A striking blue halfmoon tail Betta fish in an aquarium. AI scans and identifies the exact Betta fish species!',
    imageUrl: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=800&q=80',
    simulatedHabitat: 'Wetland'
  }
];

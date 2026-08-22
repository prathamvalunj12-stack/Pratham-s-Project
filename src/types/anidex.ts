export type UserRole = 'child' | 'parent' | 'admin';

export type RarityTier = 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary';

export type IUCNStatus = 
  | 'Least Concern' 
  | 'Near Threatened' 
  | 'Vulnerable' 
  | 'Endangered' 
  | 'Critically Endangered' 
  | 'Data Deficient';

export type HabitatType = 'Forest' | 'Urban' | 'Wetland' | 'Grassland' | 'Coastal' | 'Desert' | 'Mountain' | 'Aquatic';

export type SpeciesCategory = 'Mammal' | 'Bird' | 'Insect' | 'Reptile' | 'Amphibian' | 'Plant' | 'Fungus' | 'Marine';

export interface SpeciesInfo {
  id: string;
  commonName: string;
  scientificName: string;
  category: SpeciesCategory;
  rarity: RarityTier;
  iucnStatus: IUCNStatus;
  habitat: HabitatType;
  diet: string;
  description: string;
  funFacts: string[];
  conservationTip: string;
  defaultImageUrl: string;
  soundType: 'bird' | 'mammal' | 'insect' | 'amphibian' | 'marine' | 'general';
  ecoPointsReward: number;
}

export interface Observation {
  id: string;
  speciesId: string;
  commonName: string;
  scientificName: string;
  category: SpeciesCategory;
  rarity: RarityTier;
  iucnStatus: IUCNStatus;
  imageUrl: string;
  timestamp: string;
  location: {
    lat: number;
    lng: number;
    placeName: string;
    habitat: HabitatType;
  };
  confidenceScore: number;
  needsVerification: boolean;
  isEducationalMode: boolean; // True if captured in Zoo/Aquarium/Pet shop
  contextReason?: string;
  isVerifiedByParent: boolean;
  isPubliclyRecognized: boolean;
  notes?: string;
  funFacts: string[];
  conservationTip: string;
  ecoPointsEarned: number;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  targetCategory?: SpeciesCategory;
  targetHabitat?: HabitatType;
  ecoPointsReward: number;
  xpReward: number;
  isCompleted: boolean;
  progress: number;
  maxProgress: number;
  iconName: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'exploration' | 'diversity' | 'conservation' | 'streak' | 'special';
  unlockedAt?: string;
  isUnlocked: boolean;
  progressCurrent: number;
  progressRequired: number;
}

export interface TreeCertificate {
  id: string;
  serialNumber: string;
  treeSpeciesName: string;
  partnerNgo: string; // e.g., "One Tree Planted", "WWF Global", "Green Earth Initiative"
  locationCountry: string;
  sponsoredDate: string;
  ecoPointsSpent: number;
  childName: string;
  parentApproved: boolean;
  dedicationMessage: string;
  treeCoordinates: { lat: number; lng: number };
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  level: number;
  currentXp: number;
  nextLevelXp: number;
  ecoPoints: number;
  totalObservations: number;
  uniqueSpeciesCount: number;
  diversityScore: number; // Calculated by measuring variety across categories & habitats
  streakDays: number;
  parentEmail?: string;
  parentLinked: boolean;
  requireParentApprovalForPublic: boolean;
  schoolName?: string;
  cityName?: string;
  stateName?: string;
}

export interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  avatarUrl: string;
  level: number;
  diversityScore: number;
  verifiedObservations: number;
  uniqueHabitats: number;
  ecoPoints: number;
  isCurrentUser?: boolean;
  schoolOrCity?: string;
}

export interface HotspotLocation {
  name: string;
  address?: string;
  rating?: number;
  description: string;
  targetHabitats: HabitatType[];
  recommendedSpecies: string[];
  mapsUri?: string;
  lat: number;
  lng: number;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  url: string;
  date: string;
  category: 'Endangered Recovery' | 'BioBlitz Event' | 'Tree Planting' | 'Youth Action';
}

export interface AnalysisResponse {
  success: boolean;
  isLiveCapture: boolean;
  rejectionReason?: string;
  isEducationalMode: boolean; // e.g., zoo, aquarium, safari park, pet shop
  contextReason?: string;
  species?: {
    commonName: string;
    scientificName: string;
    category: SpeciesCategory;
    rarity: RarityTier;
    iucnStatus: IUCNStatus;
    habitat: HabitatType;
    diet: string;
    description: string;
    funFacts: string[];
    conservationTip: string;
    confidenceScore: number;
    needsVerification: boolean;
  };
  ecoPointsEarned?: number;
  xpEarned?: number;
}

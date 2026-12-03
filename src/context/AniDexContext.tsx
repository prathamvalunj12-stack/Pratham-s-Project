import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  UserRole, 
  UserProfile, 
  Observation, 
  Mission, 
  Badge, 
  TreeCertificate, 
  SpeciesInfo, 
  LeaderboardEntry,
  HabitatType,
  SpeciesCategory
} from '../types/anidex';
import { 
  STARTER_SPECIES, 
  INITIAL_BADGES, 
  INITIAL_TREE_CERTIFICATES, 
  INITIAL_MISSIONS, 
  MOCK_LEADERBOARDS 
} from '../data/mockData';
import { soundEffects } from '../utils/soundEffects';

export type ActiveTab = 
  | 'explore_map' 
  | 'collection_pokedex' 
  | 'missions' 
  | 'leaderboard' 
  | 'thinking_detective' 
  | 'conservation_news' 
  | 'parent_dashboard' 
  | 'admin_dashboard';

interface AniDexContextType {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  userProfile: UserProfile;
  updateUserProfile: (updater: (prev: UserProfile) => UserProfile) => void;
  observations: Observation[];
  addObservation: (obs: Omit<Observation, 'id' | 'timestamp'>) => Observation;
  verifyObservationByParent: (id: string) => void;
  approvePublicRecognition: (id: string) => void;
  missions: Mission[];
  completeMission: (id: string) => void;
  badges: Badge[];
  treeCertificates: TreeCertificate[];
  sponsorTree: (treeSpeciesName: string, partnerNgo: string, dedicationMessage: string) => boolean;
  approveTreeCertificate: (id: string) => void;
  starterSpecies: SpeciesInfo[];
  selectedSpecies: SpeciesInfo | null;
  setSelectedSpecies: (sp: SpeciesInfo | null) => void;
  isCameraOpen: boolean;
  setIsCameraOpen: (open: boolean) => void;
  isMuted: boolean;
  toggleMute: () => void;
  leaderboards: Record<'weekly' | 'monthly' | 'school' | 'city' | 'state', LeaderboardEntry[]>;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  unlockAllSpecies: () => void;
}

const INITIAL_PROFILE: UserProfile = {
  id: 'user-leo-1',
  name: 'Leo the Forest Scout',
  email: 'leo.scout@anidex-explorer.org',
  avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
  level: 5,
  currentXp: 420,
  nextLevelXp: 500,
  ecoPoints: 680,
  totalObservations: 12,
  uniqueSpeciesCount: 8,
  diversityScore: 185,
  streakDays: 4,
  parentEmail: 'parent.valunj@gmail.com',
  parentLinked: true,
  requireParentApprovalForPublic: true,
  schoolName: 'Oakwood Elementary School',
  cityName: 'Sunnyvale',
  stateName: 'California'
};

const INITIAL_OBSERVATIONS: Observation[] = [
  {
    id: 'obs-101',
    speciesId: 'sp-1',
    commonName: 'Monarch Butterfly',
    scientificName: 'Danaus plexippus',
    category: 'Insect',
    rarity: 'Rare',
    iucnStatus: 'Endangered',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Monarch_Butterfly_Danaus_plexippus_Male_2664px.jpg/330px-Monarch_Butterfly_Danaus_plexippus_Male_2664px.jpg',
    timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
    location: {
      lat: 37.3688,
      lng: -122.0363,
      placeName: 'Sunnyvale Meadow Park',
      habitat: 'Grassland'
    },
    confidenceScore: 96,
    needsVerification: false,
    isEducationalMode: false,
    isVerifiedByParent: true,
    isPubliclyRecognized: true,
    notes: 'Spotted resting on native milkweed leaves near the pond trail!',
    funFacts: [
      'Monarch caterpillars only eat milkweed plants!',
      'A monarch weighs less than a paperclip!',
      'They migrate up to 3,000 miles to winter in Mexico.'
    ],
    conservationTip: 'Plant native milkweed in your garden to nourish monarchs.',
    ecoPointsEarned: 80
  },
  {
    id: 'obs-102',
    speciesId: 'sp-2',
    commonName: 'Red Fox',
    scientificName: 'Vulpes vulpes',
    category: 'Mammal',
    rarity: 'Uncommon',
    iucnStatus: 'Least Concern',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Portrait_of_a_red_fox_in_Rautas_fj%C3%A4llurskog_%28cropped%29.jpg/330px-Portrait_of_a_red_fox_in_Rautas_fj%C3%A4llurskog_%28cropped%29.jpg',
    timestamp: new Date(Date.now() - 86400000 * 5).toISOString(),
    location: {
      lat: 37.3861,
      lng: -122.0839,
      placeName: 'Redwood Woodland Grove',
      habitat: 'Forest'
    },
    confidenceScore: 92,
    needsVerification: false,
    isEducationalMode: false,
    isVerifiedByParent: true,
    isPubliclyRecognized: false,
    notes: 'Saw it trotting silently across fallen pine needles at dusk.',
    funFacts: [
      'Foxes use Earth\'s magnetic field to hunt prey under snow!',
      'Their bushy tail acts like a warm blanket.',
      'They can hear a mouse squeak 100 feet away!'
    ],
    conservationTip: 'Keep natural wildlife corridors and forests connected.',
    ecoPointsEarned: 50
  },
  {
    id: 'obs-103',
    speciesId: 'sp-3',
    commonName: 'Blue Jay',
    scientificName: 'Cyanocitta cristata',
    category: 'Bird',
    rarity: 'Common',
    iucnStatus: 'Least Concern',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Blue_jay_in_PP_%2830960%29.jpg/330px-Blue_jay_in_PP_%2830960%29.jpg',
    timestamp: new Date(Date.now() - 86400000 * 1).toISOString(),
    location: {
      lat: 37.3750,
      lng: -122.0500,
      placeName: 'Oakwood School Courtyard',
      habitat: 'Urban'
    },
    confidenceScore: 99,
    needsVerification: false,
    isEducationalMode: false,
    isVerifiedByParent: true,
    isPubliclyRecognized: true,
    notes: 'Gathering acorns from the school oak tree!',
    funFacts: [
      'Blue jays can mimic hawk calls to warn other birds!',
      'They help grow oak forests by burying acorns.',
      'Their blue color comes from light scattering, not pigment!'
    ],
    conservationTip: 'Keep cats indoors to protect backyard songbirds.',
    ecoPointsEarned: 30
  },
  {
    id: 'obs-104',
    speciesId: 'sp-4',
    commonName: 'Indian Peafowl (Peacock)',
    scientificName: 'Pavo cristatus',
    category: 'Bird',
    rarity: 'Common',
    iucnStatus: 'Least Concern',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Pavo_cristatus_dhanmondi.jpg/330px-Pavo_cristatus_dhanmondi.jpg',
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
    location: {
      lat: 37.3690,
      lng: -122.0380,
      placeName: 'Sunnyvale Botanical Courtyard',
      habitat: 'Grassland'
    },
    confidenceScore: 98,
    needsVerification: false,
    isEducationalMode: false,
    isVerifiedByParent: true,
    isPubliclyRecognized: true,
    notes: 'A magnificent peacock fanning its iridescent train feathers!',
    funFacts: [
      'A peacock train has over 200 colorful feathers with eye-spots!',
      'Peacocks roost overnight in high forest tree branches.',
      'Their honking alarm calls warn jungle animals of predators.'
    ],
    conservationTip: 'Protect native scrubland and avoid using toxic farm chemicals.',
    ecoPointsEarned: 35
  },
  {
    id: 'obs-105',
    speciesId: 'sp-17',
    commonName: 'Royal Bengal Tiger',
    scientificName: 'Panthera tigris tigris',
    category: 'Mammal',
    rarity: 'Legendary',
    iucnStatus: 'Endangered',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Tiger_in_Ranthambhore.jpg/330px-Tiger_in_Ranthambhore.jpg',
    timestamp: new Date(Date.now() - 3600000 * 12).toISOString(),
    location: {
      lat: 37.3820,
      lng: -122.0650,
      placeName: 'Ranthambore Tiger Reserve Zone',
      habitat: 'Forest'
    },
    confidenceScore: 97,
    needsVerification: false,
    isEducationalMode: false,
    isVerifiedByParent: true,
    isPubliclyRecognized: true,
    notes: 'Legendary sighting! Spotted taking a cool dip in a jungle lake stream.',
    funFacts: [
      'Every tiger has a unique stripe pattern like a fingerprint!',
      'Bengal tigers love water and are extraordinary swimmers.',
      'A tiger\'s roar can be heard up to 2 miles away.'
    ],
    conservationTip: 'Support tiger reserves and community eco-patrols in forest corridors.',
    ecoPointsEarned: 200
  }
];

const AniDexContext = createContext<AniDexContextType | undefined>(undefined);

export const AniDexProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('explore_map');
  const [userRole, setUserRole] = useState<UserRole>('child');
  const [isCameraOpen, setIsCameraOpen] = useState<boolean>(false);
  const [selectedSpecies, setSelectedSpecies] = useState<SpeciesInfo | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(soundEffects.getMutedState());
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Persistent State
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('anidex_profile');
    return saved ? JSON.parse(saved) : INITIAL_PROFILE;
  });

  const [observations, setObservations] = useState<Observation[]>(() => {
    const saved = localStorage.getItem('anidex_observations');
    return saved ? JSON.parse(saved) : INITIAL_OBSERVATIONS;
  });

  const [missions, setMissions] = useState<Mission[]>(() => {
    const saved = localStorage.getItem('anidex_missions');
    return saved ? JSON.parse(saved) : INITIAL_MISSIONS;
  });

  const [badges, setBadges] = useState<Badge[]>(() => {
    const saved = localStorage.getItem('anidex_badges');
    return saved ? JSON.parse(saved) : INITIAL_BADGES;
  });

  const [treeCertificates, setTreeCertificates] = useState<TreeCertificate[]>(() => {
    const saved = localStorage.getItem('anidex_trees');
    return saved ? JSON.parse(saved) : INITIAL_TREE_CERTIFICATES;
  });

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('anidex_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('anidex_observations', JSON.stringify(observations));
  }, [observations]);

  useEffect(() => {
    localStorage.setItem('anidex_missions', JSON.stringify(missions));
  }, [missions]);

  useEffect(() => {
    localStorage.setItem('anidex_badges', JSON.stringify(badges));
  }, [badges]);

  useEffect(() => {
    localStorage.setItem('anidex_trees', JSON.stringify(treeCertificates));
  }, [treeCertificates]);

  const toggleMute = () => {
    const muted = soundEffects.toggleMute();
    setIsMuted(muted);
  };

  // Add new observation
  const addObservation = (obs: Omit<Observation, 'id' | 'timestamp'>): Observation => {
    const newObs: Observation = {
      ...obs,
      id: `obs-${Date.now()}`,
      timestamp: new Date().toISOString()
    };

    setObservations(prev => [newObs, ...prev]);

    // Update profile XP & EcoPoints & Diversity Score
    setUserProfile(prev => {
      const newTotalObs = prev.totalObservations + 1;
      const allSpecies = new Set([...observations.map(o => o.scientificName), newObs.scientificName]);
      const allHabitats = new Set([...observations.map(o => o.location.habitat), newObs.location.habitat]);
      const allCategories = new Set([...observations.map(o => o.category), newObs.category]);
      
      // Exploration Diversity Score formula: (unique species * 15) + (unique habitats * 25) + (unique categories * 30)
      const newDiversity = (allSpecies.size * 15) + (allHabitats.size * 25) + (allCategories.size * 30);
      
      const addedXp = obs.isEducationalMode ? 30 : obs.ecoPointsEarned * 2;
      let newXp = prev.currentXp + addedXp;
      let newLevel = prev.level;
      let nextXp = prev.nextLevelXp;

      if (newXp >= nextXp) {
        newLevel += 1;
        newXp -= nextXp;
        nextXp = Math.floor(nextXp * 1.3);
        soundEffects.playDiscoveryChime();
      }

      return {
        ...prev,
        level: newLevel,
        currentXp: newXp,
        nextLevelXp: nextXp,
        ecoPoints: prev.ecoPoints + obs.ecoPointsEarned,
        totalObservations: newTotalObs,
        uniqueSpeciesCount: allSpecies.size,
        diversityScore: newDiversity
      };
    });

    // Check Missions progress
    setMissions(prev => prev.map(m => {
      if (!m.isCompleted && (m.targetCategory === newObs.category || !m.targetCategory)) {
        const nextProg = m.progress + 1;
        if (nextProg >= m.maxProgress) {
          soundEffects.playCoinSound();
          // Award mission reward
          setUserProfile(up => ({
            ...up,
            ecoPoints: up.ecoPoints + m.ecoPointsReward,
            currentXp: up.currentXp + m.xpReward
          }));
          return { ...m, progress: nextProg, isCompleted: true };
        }
        return { ...m, progress: nextProg };
      }
      return m;
    }));

    return newObs;
  };

  const verifyObservationByParent = (id: string) => {
    setObservations(prev => prev.map(o => o.id === id ? { ...o, isVerifiedByParent: true, needsVerification: false } : o));
    soundEffects.playCoinSound();
  };

  const approvePublicRecognition = (id: string) => {
    setObservations(prev => prev.map(o => o.id === id ? { ...o, isPubliclyRecognized: true } : o));
    soundEffects.playBadgeFanfare();
  };

  const completeMission = (id: string) => {
    setMissions(prev => prev.map(m => {
      if (m.id === id && !m.isCompleted) {
        soundEffects.playCoinSound();
        setUserProfile(up => ({
          ...up,
          ecoPoints: up.ecoPoints + m.ecoPointsReward,
          currentXp: up.currentXp + m.xpReward
        }));
        return { ...m, isCompleted: true, progress: m.maxProgress };
      }
      return m;
    }));
  };

  const sponsorTree = (treeSpeciesName: string, partnerNgo: string, dedicationMessage: string): boolean => {
    const TREE_COST = 500;
    if (userProfile.ecoPoints < TREE_COST) {
      return false;
    }

    const newCert: TreeCertificate = {
      id: `cert-${Date.now()}`,
      serialNumber: `ADX-TREE-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      treeSpeciesName,
      partnerNgo,
      locationCountry: 'California, USA (Global Reforestation Project)',
      sponsoredDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      ecoPointsSpent: TREE_COST,
      childName: userProfile.name,
      parentApproved: false, // Requires parent approval!
      dedicationMessage: dedicationMessage || 'Planted for future generations and wild habitat restoration!',
      treeCoordinates: { lat: 37.7749 + (Math.random() - 0.5) * 0.5, lng: -122.4194 + (Math.random() - 0.5) * 0.5 }
    };

    setTreeCertificates(prev => [newCert, ...prev]);
    setUserProfile(prev => ({
      ...prev,
      ecoPoints: prev.ecoPoints - TREE_COST
    }));
    soundEffects.playBadgeFanfare();
    return true;
  };

  const approveTreeCertificate = (id: string) => {
    setTreeCertificates(prev => prev.map(t => t.id === id ? { ...t, parentApproved: true } : t));
    soundEffects.playBadgeFanfare();
  };

  const unlockAllSpecies = () => {
    setObservations(prev => {
      const existingMap = new Set(prev.map(o => o.scientificName));
      const newObs: Observation[] = [...prev];

      STARTER_SPECIES.forEach((sp, idx) => {
        if (!existingMap.has(sp.scientificName)) {
          newObs.push({
            id: `obs-unlock-${sp.id}-${Date.now()}-${idx}`,
            speciesId: sp.id,
            commonName: sp.commonName,
            scientificName: sp.scientificName,
            category: sp.category,
            rarity: sp.rarity,
            iucnStatus: sp.iucnStatus,
            imageUrl: sp.defaultImageUrl,
            timestamp: new Date().toISOString(),
            location: {
              lat: 37.3861 + (idx * 0.002),
              lng: -122.0839 + (idx * 0.002),
              placeName: `${sp.habitat} Wildlife Reserve`,
              habitat: sp.habitat
            },
            confidenceScore: 98,
            needsVerification: false,
            isEducationalMode: false,
            isVerifiedByParent: true,
            isPubliclyRecognized: true,
            notes: `Unlocked all silhouettes: ${sp.commonName} added to AniDEX encyclopedia!`,
            funFacts: sp.funFacts,
            conservationTip: sp.conservationTip,
            ecoPointsEarned: sp.ecoPointsReward
          });
        }
      });

      return newObs;
    });

    setUserProfile(prev => {
      const allSpecies = new Set(STARTER_SPECIES.map(s => s.scientificName));
      const allHabitats = new Set(STARTER_SPECIES.map(s => s.habitat));
      const allCategories = new Set(STARTER_SPECIES.map(s => s.category));
      const newDiversity = (allSpecies.size * 15) + (allHabitats.size * 25) + (allCategories.size * 30);

      return {
        ...prev,
        totalObservations: Math.max(prev.totalObservations, STARTER_SPECIES.length),
        uniqueSpeciesCount: STARTER_SPECIES.length,
        diversityScore: newDiversity,
        ecoPoints: prev.ecoPoints + 2000
      };
    });

    soundEffects.playBadgeFanfare();
  };

  return (
    <AniDexContext.Provider
      value={{
        activeTab,
        setActiveTab,
        userRole,
        setUserRole,
        userProfile,
        updateUserProfile: setUserProfile,
        observations,
        addObservation,
        verifyObservationByParent,
        approvePublicRecognition,
        missions,
        completeMission,
        badges,
        treeCertificates,
        sponsorTree,
        approveTreeCertificate,
        starterSpecies: STARTER_SPECIES,
        selectedSpecies,
        setSelectedSpecies,
        isCameraOpen,
        setIsCameraOpen,
        isMuted,
        toggleMute,
        leaderboards: MOCK_LEADERBOARDS,
        searchQuery,
        setSearchQuery,
        unlockAllSpecies
      }}
    >
      {children}
    </AniDexContext.Provider>
  );
};

export const useAniDex = () => {
  const context = useContext(AniDexContext);
  if (!context) {
    throw new Error('useAniDex must be used within an AniDexProvider');
  }
  return context;
};

// Verified species image dictionary mapping scientific names and common names to direct photorealistic Unsplash images
const VERIFIED_SPECIES_IMAGES: Record<string, string> = {
  // Insects
  'danaus plexippus': 'https://share.google/jWBrDEwtDB0oPbowr', // Monarch Butterfly
  'monarch butterfly': 'https://share.google/jWBrDEwtDB0oPbowr',
  'apis mellifera': 'https://images.unsplash.com/photo-1568526381923-caf3fd520382?auto=format&fit=crop&w=800&q=80', // Honeybee
  'honeybee': 'https://images.unsplash.com/photo-1568526381923-caf3fd520382?auto=format&fit=crop&w=800&q=80',
  'western honey bee': 'https://images.unsplash.com/photo-1568526381923-caf3fd520382?auto=format&fit=crop&w=800&q=80',
  'coccinella septempunctata': 'https://images.unsplash.com/photo-1533450718592-29d45635f0a9?auto=format&fit=crop&w=800&q=80', // Ladybug
  'seven-spotted ladybug': 'https://images.unsplash.com/photo-1533450718592-29d45635f0a9?auto=format&fit=crop&w=800&q=80',
  'ladybug': 'https://images.unsplash.com/photo-1533450718592-29d45635f0a9?auto=format&fit=crop&w=800&q=80',

  // Mammals
  'vulpes vulpes': 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=800&q=80', // Red Fox
  'red fox': 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=800&q=80',
  'axis axis': 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=800&q=80', // Spotted Deer / Chital
  'chital (spotted deer)': 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=800&q=80',
  'chital': 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=800&q=80',
  'spotted deer': 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=800&q=80',
  'pteropus medius': 'https://images.unsplash.com/photo-1540573133985-778988177a31?auto=format&fit=crop&w=800&q=80', // Fruit Bat
  'indian flying fox': 'https://images.unsplash.com/photo-1540573133985-778988177a31?auto=format&fit=crop&w=800&q=80',
  'panthera pardus fusca': 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=800&q=80', // Leopard
  'indian leopard': 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=800&q=80',
  'leopard': 'https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=800&q=80',
  'elephas maximus': 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=800&q=80', // Elephant
  'asian elephant': 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=800&q=80',
  'panthera tigris tigris': 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=800&q=80', // Tiger
  'royal bengal tiger': 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=800&q=80',
  'bengal tiger': 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=800&q=80',
  'tiger': 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=800&q=80',
  'panthera uncia': 'https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?auto=format&fit=crop&w=800&q=80', // Snow Leopard
  'snow leopard': 'https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?auto=format&fit=crop&w=800&q=80',
  'ailuropoda melanoleuca': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef9?auto=format&fit=crop&w=800&q=80', // Giant Panda
  'giant panda': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef9?auto=format&fit=crop&w=800&q=80',
  'panda': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef9?auto=format&fit=crop&w=800&q=80',
  'gorilla gorilla': '/src/assets/images/gorilla_register_1785993768782.jpg', // Western Lowland Gorilla
  'gorilla gorilla gorilla': '/src/assets/images/gorilla_register_1785993768782.jpg',
  'western lowland gorilla': '/src/assets/images/gorilla_register_1785993768782.jpg',
  'gorilla': '/src/assets/images/gorilla_register_1785993768782.jpg',

  // Birds
  'cyanocitta cristata': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Blue_jay_in_PP_%28cropped%29.jpg/800px-Blue_jay_in_PP_%28cropped%29.jpg', // Blue Jay
  'blue jay': 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Blue_jay_in_PP_%28cropped%29.jpg/800px-Blue_jay_in_PP_%28cropped%29.jpg',
  'pavo cristatus': 'https://images.unsplash.com/photo-1536514072410-5019a3c69182?auto=format&fit=crop&w=800&q=80', // Indian Peafowl / Peacock
  'indian peafowl (peacock)': 'https://images.unsplash.com/photo-1536514072410-5019a3c69182?auto=format&fit=crop&w=800&q=80',
  'indian peafowl': 'https://images.unsplash.com/photo-1536514072410-5019a3c69182?auto=format&fit=crop&w=800&q=80',
  'peacock': 'https://images.unsplash.com/photo-1536514072410-5019a3c69182?auto=format&fit=crop&w=800&q=80',
  'passer domesticus': 'https://images.unsplash.com/photo-1555169062-013468b47731?auto=format&fit=crop&w=800&q=80', // House Sparrow
  'house sparrow': 'https://images.unsplash.com/photo-1555169062-013468b47731?auto=format&fit=crop&w=800&q=80',
  'sparrow': 'https://images.unsplash.com/photo-1555169062-013468b47731?auto=format&fit=crop&w=800&q=80',
  'buceros bicornis': 'https://images.unsplash.com/photo-1606567595334-d39972c85dbe?auto=format&fit=crop&w=800&q=80', // Great Hornbill
  'great hornbill': 'https://images.unsplash.com/photo-1606567595334-d39972c85dbe?auto=format&fit=crop&w=800&q=80',
  'hornbill': 'https://images.unsplash.com/photo-1606567595334-d39972c85dbe?auto=format&fit=crop&w=800&q=80',

  // Amphibians
  'plethodon cinereus': 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80', // Salamander
  'eastern red-backed salamander': 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80',
  'red-backed salamander': 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80',
  'salamander': 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80',

  // Reptiles & Marine
  'ophiophagus hannah': 'https://images.unsplash.com/photo-1531386151447-fd76ad50012f?auto=format&fit=crop&w=800&q=80', // King Cobra
  'king cobra': 'https://images.unsplash.com/photo-1531386151447-fd76ad50012f?auto=format&fit=crop&w=800&q=80',
  'cobra': 'https://images.unsplash.com/photo-1531386151447-fd76ad50012f?auto=format&fit=crop&w=800&q=80',
  'chelonia mydas': 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80', // Green Sea Turtle
  'green sea turtle': 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
  'sea turtle': 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
  'betta splendens': 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=800&q=80', // Betta Fish
  'siamese fighting fish (blue halfmoon betta)': 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=800&q=80',
  'siamese fighting fish': 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=800&q=80',
  'betta fish': 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=800&q=80',

  // Fungi & Plants
  'amanita muscaria': 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=80', // Fly Agaric Mushroom
  'fly agaric mushroom': 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=80',
  'mushroom': 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=80',
  'sequoia sempervirens': 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80', // Coast Redwood
  'coast redwood': 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
  'redwood': 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80'
};

export const getCategoryFallbackImage = (category?: string): string => {
  switch (category) {
    case 'Insect':
      return 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=800&q=80';
    case 'Mammal':
      return 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=800&q=80';
    case 'Bird':
      return 'https://images.unsplash.com/photo-1606567595334-d39972c85dbe?auto=format&fit=crop&w=800&q=80';
    case 'Reptile':
      return 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80';
    case 'Amphibian':
      return 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=800&q=80';
    case 'Fungus':
      return 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=80';
    case 'Marine':
      return 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=800&q=80';
    case 'Plant':
      return 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80';
    default:
      return 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=800&q=80';
  }
};

/**
 * Ensures that any species card displays a verified, accurate photo of the exact organism.
 * Prioritizes scientific name match, then common name match, then provided imageUrl if valid, then category fallback.
 */
export const getVerifiedSpeciesImage = (speciesInfo: {
  scientificName?: string;
  commonName?: string;
  category?: string;
  imageUrl?: string;
  defaultImageUrl?: string;
}): string => {
  const scName = (speciesInfo.scientificName || '').trim().toLowerCase();
  const cmName = (speciesInfo.commonName || '').trim().toLowerCase();

  // 1. Primary check by Scientific Name
  if (scName && VERIFIED_SPECIES_IMAGES[scName]) {
    return VERIFIED_SPECIES_IMAGES[scName];
  }

  // 2. Secondary check by Common Name
  if (cmName && VERIFIED_SPECIES_IMAGES[cmName]) {
    return VERIFIED_SPECIES_IMAGES[cmName];
  }

  // Partial matches for common terms
  for (const [key, url] of Object.entries(VERIFIED_SPECIES_IMAGES)) {
    if ((cmName && cmName.includes(key)) || (scName && scName.includes(key))) {
      return url;
    }
  }

  // 3. Fallback to provided image URL if available and valid
  const providedUrl = speciesInfo.imageUrl || speciesInfo.defaultImageUrl;
  if (providedUrl && providedUrl.startsWith('http') && !providedUrl.includes('photo-1587300003388')) {
    return providedUrl;
  }

  // 4. Category-based fallback
  return getCategoryFallbackImage(speciesInfo.category);
};


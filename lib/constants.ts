export const BRANDS = [
  'Audi',
  'BMW',
  'Mercedes-Benz',
  'Porsche',
  'Volkswagen',
  'Peugeot',
  'Renault',
  'Citroën',
  'Tesla',
  'Lexus',
  'Jaguar',
  'Land Rover',
  'Volvo',
  'Alfa Romeo',
  'Maserati',
  'Ferrari',
  'Lamborghini',
  'Bentley',
  'Rolls-Royce',
  'Aston Martin',
];

export const FUEL_TYPES = [
  { value: 'essence', label: 'Essence' },
  { value: 'diesel', label: 'Diesel' },
  { value: 'hybride', label: 'Hybride' },
  { value: 'electrique', label: 'Électrique' },
  { value: 'gpl', label: 'GPL' },
];

export const TRANSMISSIONS = [
  { value: 'manuelle', label: 'Manuelle' },
  { value: 'automatique', label: 'Automatique' },
];

export const CATEGORIES = [
  { value: 'berline', label: 'Berline' },
  { value: 'suv', label: 'SUV' },
  { value: 'sportive', label: 'Sportive' },
  { value: 'utilitaire', label: 'Utilitaire' },
  { value: 'cabriolet', label: 'Cabriolet' },
  { value: 'coupe', label: 'Coupé' },
];

export const COLORS = [
  { value: 'noir', label: 'Noir' },
  { value: 'blanc', label: 'Blanc' },
  { value: 'gris', label: 'Gris' },
  { value: 'argent', label: 'Argent' },
  { value: 'bleu', label: 'Bleu' },
  { value: 'rouge', label: 'Rouge' },
  { value: 'vert', label: 'Vert' },
  { value: 'jaune', label: 'Jaune' },
  { value: 'orange', label: 'Orange' },
  { value: 'marron', label: 'Marron' },
];

export const EQUIPMENT_OPTIONS = {
  exterior: [
    'Jantes alliage',
    'Peinture métallisée',
    'Toit panoramique',
    'Barres de toit',
    'Feux LED',
    'Phares adaptatifs',
    'Rétroviseurs électriques',
    'Capteurs de stationnement avant',
    'Capteurs de stationnement arrière',
    'Caméra de recul',
    'Hayon électrique',
  ],
  interior: [
    'Sellerie cuir',
    'Sièges chauffants',
    'Sièges ventilés',
    'Sièges électriques',
    'Volant multifonction',
    'Volant chauffant',
    'Climatisation automatique bi-zone',
    'Climatisation automatique tri-zone',
    'Système audio premium',
    'Toit ouvrant',
    'Éclairage d\'ambiance',
  ],
  safety: [
    'ABS',
    'ESP',
    'Airbags frontaux',
    'Airbags latéraux',
    'Airbags rideaux',
    'Régulateur de vitesse adaptatif',
    'Aide au maintien de voie',
    'Détection angle mort',
    'Freinage d\'urgence automatique',
    'Reconnaissance des panneaux',
    'Alerte de franchissement de ligne',
    'Système de vision nocturne',
  ],
  technology: [
    'Écran tactile',
    'Navigation GPS',
    'Apple CarPlay',
    'Android Auto',
    'Bluetooth',
    'Système audio Bluetooth',
    'Chargeur sans fil',
    'Port USB',
    'Affichage tête haute',
    'Tableau de bord numérique',
    'Commande vocale',
    'Clé mains libres',
  ],
  comfort: [
    'Régulateur de vitesse',
    'Limiteur de vitesse',
    'Start & Stop',
    'Aide au stationnement',
    'Park Assist',
    'Détecteur de pluie',
    'Détecteur de luminosité',
    'Rétroviseur intérieur anti-éblouissement',
    'Accoudoir central avant',
    'Accoudoir central arrière',
    'Vide-poches',
  ],
};

export const APPOINTMENT_TYPES = [
  { value: 'test_drive', label: 'Essai routier' },
  { value: 'consultation', label: 'Consultation' },
];

export const STATUS_COLORS = {
  pending: 'warning',
  in_progress: 'info',
  completed: 'success',
  cancelled: 'error',
};

export const PRICE_RANGES = [
  { min: 0, max: 20000, label: 'Moins de 20 000€' },
  { min: 20000, max: 40000, label: '20 000€ - 40 000€' },
  { min: 40000, max: 60000, label: '40 000€ - 60 000€' },
  { min: 60000, max: 80000, label: '60 000€ - 80 000€' },
  { min: 80000, max: 100000, label: '80 000€ - 100 000€' },
  { min: 100000, max: Infinity, label: 'Plus de 100 000€' },
];

export const YEAR_RANGES = [
  { min: new Date().getFullYear(), max: new Date().getFullYear(), label: 'Année en cours' },
  { min: new Date().getFullYear() - 1, max: new Date().getFullYear() - 1, label: 'Année dernière' },
  { min: new Date().getFullYear() - 3, max: new Date().getFullYear() - 1, label: '1-3 ans' },
  { min: new Date().getFullYear() - 5, max: new Date().getFullYear() - 3, label: '3-5 ans' },
  { min: new Date().getFullYear() - 10, max: new Date().getFullYear() - 5, label: '5-10 ans' },
  { min: 1900, max: new Date().getFullYear() - 10, label: 'Plus de 10 ans' },
];

export const MILEAGE_RANGES = [
  { min: 0, max: 10000, label: 'Moins de 10 000 km' },
  { min: 10000, max: 50000, label: '10 000 - 50 000 km' },
  { min: 50000, max: 100000, label: '50 000 - 100 000 km' },
  { min: 100000, max: 150000, label: '100 000 - 150 000 km' },
  { min: 150000, max: Infinity, label: 'Plus de 150 000 km' },
];

export const CONTACT_INFO = {
  address: '123 Avenue des Champs-Élysées, 75008 Paris, France',
  phone: '+33 1 23 45 67 89',
  email: 'contact@autoprestige.fr',
  hours: {
    weekday: '9h00 - 19h00',
    saturday: '9h00 - 18h00',
    sunday: 'Fermé',
  },
};

export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/autoprestige',
  instagram: 'https://instagram.com/autoprestige',
  twitter: 'https://twitter.com/autoprestige',
  linkedin: 'https://linkedin.com/company/autoprestige',
};
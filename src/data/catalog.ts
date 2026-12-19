import type { ArtStyle, Category, Material, Rarity } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: 'epées',
    label: 'Épées',
    icon: '🗡️',
    archetypes: [
      { id: 'sword-long', label: 'Longue' },
      { id: 'sword-short', label: 'Courte' },
      { id: 'sword-double', label: 'Double' },
      { id: 'sword-curved', label: 'Courbe' },
      { id: 'sword-legendary', label: 'Légendaire' },
    ],
  },
  {
    id: 'haches',
    label: 'Haches',
    icon: '🪓',
    archetypes: [
      { id: 'axe-war', label: 'De guerre' },
      { id: 'axe-double', label: 'Double' },
      { id: 'axe-massive', label: 'Massive' },
      { id: 'axe-nordic', label: 'Nordique' },
    ],
  },
  {
    id: 'armes-d-hast',
    label: "Armes d'hast",
    icon: '🔱',
    archetypes: [
      { id: 'lance', label: 'Lance' },
      { id: 'hallebarde', label: 'Hallebarde' },
      { id: 'pique', label: 'Pique' },
      { id: 'trident', label: 'Trident' },
    ],
  },
  {
    id: 'armes-contondantes',
    label: 'Armes contondantes',
    icon: '🔨',
    archetypes: [
      { id: 'marteau', label: 'Marteau' },
      { id: 'masse', label: 'Massue' },
      { id: 'gourdin', label: 'Gourdin' },
    ],
  },
  {
    id: 'armes-de-tir',
    label: 'Armes de tir fictives',
    icon: '🏹',
    archetypes: [
      { id: 'arc', label: 'Arc' },
      { id: 'arbalète', label: 'Arbalète' },
      { id: 'lanceur', label: 'Lanceur futuriste' },
    ],
  },
  {
    id: 'armes-a-feu',
    label: 'Armes à feu fictives',
    icon: '🔫',
    archetypes: [
      { id: 'pistolet', label: 'Pistolet' },
      { id: 'fusil', label: 'Fusil' },
      { id: 'mitrailleuse', label: 'Mitrailleuse' },
      { id: 'experimental', label: 'Arme expérimentale' },
    ],
  },
  {
    id: 'armes-energetiques',
    label: 'Armes énergétiques',
    icon: '⚡',
    archetypes: [
      { id: 'laser', label: 'Laser' },
      { id: 'plasma', label: 'Plasma' },
      { id: 'electromagnetique', label: 'Électromagnétique' },
    ],
  },
  {
    id: 'armes-extraterrestres',
    label: 'Armes extraterrestres',
    icon: '👽',
    archetypes: [
      { id: 'alien-organique', label: 'Organique' },
      { id: 'alien-biomecanique', label: 'Biomécanique' },
      { id: 'alien-technologique', label: 'Technologique' },
    ],
  },
  {
    id: 'armes-cyberpunk',
    label: 'Armes cyberpunk',
    icon: '🤖',
    archetypes: [
      { id: 'cyber-lame', label: 'Lame augmentée' },
      { id: 'cyber-pistolet', label: 'Pistolet modulaire' },
      { id: 'cyber-fusil', label: 'Fusil électrique' },
    ],
  },
  {
    id: 'armes-fantastiques',
    label: 'Armes fantastiques',
    icon: '🔮',
    archetypes: [
      { id: 'baton-magique', label: 'Bâton magique' },
      { id: 'baguette', label: 'Baguette enchantée' },
      { id: 'lame-demoniaque', label: 'Lame démoniaque' },
    ],
  },
  {
    id: 'armes-antiques',
    label: 'Armes antiques',
    icon: '🏛️',
    archetypes: [
      { id: 'gladius', label: 'Gladius romain' },
      { id: 'xiphos', label: 'Xiphos grec' },
      { id: 'khopesh', label: 'Khopesh égyptien' },
      { id: 'katana', label: 'Katana japonais' },
      { id: 'marteau-antique', label: 'Marteau cérémoniel' },
    ],
  },
  {
    id: 'armes-futuristes',
    label: 'Armes futuristes',
    icon: '🚀',
    archetypes: [
      { id: 'future-militaire', label: 'Militaire' },
      { id: 'future-spatiale', label: 'Spatiale' },
      { id: 'future-robotique', label: 'Robotique' },
    ],
  },
];

export const RARITIES: Rarity[] = [
  { id: 'common', label: 'Commune', color: '#9ca3af', glow: '#6b7280', weight: 30, description: 'Courante, forgée en série.' },
  { id: 'uncommon', label: 'Peu commune', color: '#4ade80', glow: '#22c55e', weight: 25, description: 'Qualité supérieure, usage courant.' },
  { id: 'rare', label: 'Rare', color: '#60a5fa', glow: '#3b82f6', weight: 18, description: 'Rare, recherché par les collectionneurs.' },
  { id: 'epic', label: 'Épique', color: '#c084fc', glow: '#a855f7', weight: 12, description: 'Puissante, aux origines mystérieuses.' },
  { id: 'legendary', label: 'Légendaire', color: '#fbbf24', glow: '#f59e0b', weight: 7, description: 'Légendaire, liée à un exploit célèbre.' },
  { id: 'mythic', label: 'Mythique', color: '#fb7185', glow: '#f43f5e', weight: 2, description: 'Mythique, unique dans l\'univers.' },
];

export const ART_STYLES: ArtStyle[] = [
  { id: 'photoréalisme', label: 'Photoréalisme', description: 'Rendu ultra-réaliste, matières fidèlement détaillées.' },
  { id: 'dark-fantasy', label: 'Dark Fantasy', description: 'Ambiance sombre, forgée dans la souffrance.' },
  { id: 'science-fiction', label: 'Science-fiction', description: 'Design épuré, technologies plausibles.' },
  { id: 'cyberpunk', label: 'Cyberpunk', description: 'Néons, circuits apparents, attitude de rue.' },
  { id: 'steampunk', label: 'Steampunk', description: 'Laiton, engrenages, vapeur et rouages.' },
  { id: 'post-apocalyptique', description: 'Fer rouillé, récupération, survie.', label: 'Post-apocalyptique' },
  { id: 'medieval-historique', label: 'Médiéval historique', description: 'Fidélité aux forgeurs du Moyen-Âge.' },
  { id: 'japon-féodal', label: 'Japon féodal', description: 'Estampes, lames de clan, spiritualité.' },
  { id: 'univers-extraterrestre', label: 'Univers extraterrestre', description: 'Xénobiologie et technologies inconnues.' },
  { id: 'biomécanique', label: 'Biomécanique', description: 'Chair et machine fusionnées.' },
  { id: 'militaire-futuriste', label: 'Militaire futuriste', description: 'Doctrine de combat orbital.' },
  { id: 'art-conceptuel-aaa', label: 'Art conceptuel AAA', description: 'Qualité de production de grand jeu.' },
];

export const UNIVERSES: string[] = [
  'Terres d\'Azorath',
  'Royaumes de Veyr',
  'Nécropole d\'Ombrelune',
  'Cités de Néova',
  'Frontières de Kalt',
  'Empire de Soryn',
  'Marées de Thalassa',
  'Colonie Orbital Kepler-9',
  'Secteur Zéro-G',
  'Ruches de Xil',
  'Domaine de Mourne',
  'Cités-Étages de Neu-Room',
  'Déserts de Sahkra',
  'Archipel de Baïa',
  'Royaumes de l\'Aube Éternelle',
  'Zone Frontalière Theta',
];

export const MATERIALS: Material[] = [
  { id: 'acier', label: 'Acier forge', color: '#cbd5e1', categories: 'all' },
  { id: 'acier-damas', label: 'Acier de Damas', color: '#94a3b8', categories: 'all' },
  { id: 'acier-inox', label: 'Acier inoxydable', color: '#e2e8f0', categories: 'all' },
  { id: 'fer-noir', label: 'Fer noir', color: '#57534e', categories: 'all' },
  { id: 'bronze', label: 'Bronze antique', color: '#cd7f32', categories: ['armes-antiques', 'armes-contondantes', 'armes-d-hast'] },
  { id: 'or', label: 'Or massif', color: '#fbbf24', categories: 'all' },
  { id: 'argent', label: 'Argent pur', color: '#e5e7eb', categories: 'all' },
  { id: 'titane', label: 'Titane', color: '#a8a29e', categories: ['armes-futuristes', 'armes-a-feu', 'armes-energetiques', 'armes-extraterrestres'] },
  { id: 'tungstene', label: 'Carbure de tungstène', color: '#78716c', categories: ['armes-a-feu', 'armes-futuristes', 'haches'] },
  { id: 'obsidienne', label: 'Obsidienne', color: '#1c1917', categories: 'all' },
  { id: 'cristal-ether', label: 'Cristal d\'éther', color: '#67e8f9', categories: ['armes-energetiques', 'armes-fantastiques', 'armes-extraterrestres'] },
  { id: 'plasma-confine', label: 'Plasma confiné', color: '#c084fc', categories: ['armes-energetiques', 'armes-extraterrestres'] },
  { id: 'bois-noyer', label: 'Bois de noyer', color: '#78350f', categories: ['armes-de-tir', 'armes-contondantes', 'armes-d-hast'] },
  { id: 'bois-ebène', label: 'Bois d\'ébène', color: '#292524', categories: 'all' },
  { id: 'corne', label: 'Corne durcie', color: '#d6c9a8', categories: ['armes-antiques', 'armes-fantastiques', 'haches'] },
  { id: 'os-fossile', label: 'Os fossilisé', color: '#e7e5e4', categories: ['armes-extraterrestres', 'armes-fantastiques', 'armes-antiques'] },
  { id: 'chitine', label: 'Chitine xénonienne', color: '#65a30d', categories: ['armes-extraterrestres'] },
  { id: 'neurofiber', label: 'Neurofibre', color: '#f472b6', categories: ['armes-cyberpunk', 'armes-extraterrestres'] },
  { id: 'laiton', label: 'Laiton vieilli', color: '#b45309', categories: ['armes-contondantes', 'armes-a-feu', 'armes-antiques'] },
  { id: 'cuivre-rouille', label: 'Cuivre rouillé', color: '#9a3412', categories: ['armes-contondantes', 'armes-d-hast'] },
  { id: 'saphir', label: 'Saphir brut', color: '#3b82f6', categories: 'all' },
  { id: 'rubis', label: 'Rubis brut', color: '#ef4444', categories: 'all' },
  { id: 'eclat-stellaire', label: 'Éclat stellaire', color: '#fef08a', categories: ['armes-energetiques', 'armes-fantastiques', 'armes-extraterrestres'] },
  { id: 'graphene', label: 'Graphène gains', color: '#374151', categories: ['armes-cyberpunk', 'armes-futuristes'] },
  { id: 'bois-composite', label: 'Bois composite', color: '#a16207', categories: ['armes-de-tir'] },
];

export function getCategory(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function getRarity(id: string): Rarity {
  return RARITIES.find((r) => r.id === id) ?? RARITIES[0];
}

export function getStyle(id: string): ArtStyle | undefined {
  return ART_STYLES.find((s) => s.id === id);
}

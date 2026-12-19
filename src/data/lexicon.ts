export const NAME_HEADS: Record<string, string[]> = {
  'epées': ['Lame', 'Tranchant', 'Fendoir', 'Coupe-Ame', 'Fille-du-Vent', 'Tranche-Nuit'],
  'haches': ['Hache', 'Tailleur', 'Fendeuse', 'Mangeuse', 'Cureuse'],
  "armes-d-hast": ['Lance', 'Pointe', 'Javelot', 'Perce-Néant', 'Harpon'],
  'armes-contondantes': ['Masse', 'Marteau', 'Gourdin', 'Broyeur', 'Massacreur'],
  'armes-de-tir': ['Arc', 'Arbalète', 'Lanceur', 'Trait', 'Volée'],
  'armes-a-feu': ['Pistolet', 'Fusil', 'Canon', 'Mitraille', 'Décharge'],
  'armes-energetiques': ['Rayon', 'Émitteur', 'Foudre', 'Plasma', 'Arc-Électrique'],
  'armes-extraterrestres': ['Xéno-Lame', 'Organe', 'Specimen', 'Xénotome', 'Essaim'],
  'armes-cyberpunk': ['Circuit', 'Volta', 'Neon', 'Octet', 'Surcharge'],
  'armes-fantastiques': ['Bâton', 'Sortilège', 'Grimoire-Vif', 'Enchantement', 'Parchemin-Vif'],
  'armes-antiques': ['Gladius', 'Xiphos', 'Khopesh', 'Lame-Cérémonielle', 'Sceptre'],
  'armes-futuristes': ['Prototype', 'Spectre', 'Vecteur', 'Nova', 'Ondine'],
};

export const NAME_TAILS: string[] = [
  "d'Azorath", 'de Veyr', 'de Nyx', 'des Abysses', 'de Soryn', 'de Thalassa',
  'de Kepler-9', 'de Xil', 'de Mourne', 'de Neu-Room', 'de Sahkra', 'de Baïa',
  'de l\'Aube Éternelle', 'de Thêta', 'du Roy Sans Visage', 'de la Veille', 'du Vide',
  'd\'Ombrelune', 'de Kalt', 'de Néova', 'sans Nom', 'du Dernier Souffle',
];

export const EPITHETS: string[] = [
  'du Destin', 'de la Dernière Aube', 'qui Fend le Néant', 'de la Septième Lune',
  'du Serment Brisé', 'qui Chante dans l\'Acier', 'de la Nuit Blanche',
  'du Roi Oublié', 'qui Muse la Tempête', 'de l\'Éternel Hiver',
];

export const ORNAMENTS: string[] = [
  'Runes anciennes', 'Motifs tribaux', 'Circuits gravés', 'Fleur de lys',
  'Têtes de dragon', 'Entrelacs celtiques', 'Hiéroglyphes', 'Motifs samouraï',
  'Crânes sculptés', 'Écailles d\'ange', 'Étoiles gravées', 'Serpents enroulés',
  'Couronnes de laurier', 'Glyphe xenonien', 'Frise géométrique', 'Larmes de cristal',
];

export const ORNAMENT_STYLES: Record<string, string[]> = {
  'Runes anciennes': ['dark-fantasy', 'medieval-historique', 'steampunk'],
  'Motifs tribaux': ['dark-fantasy', 'post-apocalyptique', 'cyberpunk'],
  'Circuits gravés': ['cyberpunk', 'science-fiction', 'militaire-futuriste', 'steampunk'],
  'Fleur de lys': ['medieval-historique', 'dark-fantasy'],
  'Têtes de dragon': ['dark-fantasy', 'medieval-historique'],
  'Entrelacs celtiques': ['medieval-historique', 'dark-fantasy'],
  'Hiéroglyphes': ['medieval-historique', 'post-apocalyptique', 'univers-extraterrestre'],
  'Motifs samouraï': ['japon-féodal'],
  'Crânes sculptés': ['dark-fantasy', 'post-apocalyptique', 'militaire-futuriste'],
  "Écailles d'ange": ['dark-fantasy', 'univers-extraterrestre', 'biomécanique'],
  'Étoiles gravées': ['science-fiction', 'photoréalisme', 'militaire-futuriste', 'cyberpunk'],
  'Serpents enroulés': ['dark-fantasy', 'biomécanique'],
  'Couronnes de laurier': ['medieval-historique', 'photoréalisme', 'steampunk'],
  'Glyphe xenonien': ['univers-extraterrestre', 'science-fiction', 'biomécanique'],
  'Frise géométrique': ['photoréalisme', 'medieval-historique', 'cyberpunk', 'steampunk', 'japon-féodal'],
  'Larmes de cristal': ['dark-fantasy', 'science-fiction', 'univers-extraterrestre', 'japon-féodal'],
};

export const ENGRAVING_STYLES: Record<string, string[]> = {
  runes: ['dark-fantasy', 'medieval-historique', 'steampunk'],
  tribal: ['dark-fantasy', 'post-apocalyptique', 'cyberpunk'],
  circuit: ['cyberpunk', 'science-fiction', 'militaire-futuriste', 'steampunk'],
  'héroglyphes': ['medieval-historique', 'univers-extraterrestre', 'post-apocalyptique'],
  'écailles': ['biomécanique', 'univers-extraterrestre', 'dark-fantasy'],
};

export const ENGRAVINGS: { id: string; label: string }[] = [
  { id: 'aucune', label: 'Aucune gravure' },
  { id: 'runes', label: 'Runes' },
  { id: 'tribal', label: 'Tribale' },
  { id: 'circuit', label: 'Circuits' },
  { id: 'héroglyphes', label: 'Hiéroglyphes' },
  { id: 'écailles', label: 'Écailles' },
];

export const TEXTURES: { id: string; label: string }[] = [
  { id: 'lisse', label: 'Lisse polie' },
  { id: 'brossé', label: 'Brossé' },
  { id: 'martelé', label: 'Martelé' },
  { id: 'carbone', label: 'Fiber carbone' },
  { id: 'organique', label: 'Organique' },
  { id: 'rouille', label: 'Rouillé' },
];

export const ACCESSORIES: string[] = [
  'Gemme sertie', 'Chaîne d\'âme', 'Plume de phoenix', 'Petite lanterne',
  'Anneau de pouvoir', 'Glands de cristal', 'Mâchoire de bête', 'Rubans ensorcelés',
];

export const SILHOUETTES: string[] = [
  'Élancée', 'Massive', 'Compacte', 'Allongée', 'Anguleuse', 'Organique', 'Modulaire',
];

export const SHAPES: Record<string, string[]> = {
  lame: ['Lame droite à double tranchant', 'Lame à un tranchant incurvée', 'Double lame symétrique', 'Lame large à pointe perforante'],
  hache: ['Tête en croissant', 'Double tête symétrique', 'Tête massive carrée', 'Tête nordique barbigée'],
  hast: ['Pointe effilée', 'Tête de hallebarde', 'Pointe à trois branches', 'Long fusil à pointe'],
  contondant: ['Tête cylindrique', 'Tête sphérique hérissée', 'Massue conique'],
  tir: ['Arc récourbé', 'Arbalète à culasse', 'Tube lanceur à bobines'],
  feu: ['Silhouette de poing', 'Carabine longue', 'Fût rotatif multiple', 'Corps expérimental asymétrique'],
  energie: ['Canon à anneaux lumineux', 'Orbe de plasma stabilisé', 'Rail électromagnétique'],
  alien: ['Lame chitineuse vivante', 'Corps biomorphique', 'Anneaux lévitants'],
  cyber: ['Lame segmentée luminescente', 'Carcasse modulaire', 'Fût à câbles apparents'],
  fantastique: ['Bâton à orbite cristalline', 'Baguette effilée', 'Lame aux dents de scie'],
  antique: ['Lame courte à garde standard', 'Lame courbe à un tranchant', 'Hache cérémonielle'],
  futuriste: ['Carcasse anguleuse stealth', 'Lance à propulsion', 'Bras robotisé armé'],
};

export const POWERS: string[] = [
  'Canalise l\'énergie stellaire',
  'Transperce les barrières dimensionnelles',
  'Glace l\'air dans un rayon de 3 mètres',
  'Brûle les créatures démoniaques',
  'Reforge lui-même après chaque combat',
  'Appelle la foudre à chaque critique',
  'Absorbe l\'âme des ennemis vaincus',
  'Devenir invisible à la pleine lune',
  'Propage une maladie de cristal',
  'Téléporte son porteur de 10 mètres',
  'Gèle le temps pendant 5 secondes',
  'Convertit les projectiles en poussière d\'étoiles',
  'Invoque une tempête locale',
  'Marque à jamais ses adversaires',
  'Double la force de son porteur la nuit',
  'Ouvre des brèches vers le vide',
  'Désintègre tout metal en une fraction de seconde',
  'Défie les lois de la gravité',
  'S\'enracine dans l\'ombre et frappe depuis celle-ci',
  'Transforme les blessés en armures vivantes',
];

export const DESCRIPTION_TEMPLATES: string[] = [
  'Trouvée dans {universe}, cette arme porte encore les marques de son forge légendaire. Style {style}.',
  'Forge dans les ateliers de {universe}, elle incarne l\'esprit {style} de son époque.',
  'Issue des archives de {universe}, cette pièce raconte une histoire de pouvoir et de sacrifice.',
  'Réveillée dans les ruines de {universe}, elle semble avoir attendu des siècles cette heure.',
  'Offerte par un artisan inconnu de {universe}, elle porte la signature {style}.',
];

export const DEFAULT_PRESETS: { id: string; label: string; patch: Partial<import('../types').WeaponCustomization> }[] = [
  { id: 'forge', label: 'Forge ancestrale', patch: { texture: 'martelé', engraving: 'runes', glow: false } },
  { id: 'neon', label: 'Néon urbain', patch: { texture: 'carbone', engraving: 'circuit', glow: true } },
  { id: 'xeno', label: 'Xéno-organique', patch: { texture: 'organique', engraving: 'écailles', glow: true } },
  { id: 'ceremoniel', label: 'Cérémoniel', patch: { texture: 'lisse', engraving: 'héroglyphes', glow: false } },
];

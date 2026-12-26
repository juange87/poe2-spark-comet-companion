export type PhaseId =
  | 'act1'
  | 'act2'
  | 'act3'
  | 'act4'
  | 'act5'
  | 'act6'
  | 'spark-swap'
  | 'coa-comet';

export type WeaponSetTag = 'set1' | 'set2' | 'spirit' | 'staff';

export interface SupportGemItem {
  id: string;
  name: string;
  legacyName?: string;
  minLevel?: number;
  isTriggeredSkill?: boolean;
  badge?: 'NUEVA' | 'UPGRADE II';
}

export interface SkillGroup {
  id: string;
  name: string;
  role: string;
  weaponSet: WeaponSetTag;
  spiritCost?: number;
  extraSpiritNote?: string;
  minLevel?: number;
  badge?: 'NUEVA' | 'SWAP' | 'CORE';
  note?: string;
  supports: SupportGemItem[];
}

export interface GearSlotPriority {
  slot: string;
  exampleBase?: string;
  priorities: string[];
  vendorTip?: string;
}

export interface RuneRecommendation {
  name: string;
  where: string;
  reason: string;
  priority: 'principal' | 'alternativa' | 'obligatoria';
}

export interface UniqueItemTip {
  name: string;
  slot: string;
  mandatory: boolean;
  reason: string;
}

export interface PhaseData {
  id: PhaseId;
  shortLabel: string;
  title: string;
  subtitle: string;
  levelRange: string;
  buildFileName: string;
  passiveCount: number;
  ascendancyNote: string;
  spiritSummary: string;
  combos: {
    clear: {
      summary: string;
      steps: string[];
    };
    singleTarget: {
      summary: string;
      steps: string[];
    };
  };
  skills: SkillGroup[];
  gearPriorities: GearSlotPriority[];
  runes: RuneRecommendation[];
  uniques: UniqueItemTip[];
  milestones: string[];
  vendorQuickCheck: string[];
}

export interface CoaChecklistItem {
  id: string;
  title: string;
  detail: string;
  warning?: string;
}

export const OFFICIAL_GUIDE_URL =
  'https://mobalytics.gg/poe-2/builds/animeprincess-stormweaver-sorc-league-starter';

export const COA_TRANSITION_CHECKLIST: CoaChecklistItem[] = [
  {
    id: 'coa-cotb',
    title: 'Anillo único Call of the Brotherhood equipado',
    detail:
      'Convierte gran parte de tu daño de Rayo a Frío para disparar Freeze/Chill de forma constante con Spark y cargar Cast on Elemental Ailment.',
  },
  {
    id: 'coa-shaper',
    title: 'Ascendencia Shaper of Storms asignada',
    detail:
      'Imprescindible: garantiza que todo tu daño (incluido el convertido a Frío) siga aplicando Shock para multiplicar daño y energía de CoA.',
  },
  {
    id: 'coa-fire',
    title: 'Fuente de Extra Fire Damage activa (ej. Desert Rune en el arma)',
    detail:
      'Necesitas un mínimo de daño de Fuego en tus golpes para aplicar Ignite y disparar los 3 estados elementales (Freeze + Shock + Ignite).',
  },
  {
    id: 'coa-spirit',
    title: 'Spirit suficiente (160+ Spirit) en pechera y/o Solar Amulet',
    detail:
      'Cast on Elemental Ailment reserva 100 Spirit + Mana Remnants (30) + Siphon Elements (30). Usa Elementalist Robe con +Spirit y Solar Amulet.',
  },
  {
    id: 'coa-es-ci',
    title: 'Pool sólido de Energy Shield antes de activar Chaos Inoculation',
    detail:
      'No actives Chaos Inoculation (1 de Vida máxima) hasta tener buen Energy Shield en casco, pechera, guantes y botas.',
    warning:
      'No te apresures con Chaos Inoculation: si cambias con poco Energy Shield morirás de un golpe en mapas.',
  },
];

export const PHASES: PhaseData[] = [
  {
    id: 'act1',
    shortLabel: 'Acto 1',
    title: 'Acto 1 · Arranque Elemental',
    subtitle: 'Spark + Flame Wall y preparación de Ember Fusillade',
    levelRange: 'Nv. 1–16',
    buildFileName: 'Act 1 - [1.0] SPARK COMET Stormweaver.build',
    passiveCount: 30,
    ascendancyNote: 'Aún sin ascendencia (Sorceress base).',
    spiritSummary: '30 Spirit al matar al Rey de las Nieblas (Freythorn) → activa Mana Remnants.',
    combos: {
      clear: {
        summary: 'Atraviesa Flame Wall con Spark para sumar daño de fuego desde el minuto 1.',
        steps: [
          'Lanza Flame Wall delante del grupo de enemigos.',
          'Dispara Spark a través de Flame Wall para limpiar la pantalla.',
          'Al nivel 14 añade Orb of Storms y empieza a tallar Ember Fusillade.',
        ],
      },
      singleTarget: {
        summary: 'Combina Exposure de Frost Bomb + Contagion + Flame Wall para jefes.',
        steps: [
          'Coloca Frost Bomb bajo el jefe (aplica Exposure) y lanza Contagion.',
          'Pon Flame Wall delante tuya y Orb of Storms (Nv. 14+) a tus pies.',
          'Mantén Spark (o Ember Fusillade desde Nv. 14) aprovechando Sigil of Power si llevas Chiming Staff.',
        ],
      },
    },
    skills: [
      {
        id: 'a1-spark',
        name: 'Spark',
        role: 'Principal Clear',
        weaponSet: 'set1',
        badge: 'CORE',
        supports: [
          { id: 'a1-spark-unleash', name: 'Unleash' },
          { id: 'a1-spark-cd', name: 'Controlled Destruction' },
          { id: 'a1-spark-rc1', name: 'Rapid Casting I', legacyName: 'Arcane Tempo' },
        ],
      },
      {
        id: 'a1-flamewall',
        name: 'Flame Wall',
        role: 'Potenciador de proyectiles',
        weaponSet: 'set1',
        supports: [
          { id: 'a1-fw-pd1', name: 'Prolonged Duration I', legacyName: 'Persistence' },
          { id: 'a1-fw-rc1', name: 'Rapid Casting I', legacyName: 'Arcane Tempo' },
        ],
      },
      {
        id: 'a1-frostbomb',
        name: 'Frost Bomb',
        role: 'Exposure elemental',
        weaponSet: 'set1',
        supports: [
          { id: 'a1-fb-rc1', name: 'Rapid Casting I', legacyName: 'Arcane Tempo' },
        ],
      },
      {
        id: 'a1-contagion',
        name: 'Contagion',
        role: 'Daño extra temprano',
        weaponSet: 'set1',
        supports: [
          { id: 'a1-ct-rc1', name: 'Rapid Casting I', legacyName: 'Arcane Tempo' },
          { id: 'a1-ct-ma1', name: 'Magnified Area I', legacyName: 'Magnified Effect' },
        ],
      },
      {
        id: 'a1-oos',
        name: 'Orb of Storms',
        role: 'Sinergia Rayo (Nv. 14+)',
        weaponSet: 'set1',
        minLevel: 14,
        supports: [
          { id: 'a1-oos-oa1', name: 'Overabundance I' },
          { id: 'a1-oos-unleash', name: 'Unleash' },
        ],
      },
      {
        id: 'a1-ef',
        name: 'Ember Fusillade',
        role: 'Transición a Acto 2 (Nv. 14+)',
        weaponSet: 'set1',
        minLevel: 14,
        supports: [
          { id: 'a1-ef-cd1', name: 'Compressed Duration I', legacyName: 'Fast Forward' },
          { id: 'a1-ef-sa1', name: 'Swift Affliction I' },
        ],
      },
      {
        id: 'a1-manaremnants',
        name: 'Mana Remnants',
        role: 'Sustain de Mana',
        weaponSet: 'spirit',
        spiritCost: 30,
        minLevel: 10,
        supports: [
          { id: 'a1-mr-hr1', name: 'Harmonic Remnants I', legacyName: 'Dissipate' },
        ],
      },
      {
        id: 'a1-sigil',
        name: 'Sigil of Power',
        role: 'Bufo de daño (Implícito Chiming Staff)',
        weaponSet: 'staff',
        note: 'Viene en el bastón, no consume gema.',
        supports: [],
      },
      {
        id: 'a1-consecrate',
        name: 'Consecrate',
        role: 'Utilidad de bastón',
        weaponSet: 'staff',
        note: 'Implícito opcional si tu bastón lo trae.',
        supports: [],
      },
    ],
    gearPriorities: [
      {
        slot: 'Arma Principal (Bastón / Varita + Focus)',
        exampleBase: 'Chiming Staff / Bastón elemental',
        priorities: [
          '+1 a +3 Level of all Spell Skills (prioridad #1)',
          'increased Spell Damage / Gain % as Extra Fire/Lightning/Cold',
          'increased Cast Speed',
        ],
        vendorTip: 'Revisa al vendedor cada vez que subas de nivel buscando +Level of Spell Skills.',
      },
      {
        slot: 'Botas',
        exampleBase: 'Cualquier base rápida (o Luminous Pace)',
        priorities: ['Movement Speed (10%+ desde Acto 1)', 'maximum Life', 'Resistencias (Cold para el jefe final del Acto 1)'],
      },
      {
        slot: 'Pechera y Casco',
        exampleBase: 'Elementalist Robe / Tiara',
        priorities: ['maximum Life', 'Energy Shield', 'Cold / Fire / Lightning Resistance', '+Spirit en pechera si aparece'],
      },
      {
        slot: 'Guantes, Amuleto y Anillos',
        exampleBase: 'Ruby/Sapphire Ring · Bloodstone Amulet',
        priorities: ['maximum Mana y Mana on Kill / Mana Regen', 'Cast Speed en anillos', 'Resistencias y Life'],
      },
      {
        slot: 'Cinturón, Frascos y Charms',
        exampleBase: 'Thawing Charm + Stone Charm',
        priorities: ['Thawing Charm (clave contra congelación en Acto 1)', 'Stone Charm (evita stuns)', 'Frascos de Life y Mana al nivel de la zona'],
      },
    ],
    runes: [
      {
        name: 'Storm Rune',
        where: 'Arma / Armadura',
        reason: 'Añade daño de Rayo al arma o resistencia al Rayo en armadura si vas justo.',
        priority: 'principal',
      },
      {
        name: 'Glacial Rune',
        where: 'Armadura (antes del jefe final de Acto 1)',
        reason: 'Sube Cold Resistance rápido para sobrevivir al Conde Geonor.',
        priority: 'alternativa',
      },
      {
        name: 'Desert Rune',
        where: 'Arma / Armadura',
        reason: 'Daño extra de Fuego o Fire Resistance según lo que te falte.',
        priority: 'alternativa',
      },
    ],
    uniques: [
      {
        name: 'Luminous Pace',
        slot: 'Botas',
        mandatory: false,
        reason: 'Opcional de leveo: da velocidad de movimiento, Energy Shield e Inteligencia.',
      },
      {
        name: 'Birthright Buckle',
        slot: 'Cinturón',
        mandatory: false,
        reason: 'Opcional: recuperación instantánea de frascos en vida/mana bajos.',
      },
      {
        name: 'Glowswarm',
        slot: 'Anillo',
        mandatory: false,
        reason: 'Opcional: mucho sustain de Mana y barrera temporal al usar frasco de Mana.',
      },
    ],
    milestones: [
      'Haz la misión opcional del Rey de las Nieblas (Freythorn) para ganar tus primeros +30 Spirit y activar Mana Remnants.',
      'Recoge la recompensa de +10% Cold Resistance en Acto 1 (muy útil contra el jefe del acto).',
      'Al llegar a nivel 14, talla Orb of Storms y Ember Fusillade para tenerlos listos al entrar en Acto 2.',
      'En Xbox: mira rápido en vendedores solo 3 líneas: +Level of Spell Skills en armas, Movement Speed en botas y Life + Resis en armadura.',
    ],
    vendorQuickCheck: [
      'Bastón/Varita: +Level of Spell Skills + Spell Damage / Extra Elemental Damage.',
      'Botas: Movement Speed (cómpralas aunque sean azules).',
      'Anillos: Sapphire Ring (Cold Res) antes del jefe final del Acto 1.',
    ],
  },
  {
    id: 'act2',
    shortLabel: 'Acto 2',
    title: 'Acto 2 · Cambio a Ember Fusillade',
    subtitle: 'Ember Fusillade + Orb of Storms + 1ª Ascendencia',
    levelRange: 'Nv. 16–32',
    buildFileName: 'Act 2 - [1.0] SPARK COMET Stormweaver.build',
    passiveCount: 63,
    ascendancyNote: '1ª Ascendencia en Trial of the Sekhemas → Stormweaver.',
    spiritSummary: '30 Spirit → Mana Remnants con Harmonic Remnants II.',
    combos: {
      clear: {
        summary: 'Ember Fusillade + Orb of Storms limpian mucho más rápido que Spark en campaña.',
        steps: [
          'Lanza Orb of Storms al entrar en un pack.',
          'Pulsa Ember Fusillade en ráfagas cortas (dispara al instante con Compressed Duration I).',
          'Deja Flame Wall cuando quieras añadir daño extra en pasillos.',
        ],
      },
      singleTarget: {
        summary: 'Despliega debuffs y revienta al jefe dentro de Mana Tempest.',
        steps: [
          'Aplica Elemental Weakness (Nv. 22+) y coloca Frost Bomb (con Strip Away) bajo el jefe.',
          'Pon Flame Wall + Orb of Storms y activa Mana Tempest (Nv. 22+) a tus pies.',
          'Spammea Ember Fusillade dentro de Mana Tempest vigilando tu frasco de Mana.',
        ],
      },
    },
    skills: [
      {
        id: 'a2-ef',
        name: 'Ember Fusillade',
        role: 'Principal Clear & Boss',
        weaponSet: 'set1',
        minLevel: 14,
        badge: 'SWAP',
        note: 'Sustituye a Spark y Contagion como habilidad principal de campaña.',
        supports: [
          { id: 'a2-ef-cd1', name: 'Compressed Duration I', legacyName: 'Fast Forward' },
          { id: 'a2-ef-sa1', name: 'Swift Affliction I' },
          { id: 'a2-ef-rc1', name: 'Rapid Casting I', legacyName: 'Arcane Tempo', badge: 'NUEVA' },
        ],
      },
      {
        id: 'a2-oos',
        name: 'Orb of Storms',
        role: 'Sinergia / Daño en área',
        weaponSet: 'set1',
        minLevel: 14,
        supports: [
          { id: 'a2-oos-oa1', name: 'Overabundance I' },
          { id: 'a2-oos-unleash', name: 'Unleash' },
          { id: 'a2-oos-cc', name: 'Considered Casting', badge: 'NUEVA' },
        ],
      },
      {
        id: 'a2-flamewall',
        name: 'Flame Wall',
        role: 'Potenciador de fuego',
        weaponSet: 'set1',
        supports: [
          { id: 'a2-fw-pd1', name: 'Prolonged Duration I', legacyName: 'Persistence' },
          { id: 'a2-fw-rc1', name: 'Rapid Casting I', legacyName: 'Arcane Tempo' },
        ],
      },
      {
        id: 'a2-frostbomb',
        name: 'Frost Bomb',
        role: 'Exposure elemental',
        weaponSet: 'set2',
        note: 'Si usas Weapon Set 2, asígnala allí para comodidad.',
        supports: [
          { id: 'a2-fb-rc1', name: 'Rapid Casting I', legacyName: 'Arcane Tempo' },
          { id: 'a2-fb-sa', name: 'Strip Away', badge: 'NUEVA' },
        ],
      },
      {
        id: 'a2-ew',
        name: 'Elemental Weakness',
        role: 'Maldición para jefes',
        weaponSet: 'set2',
        minLevel: 22,
        badge: 'NUEVA',
        supports: [
          { id: 'a2-ew-fc', name: 'Focused Curse', badge: 'NUEVA' },
          { id: 'a2-ew-exp', name: 'Expanse', badge: 'NUEVA' },
        ],
      },
      {
        id: 'a2-manatempest',
        name: 'Mana Tempest',
        role: 'Burst de jefes (gasta Mana, NO Spirit)',
        weaponSet: 'set1',
        minLevel: 22,
        badge: 'NUEVA',
        note: 'Sal del círculo si tu Mana baja demasiado rápido.',
        supports: [],
      },
      {
        id: 'a2-manaremnants',
        name: 'Mana Remnants',
        role: 'Sustain de Mana',
        weaponSet: 'spirit',
        spiritCost: 30,
        minLevel: 10,
        supports: [
          { id: 'a2-mr-hr2', name: 'Harmonic Remnants II', legacyName: 'Dissipate II', badge: 'UPGRADE II' },
        ],
      },
      {
        id: 'a2-freezingshards',
        name: 'Freezing Shards',
        role: 'Implícito Gelid Staff',
        weaponSet: 'staff',
        note: 'Útil para congelar packs peligrosos si consigues un Gelid Staff.',
        supports: [],
      },
    ],
    gearPriorities: [
      {
        slot: 'Arma Principal',
        exampleBase: 'Chiming Staff o Gelid Staff',
        priorities: [
          '+2/+3 Level of all Spell Skills',
          'Gain % of Damage as Extra Fire/Cold/Lightning',
          'increased Spell Damage + Cast Speed',
        ],
        vendorTip: 'Guarda cualquier Chiming Staff bueno para usarlo pronto en Weapon Set 2.',
      },
      {
        slot: 'Pechera',
        exampleBase: 'Elementalist Robe',
        priorities: ['maximum Life + Energy Shield', '+Spirit (vital para añadir Arctic Armour en Acto 3)', 'Resistencias elementales'],
      },
      {
        slot: 'Casco y Guantes',
        exampleBase: 'Jungle Tiara / Pauascale Gloves',
        priorities: ['maximum Life', 'Lightning & Fire Resistance (clave en Acto 2)', 'Mana per enemy killed en guantes'],
      },
      {
        slot: 'Botas',
        exampleBase: 'Botas con 15–20% MS (o Luminous Pace)',
        priorities: ['Movement Speed 15–20%', 'Life + 2 Resistencias'],
      },
      {
        slot: 'Amuleto, Anillos y Charms',
        exampleBase: 'Ruby Ring · Thawing + Stone Charm',
        priorities: ['Cast Speed + maximum Mana + Intelligence', 'All Elemental Resistances en amuleto', 'Mantén Thawing Charm y Stone Charm'],
      },
    ],
    runes: [
      {
        name: 'Desert Rune',
        where: 'Arma / Armadura',
        reason: 'Aporta daño de Fuego o Fire Resistance para zonas de desierto y jefes.',
        priority: 'principal',
      },
      {
        name: 'Storm Rune',
        where: 'Armadura (antes del jefe final de Acto 2)',
        reason: 'Sube Lightning Resistance para Jamanra (jefe final del Acto 2).',
        priority: 'principal',
      },
      {
        name: 'Iron Rune',
        where: 'Armadura / Escudo',
        reason: 'Solo si necesitas más Energy Shield/Armour base en una pieza muy buena.',
        priority: 'alternativa',
      },
    ],
    uniques: [
      {
        name: 'Luminous Pace',
        slot: 'Botas',
        mandatory: false,
        reason: 'Sigue siendo excelente en Acto 2 si no tienes botas raras con 20% MS.',
      },
      {
        name: 'Birthright Buckle',
        slot: 'Cinturón',
        mandatory: false,
        reason: 'Opcional: salva vidas con frascos instantáneos en jefes del Acto 2.',
      },
      {
        name: 'Glowswarm',
        slot: 'Anillo',
        mandatory: false,
        reason: 'Opcional: ayuda mucho a sostener el gasto de Mana de Mana Tempest.',
      },
    ],
    milestones: [
      'Al entrar en Acto 2, cambia Spark y Contagion por Ember Fusillade + Orb of Storms.',
      'Completa el Trial of the Sekhemas para desbloquear tu ascendencia Stormweaver.',
      'A nivel 22 añade Elemental Weakness y Mana Tempest para derretir jefes.',
      'Sube Lightning Resistance antes del jefe final del Acto 2 (Jamanra) usando Storm Runes o anillos Topaz.',
    ],
    vendorQuickCheck: [
      'Arma: +2/+3 Spell Skills + Extra Elemental Damage + Cast Speed.',
      'Pechera: busca ya una con +30 Spirit para preparar Acto 3.',
      'Anillos: Topaz Ring (Lightning Res) para el jefe final del Acto 2.',
    ],
  },
  {
    id: 'act3',
    shortLabel: 'Acto 3',
    title: 'Acto 3 · Gelid Staff y Arctic Armour',
    subtitle: 'Soportes Tier II, Arctic Armour y preparación de Weapon Set 2',
    levelRange: 'Nv. 32–45',
    buildFileName: 'Act 3 - [1.0] SPARK COMET Stormweaver.build',
    passiveCount: 92,
    ascendancyNote: '2ª Ascendencia en Trial of Chaos (Acto 3) cuando tengas buen daño y resistencias.',
    spiritSummary: '60 Spirit → Mana Remnants (30) + Arctic Armour (30). Consigue +30 Spirit en Acto 3 (Ignagduk).',
    combos: {
      clear: {
        summary: 'Orb of Storms + Ember Fusillade (ya con Tier II) limpian sin frenar.',
        steps: [
          'Lanza Orb of Storms y dispara Ember Fusillade con Compressed Duration II + Swift Affliction II.',
          'Usa Freezing Shards (del Gelid Staff) si necesitas congelar enemigos cuerpo a cuerpo.',
          'Activa Arctic Armour + Mana Remnants siempre que tengas los 60 Spirit.',
        ],
      },
      singleTarget: {
        summary: 'Aprovecha Weapon Set 2 (Chiming Staff) para debuffs y Sigil of Power.',
        steps: [
          'Aplica Elemental Weakness y Frost Bomb (con Strip Away). Si llevas Chiming Staff en Set 2, suelta Sigil of Power.',
          'Coloca Flame Wall + Orb of Storms + Mana Tempest (ya con Efficiency I).',
          'Descarga Ember Fusillade en ráfagas rápidas dentro del círculo.',
        ],
      },
    },
    skills: [
      {
        id: 'a3-ef',
        name: 'Ember Fusillade',
        role: 'Principal Clear & Boss',
        weaponSet: 'set1',
        minLevel: 14,
        supports: [
          { id: 'a3-ef-cd2', name: 'Compressed Duration II', legacyName: 'Fast Forward II', badge: 'UPGRADE II' },
          { id: 'a3-ef-sa2', name: 'Swift Affliction II', badge: 'UPGRADE II' },
          { id: 'a3-ef-rc1', name: 'Rapid Casting I', legacyName: 'Arcane Tempo' },
        ],
      },
      {
        id: 'a3-oos',
        name: 'Orb of Storms',
        role: 'Sinergia Rayo',
        weaponSet: 'set1',
        minLevel: 14,
        supports: [
          { id: 'a3-oos-oa1', name: 'Overabundance I' },
          { id: 'a3-oos-unleash', name: 'Unleash' },
          { id: 'a3-oos-cc', name: 'Considered Casting' },
        ],
      },
      {
        id: 'a3-flamewall',
        name: 'Flame Wall',
        role: 'Potenciador de fuego',
        weaponSet: 'set1',
        supports: [
          { id: 'a3-fw-pd2', name: 'Prolonged Duration II', legacyName: 'Persistence II', badge: 'UPGRADE II' },
          { id: 'a3-fw-rc1', name: 'Rapid Casting I', legacyName: 'Arcane Tempo' },
        ],
      },
      {
        id: 'a3-frostbomb',
        name: 'Frost Bomb',
        role: 'Exposure elemental',
        weaponSet: 'set2',
        supports: [
          { id: 'a3-fb-rc1', name: 'Rapid Casting I', legacyName: 'Arcane Tempo' },
          { id: 'a3-fb-sa', name: 'Strip Away' },
        ],
      },
      {
        id: 'a3-ew',
        name: 'Elemental Weakness',
        role: 'Maldición para jefes',
        weaponSet: 'set2',
        minLevel: 22,
        supports: [
          { id: 'a3-ew-fc', name: 'Focused Curse' },
          { id: 'a3-ew-exp', name: 'Expanse' },
        ],
      },
      {
        id: 'a3-manatempest',
        name: 'Mana Tempest',
        role: 'Burst de jefes',
        weaponSet: 'set1',
        minLevel: 22,
        supports: [
          { id: 'a3-mt-eff1', name: 'Efficiency I', legacyName: 'Inspiration', badge: 'NUEVA' },
        ],
      },
      {
        id: 'a3-manaremnants',
        name: 'Mana Remnants',
        role: 'Sustain de Mana',
        weaponSet: 'spirit',
        spiritCost: 30,
        minLevel: 10,
        supports: [
          { id: 'a3-mr-hr2', name: 'Harmonic Remnants II', legacyName: 'Dissipate II' },
        ],
      },
      {
        id: 'a3-arcticarmour',
        name: 'Arctic Armour',
        role: 'Defensa Física / Fuego',
        weaponSet: 'spirit',
        spiritCost: 30,
        minLevel: 10,
        badge: 'NUEVA',
        supports: [],
      },
      {
        id: 'a3-freezingshards',
        name: 'Freezing Shards',
        role: 'Implícito Gelid Staff',
        weaponSet: 'staff',
        supports: [],
      },
    ],
    gearPriorities: [
      {
        slot: 'Arma Principal (Weapon Set 1)',
        exampleBase: 'Gelid Staff',
        priorities: [
          '+3 Level of all Spell Skills',
          'increased Spell Damage (80%+) + Gain % Extra Fire Damage',
          'Cast Speed + maximum Mana + Intelligence',
        ],
      },
      {
        slot: 'Arma Secundaria (Weapon Set 2 - opcional ya aquí)',
        exampleBase: 'Chiming Staff',
        priorities: [
          'Implícito Sigil of Power para jefes',
          'Cast Speed + Spell Damage / +Spell Skills',
        ],
        vendorTip: 'Configura en el menú de habilidades qué skills usan Set 1 y cuáles Set 2: Xbox cambia de bastón automáticamente al pulsarlas.',
      },
      {
        slot: 'Botas',
        exampleBase: 'Dunerunner Sandals (Raras)',
        priorities: ['Movement Speed 20–25%', '+100+ maximum Life', 'Doble Resistencia (Fire/Cold) + Mana'],
      },
      {
        slot: 'Pechera',
        exampleBase: 'Elementalist Robe',
        priorities: ['+30 a +40 Spirit', 'maximum Life + Energy Shield', 'Stun Threshold / Life Regen'],
      },
      {
        slot: 'Casco, Guantes, Joyería y Charms',
        exampleBase: 'Jungle Tiara · Pauascale Gloves · Bloodstone Amulet',
        priorities: [
          'Capear Fire/Cold/Lightning Resistance hacia 75%',
          'Mana per enemy killed en guantes + Cast Speed en anillos',
          'Thawing Charm + Stone Charm (con chance de ganar cargas al matar)',
        ],
      },
    ],
    runes: [
      {
        name: 'Desert Rune',
        where: 'Arma / Armadura',
        reason: 'Añade daño de Fuego o cubre Fire Resistance en la jungla de Acto 3.',
        priority: 'principal',
      },
      {
        name: 'Glacial Rune / Storm Rune',
        where: 'Armadura',
        reason: 'Rellena la resistencia elemental más baja para llegar a 75%.',
        priority: 'alternativa',
      },
      {
        name: 'Iron Rune',
        where: 'Pechera / Casco',
        reason: 'Útil si ya tienes resistencias cubiertas y quieres subir tu Energy Shield base.',
        priority: 'alternativa',
      },
    ],
    uniques: [
      {
        name: 'Birthright Buckle',
        slot: 'Cinturón',
        mandatory: false,
        reason: 'Opcional: muy cómodo para recuperar vida y mana al instante.',
      },
      {
        name: 'Glowswarm',
        slot: 'Anillo',
        mandatory: false,
        reason: 'Opcional: gran sustain de Mana mientras escalas el gasto de tus hechizos.',
      },
    ],
    milestones: [
      'Derrota a Ignagduk (The Azak Bog) para conseguir otros +30 Spirit permanentes (60 Spirit total → activa Arctic Armour junto a Mana Remnants).',
      'Cambia a Gelid Staff como arma principal y botas raras con Vida + Resistencias (como Dunerunner Sandals).',
      'Si encuentras un buen Chiming Staff, ponlo en Weapon Set 2 para lanzar Sigil of Power, Frost Bomb y Elemental Weakness automáticamente.',
      'Actualiza los soportes clave a Tier II: Compressed Duration II, Swift Affliction II y Prolonged Duration II.',
    ],
    vendorQuickCheck: [
      'Gelid Staff: +3 Spell Skills + Extra Fire Damage + Cast Speed.',
      'Botas raras: 20%+ Movement Speed + Life + 2 Resistencias.',
      'Pechera: +Spirit + Life + Energy Shield.',
    ],
  },
  {
    id: 'act4',
    shortLabel: 'Acto 4',
    title: 'Acto 4 · Optimización Tier II',
    subtitle: 'Más velocidad de casteo y movilidad dentro de Mana Tempest',
    levelRange: 'Nv. 45–52',
    buildFileName: 'Act 4 - [1.0] SPARK COMET Stormweaver.build',
    passiveCount: 117,
    ascendancyNote: 'Mantén tus 4 puntos de Stormweaver activos y prepara la transición elemental.',
    spiritSummary: '60 Spirit → Mana Remnants (30) + Arctic Armour (30).',
    combos: {
      clear: {
        summary: 'Más Orbs activos con Overabundance II y casteos más rápidos en utilidades.',
        steps: [
          'Lanza Orb of Storms (ahora con Overabundance II para tener más orbes activos).',
          'Dispara Ember Fusillade y cruza pasillos con Flame Wall (Rapid Casting II).',
          'Mantén el ritmo aprovechando los Mana Remnants que caen alrededor.',
        ],
      },
      singleTarget: {
        summary: 'Ya puedes reposicionarte mejor en jefes gracias a Mobility en Mana Tempest.',
        steps: [
          'Aplica Elemental Weakness + Frost Bomb (Rapid Casting II + Strip Away).',
          'Despliega Flame Wall + Orb of Storms + Mana Tempest (Efficiency II + Mobility).',
          'Casteará Ember Fusillade sin quedar clavado al suelo mientras esquivas habilidades.',
        ],
      },
    },
    skills: [
      {
        id: 'a4-ef',
        name: 'Ember Fusillade',
        role: 'Principal Clear & Boss',
        weaponSet: 'set1',
        minLevel: 14,
        supports: [
          { id: 'a4-ef-cd2', name: 'Compressed Duration II', legacyName: 'Fast Forward II' },
          { id: 'a4-ef-sa2', name: 'Swift Affliction II' },
          { id: 'a4-ef-rc1', name: 'Rapid Casting I', legacyName: 'Arcane Tempo' },
        ],
      },
      {
        id: 'a4-oos',
        name: 'Orb of Storms',
        role: 'Sinergia Rayo',
        weaponSet: 'set1',
        minLevel: 14,
        supports: [
          { id: 'a4-oos-oa2', name: 'Overabundance II', badge: 'UPGRADE II' },
          { id: 'a4-oos-unleash', name: 'Unleash' },
          { id: 'a4-oos-cc', name: 'Considered Casting' },
        ],
      },
      {
        id: 'a4-flamewall',
        name: 'Flame Wall',
        role: 'Potenciador de fuego',
        weaponSet: 'set1',
        supports: [
          { id: 'a4-fw-pd2', name: 'Prolonged Duration II', legacyName: 'Persistence II' },
          { id: 'a4-fw-rc2', name: 'Rapid Casting II', legacyName: 'Arcane Tempo II', badge: 'UPGRADE II' },
        ],
      },
      {
        id: 'a4-frostbomb',
        name: 'Frost Bomb',
        role: 'Exposure elemental',
        weaponSet: 'set2',
        supports: [
          { id: 'a4-fb-rc2', name: 'Rapid Casting II', legacyName: 'Arcane Tempo II', badge: 'UPGRADE II' },
          { id: 'a4-fb-sa', name: 'Strip Away' },
        ],
      },
      {
        id: 'a4-ew',
        name: 'Elemental Weakness',
        role: 'Maldición para jefes',
        weaponSet: 'set2',
        minLevel: 22,
        supports: [
          { id: 'a4-ew-fc', name: 'Focused Curse' },
          { id: 'a4-ew-exp', name: 'Expanse' },
        ],
      },
      {
        id: 'a4-manatempest',
        name: 'Mana Tempest',
        role: 'Burst de jefes',
        weaponSet: 'set1',
        minLevel: 22,
        supports: [
          { id: 'a4-mt-eff2', name: 'Efficiency II', legacyName: 'Inspiration II', badge: 'UPGRADE II' },
          { id: 'a4-mt-mob', name: 'Mobility', badge: 'NUEVA' },
        ],
      },
      {
        id: 'a4-manaremnants',
        name: 'Mana Remnants',
        role: 'Sustain de Mana',
        weaponSet: 'spirit',
        spiritCost: 30,
        minLevel: 10,
        supports: [
          { id: 'a4-mr-hr2', name: 'Harmonic Remnants II', legacyName: 'Dissipate II' },
        ],
      },
      {
        id: 'a4-arcticarmour',
        name: 'Arctic Armour',
        role: 'Defensa Física / Fuego',
        weaponSet: 'spirit',
        spiritCost: 30,
        minLevel: 10,
        supports: [],
      },
      {
        id: 'a4-freezingshards',
        name: 'Freezing Shards',
        role: 'Implícito Gelid Staff',
        weaponSet: 'staff',
        supports: [],
      },
    ],
    gearPriorities: [
      {
        slot: 'Arma Principal (Weapon Set 1)',
        exampleBase: 'Gelid Staff',
        priorities: [
          '+3/+4 Level of all Spell Skills',
          'Gain % Extra Fire Damage + increased Spell Damage',
          'Cast Speed + maximum Mana',
        ],
      },
      {
        slot: 'Pechera y Casco',
        exampleBase: 'Elementalist Robe · Jungle Tiara',
        priorities: ['+35/+40 Spirit en pechera', '+100+ maximum Life', 'Energy Shield y resistencias elementales al 75%'],
      },
      {
        slot: 'Guantes y Botas',
        exampleBase: 'Pauascale Gloves · Dunerunner Sandals',
        priorities: ['Movement Speed 20–25% en botas', 'Mana per enemy killed en guantes', 'Life + Doble Resistencia'],
      },
      {
        slot: 'Amuleto, Anillos y Charms',
        exampleBase: 'Bloodstone Amulet · Ruby Ring · Thawing/Stone Charm',
        priorities: ['All Elemental Resistances + Spell Damage en amuleto', 'Cast Speed + Mana + Intelligence/Strength para requisitos de gemas'],
      },
    ],
    runes: [
      {
        name: 'Desert Rune / Storm Rune / Glacial Rune',
        where: 'Armadura',
        reason: 'Recuerda que al avanzar de acto baja tu resistencia base: usa runas para mantener 75% en las tres.',
        priority: 'principal',
      },
      {
        name: 'Iron Rune',
        where: 'Pechera / Casco',
        reason: 'Sube el Energy Shield base si ya tienes las resistencias cubiertas.',
        priority: 'alternativa',
      },
    ],
    uniques: [
      {
        name: 'Birthright Buckle',
        slot: 'Cinturón',
        mandatory: false,
        reason: 'Opcional: excelente cinturón defensivo para campaña media/alta.',
      },
      {
        name: 'Glowswarm',
        slot: 'Anillo',
        mandatory: false,
        reason: 'Opcional: muy cómodo para Mana Tempest.',
      },
    ],
    milestones: [
      'Revisa tus resistencias elementales al entrar en Acto 4 (las penalizaciones de campaña empiezan a notarse fuerte).',
      'Actualiza Overabundance II en Orb of Storms y añade Mobility + Efficiency II a Mana Tempest.',
      'Revisa atributos (Strength/Intelligence) en anillos si alguna gema de soporte roja/azul te pide más requisito.',
    ],
    vendorQuickCheck: [
      'Refresca resistencias (75% Fire/Cold/Lightning) antes que buscar daño menor.',
      'Busca guantes con Mana per enemy killed + Resistencias.',
      'Asegura frascos de vida/mana acordes a tu nivel actual.',
    ],
  },
  {
    id: 'act5',
    shortLabel: 'Acto 5',
    title: 'Acto 5 · Llega Firestorm (Boss Killer)',
    subtitle: 'Desbloqueo de Firestorm 4L para derretir jefes y raros',
    levelRange: 'Nv. 52–58',
    buildFileName: 'Act 5 - [1.0] SPARK COMET Stormweaver.build',
    passiveCount: 125,
    ascendancyNote: 'Aprovecha la rotación multi-elemento (Fuego + Rayo + Frío) para activar Rising Tempest.',
    spiritSummary: '60 Spirit → Mana Remnants (30) + Arctic Armour (30).',
    combos: {
      clear: {
        summary: 'Ember Fusillade + Orb of Storms siguen barriendo mapas; usa Firestorm en packs densos o raros.',
        steps: [
          'Suelta Orb of Storms y barre con Ember Fusillade.',
          'Ante enemigos raros resistentes, deja caer Firestorm encima.',
          'Mantén Flame Wall en choke points.',
        ],
      },
      singleTarget: {
        summary: 'Rotación completa de 3 elementos para maximizar Rising Tempest en Firestorm.',
        steps: [
          'Lanza Elemental Weakness y Frost Bomb (Frío) + Orb of Storms (Rayo).',
          'Abre Mana Tempest y deja caer Firestorm (Fuego) con los 3 elementos activos para buffar Rising Tempest.',
          'Rellena el tiempo con Ember Fusillade mientras Firestorm llueve sobre el jefe.',
        ],
      },
    },
    skills: [
      {
        id: 'a5-firestorm',
        name: 'Firestorm',
        role: 'Nuke de Jefes / Raros (4L)',
        weaponSet: 'set1',
        minLevel: 41,
        badge: 'NUEVA',
        note: 'Explota jefes al combinar 3 elementos distintos con Rising Tempest.',
        supports: [
          { id: 'a5-fs-rt', name: 'Rising Tempest', badge: 'NUEVA' },
          { id: 'a5-fs-cd', name: 'Controlled Destruction', badge: 'NUEVA' },
          { id: 'a5-fs-cc', name: 'Considered Casting', badge: 'NUEVA' },
          { id: 'a5-fs-del', name: 'Deliberation', badge: 'NUEVA' },
        ],
      },
      {
        id: 'a5-ef',
        name: 'Ember Fusillade',
        role: 'Principal Clear',
        weaponSet: 'set1',
        minLevel: 14,
        supports: [
          { id: 'a5-ef-cd2', name: 'Compressed Duration II', legacyName: 'Fast Forward II' },
          { id: 'a5-ef-sa2', name: 'Swift Affliction II' },
          { id: 'a5-ef-rc1', name: 'Rapid Casting I', legacyName: 'Arcane Tempo' },
        ],
      },
      {
        id: 'a5-oos',
        name: 'Orb of Storms',
        role: 'Sinergia Rayo',
        weaponSet: 'set1',
        minLevel: 14,
        supports: [
          { id: 'a5-oos-oa2', name: 'Overabundance II' },
          { id: 'a5-oos-unleash', name: 'Unleash' },
          { id: 'a5-oos-cc', name: 'Considered Casting' },
        ],
      },
      {
        id: 'a5-flamewall',
        name: 'Flame Wall',
        role: 'Potenciador de fuego',
        weaponSet: 'set1',
        supports: [
          { id: 'a5-fw-pd2', name: 'Prolonged Duration II', legacyName: 'Persistence II' },
          { id: 'a5-fw-rc2', name: 'Rapid Casting II', legacyName: 'Arcane Tempo II' },
        ],
      },
      {
        id: 'a5-frostbomb',
        name: 'Frost Bomb',
        role: 'Exposure elemental',
        weaponSet: 'set2',
        supports: [
          { id: 'a5-fb-rc2', name: 'Rapid Casting II', legacyName: 'Arcane Tempo II' },
          { id: 'a5-fb-sa', name: 'Strip Away' },
        ],
      },
      {
        id: 'a5-ew',
        name: 'Elemental Weakness',
        role: 'Maldición para jefes',
        weaponSet: 'set2',
        minLevel: 22,
        supports: [
          { id: 'a5-ew-fc', name: 'Focused Curse' },
          { id: 'a5-ew-exp', name: 'Expanse' },
        ],
      },
      {
        id: 'a5-manatempest',
        name: 'Mana Tempest',
        role: 'Burst de jefes',
        weaponSet: 'set1',
        minLevel: 22,
        supports: [
          { id: 'a5-mt-eff2', name: 'Efficiency II', legacyName: 'Inspiration II' },
          { id: 'a5-mt-mob', name: 'Mobility' },
        ],
      },
      {
        id: 'a5-manaremnants',
        name: 'Mana Remnants',
        role: 'Sustain de Mana',
        weaponSet: 'spirit',
        spiritCost: 30,
        minLevel: 10,
        supports: [
          { id: 'a5-mr-hr2', name: 'Harmonic Remnants II', legacyName: 'Dissipate II' },
        ],
      },
      {
        id: 'a5-arcticarmour',
        name: 'Arctic Armour',
        role: 'Defensa Física / Fuego',
        weaponSet: 'spirit',
        spiritCost: 30,
        minLevel: 10,
        supports: [],
      },
      {
        id: 'a5-freezingshards',
        name: 'Freezing Shards',
        role: 'Implícito Gelid Staff',
        weaponSet: 'staff',
        supports: [],
      },
    ],
    gearPriorities: [
      {
        slot: 'Arma Principal (Weapon Set 1)',
        exampleBase: 'Gelid Staff',
        priorities: ['+3/+4 Level of all Spell Skills', 'Spell Damage + Extra Fire/Cold Damage', 'Cast Speed + maximum Mana'],
      },
      {
        slot: 'Pechera y Casco',
        exampleBase: 'Elementalist Robe · Jungle Tiara',
        priorities: ['+38+ Spirit en pechera', '+120+ maximum Life', 'Energy Shield + Resistencias al 75%'],
      },
      {
        slot: 'Guantes y Botas',
        exampleBase: 'Pauascale Gloves · Dunerunner Sandals',
        priorities: ['Movement Speed 25%', 'Life + Resistencias', 'Mana on Kill en guantes'],
      },
      {
        slot: 'Amuleto, Anillos y Charms',
        exampleBase: 'Bloodstone Amulet · Ruby Ring · Thawing/Stone Charm',
        priorities: ['Cast Speed + Mana + Resistencias', 'Empieza a guardar un buen Solar Amulet (+Spirit implícito) si te cae para Endgame'],
      },
    ],
    runes: [
      {
        name: 'Desert Rune / Storm Rune / Glacial Rune',
        where: 'Armadura',
        reason: 'Asegura 75% de resistencias elementales en toda la recta final de campaña.',
        priority: 'principal',
      },
      {
        name: 'Iron Rune',
        where: 'Pechera / Casco',
        reason: 'Sube Energy Shield si tus resistencias ya sobran.',
        priority: 'alternativa',
      },
    ],
    uniques: [
      {
        name: 'Birthright Buckle',
        slot: 'Cinturón',
        mandatory: false,
        reason: 'Opcional: muy fiable para emergencias en los jefes de Acto 5.',
      },
      {
        name: 'Glowswarm',
        slot: 'Anillo',
        mandatory: false,
        reason: 'Opcional: ayuda con el consumo de Mana al combinar Firestorm y Mana Tempest.',
      },
    ],
    milestones: [
      'Añade Firestorm (Nv. 41+) con sus 4 soportes: transforma completamente tu daño contra jefes.',
      'Recuerda lanzar Frost Bomb (Frío) y Orb of Storms (Rayo) antes de Firestorm (Fuego) para aprovechar al máximo Rising Tempest.',
      'Empieza a guardar Lesser/Greater Jeweller’s Orbs para preparar el 5L de Spark al llegar a Endgame.',
    ],
    vendorQuickCheck: [
      'Guarda Solar Amulets (implícito +Spirit) y bases de Sanctified Staff / Chiming Staff.',
      'Comprueba que tus frascos sean de tier alto (Ultimate Life/Mana Flask al nivel 60).',
      'Prioriza Life + Resistencias en cualquier pieza defensiva que se haya quedado atrás.',
    ],
  },
  {
    id: 'act6',
    shortLabel: 'Acto 6',
    title: 'Acto 6 · Siphon Elements y Cierre de Campaña',
    subtitle: 'Infusiones elementales, Clarity I y preparación de Spark Swap',
    levelRange: 'Nv. 58–65',
    buildFileName: 'Act 6 - [1.0] SPARK COMET Stormweaver.build',
    passiveCount: 147,
    ascendancyNote: 'Prepara tu 3ª Ascendencia (6 puntos) al cerrar la campaña o entrar en mapas.',
    spiritSummary:
      '100 Spirit total → Mana Remnants (30) + Siphon Elements (30 + 10 Clarity I) + Arctic Armour (30). Si te faltan 10 Spirit, quita Clarity I temporalmente.',
    combos: {
      clear: {
        summary: 'Siphon Elements llena el suelo de Remnants para potenciar tus hechizos continuamente.',
        steps: [
          'Lanza Orb of Storms (ahora con Efficiency II) y barre con Ember Fusillade (Rapid Casting II).',
          'Recoge los Remnants de Mana Remnants + Siphon Elements (amplificados con Harmonic Remnants II y Remnant Potency).',
          'Usa Firestorm en grupos grandes o raros.',
        ],
      },
      singleTarget: {
        summary: 'Combo completo de campaña final antes de dar el salto a Spark Swap.',
        steps: [
          'Aplica Elemental Weakness + Frost Bomb (Strip Away).',
          'Suelta Flame Wall + Orb of Storms y entra en Mana Tempest.',
          'Lanza Firestorm y mantén Ember Fusillade mientras recoges Remnants.',
        ],
      },
    },
    skills: [
      {
        id: 'a6-ef',
        name: 'Ember Fusillade',
        role: 'Principal Clear',
        weaponSet: 'set1',
        minLevel: 14,
        supports: [
          { id: 'a6-ef-cd2', name: 'Compressed Duration II', legacyName: 'Fast Forward II' },
          { id: 'a6-ef-sa2', name: 'Swift Affliction II' },
          { id: 'a6-ef-rc2', name: 'Rapid Casting II', legacyName: 'Arcane Tempo II', badge: 'UPGRADE II' },
        ],
      },
      {
        id: 'a6-oos',
        name: 'Orb of Storms',
        role: 'Sinergia Rayo (4L)',
        weaponSet: 'set1',
        minLevel: 14,
        supports: [
          { id: 'a6-oos-oa2', name: 'Overabundance II' },
          { id: 'a6-oos-unleash', name: 'Unleash' },
          { id: 'a6-oos-cc', name: 'Considered Casting' },
          { id: 'a6-oos-eff2', name: 'Efficiency II', legacyName: 'Inspiration II', badge: 'NUEVA' },
        ],
      },
      {
        id: 'a6-firestorm',
        name: 'Firestorm',
        role: 'Nuke de Jefes / Raros',
        weaponSet: 'set1',
        minLevel: 41,
        supports: [
          { id: 'a6-fs-rt', name: 'Rising Tempest' },
          { id: 'a6-fs-cd', name: 'Controlled Destruction' },
          { id: 'a6-fs-cc', name: 'Considered Casting' },
          { id: 'a6-fs-del', name: 'Deliberation' },
        ],
      },
      {
        id: 'a6-flamewall',
        name: 'Flame Wall',
        role: 'Potenciador de fuego',
        weaponSet: 'set1',
        supports: [
          { id: 'a6-fw-pd2', name: 'Prolonged Duration II', legacyName: 'Persistence II' },
          { id: 'a6-fw-rc2', name: 'Rapid Casting II', legacyName: 'Arcane Tempo II' },
        ],
      },
      {
        id: 'a6-manatempest',
        name: 'Mana Tempest',
        role: 'Burst de jefes',
        weaponSet: 'set1',
        minLevel: 22,
        supports: [
          { id: 'a6-mt-eff2', name: 'Efficiency II', legacyName: 'Inspiration II' },
          { id: 'a6-mt-mob', name: 'Mobility' },
        ],
      },
      {
        id: 'a6-frostbomb',
        name: 'Frost Bomb',
        role: 'Exposure elemental',
        weaponSet: 'set2',
        supports: [
          { id: 'a6-fb-rc2', name: 'Rapid Casting II', legacyName: 'Arcane Tempo II' },
          { id: 'a6-fb-sa', name: 'Strip Away' },
        ],
      },
      {
        id: 'a6-ew',
        name: 'Elemental Weakness',
        role: 'Maldición para jefes',
        weaponSet: 'set2',
        minLevel: 22,
        supports: [
          { id: 'a6-ew-fc', name: 'Focused Curse' },
          { id: 'a6-ew-exp', name: 'Expanse' },
        ],
      },
      {
        id: 'a6-manaremnants',
        name: 'Mana Remnants',
        role: 'Sustain de Mana',
        weaponSet: 'spirit',
        spiritCost: 30,
        minLevel: 10,
        supports: [
          { id: 'a6-mr-hr2', name: 'Harmonic Remnants II', legacyName: 'Dissipate II' },
          { id: 'a6-mr-rp', name: 'Remnant Potency', legacyName: 'Interlude', badge: 'NUEVA' },
        ],
      },
      {
        id: 'a6-siphon',
        name: 'Siphon Elements',
        role: 'Infusiones elementales',
        weaponSet: 'spirit',
        spiritCost: 30,
        extraSpiritNote: '+10 Spirit con Clarity I',
        minLevel: 26,
        badge: 'NUEVA',
        supports: [
          { id: 'a6-se-hr2', name: 'Harmonic Remnants II', legacyName: 'Dissipate II' },
          { id: 'a6-se-cl1', name: 'Clarity I', badge: 'NUEVA' },
        ],
      },
      {
        id: 'a6-arcticarmour',
        name: 'Arctic Armour',
        role: 'Defensa Física / Fuego',
        weaponSet: 'spirit',
        spiritCost: 30,
        minLevel: 10,
        supports: [],
      },
      {
        id: 'a6-freezingshards',
        name: 'Freezing Shards',
        role: 'Implícito Gelid Staff',
        weaponSet: 'staff',
        supports: [],
      },
    ],
    gearPriorities: [
      {
        slot: 'Arma Principal (Weapon Set 1)',
        exampleBase: 'Gelid Staff',
        priorities: ['+3/+4 Level of all Spell Skills', 'Spell Damage + Extra Fire Damage', 'Cast Speed + maximum Mana'],
      },
      {
        slot: 'Arma Secundaria (Weapon Set 2)',
        exampleBase: 'Chiming Staff',
        priorities: ['Ten ya un Chiming Staff listo para Weapon Set 2 al entrar en Endgame', 'Cast Speed + Spell Damage + +Spell Skills'],
      },
      {
        slot: 'Pechera',
        exampleBase: 'Elementalist Robe',
        priorities: ['+38+ Spirit (indispensable para los 3 bufos + Clarity I)', 'maximum Life + Energy Shield', 'Stun Threshold'],
      },
      {
        slot: 'Casco, Guantes y Botas',
        exampleBase: 'Jungle Tiara · Pauascale Gloves · Dunerunner Sandals',
        priorities: ['75% en todas las resistencias elementales', 'Movement Speed 25% en botas', 'Ultimate Life Flask y Ultimate Mana Flask (Nv. 60)'],
      },
      {
        slot: 'Amuleto, Anillos y Charms',
        exampleBase: 'Bloodstone Amulet · Ruby Ring · Thawing/Stone Charm',
        priorities: ['Resistencias + Mana + Cast Speed', 'Empieza a ahorrar divines/exalts para Call of the Brotherhood'],
      },
    ],
    runes: [
      {
        name: 'Storm Rune / Glacial Rune / Desert Rune',
        where: 'Armadura',
        reason: 'Ajusta el cap de 75% de resistencias tras completar todos los actos antes de entrar a Waystones.',
        priority: 'principal',
      },
      {
        name: 'Iron Rune',
        where: 'Pechera / Casco',
        reason: 'Refuerza Energy Shield en bases buenas de nivel 55–60.',
        priority: 'alternativa',
      },
    ],
    uniques: [
      {
        name: 'Birthright Buckle',
        slot: 'Cinturón',
        mandatory: false,
        reason: 'Opcional: muy útil en el cierre de campaña.',
      },
      {
        name: 'Glowswarm',
        slot: 'Anillo',
        mandatory: false,
        reason: 'Opcional: sustain excelente hasta cambiar a anillos de endgame.',
      },
    ],
    milestones: [
      'Completa la misión de Spirit de la recta final de campaña para alcanzar los 100 Spirit base (más el +Spirit de tu pechera).',
      'Activa Siphon Elements junto a Mana Remnants y Arctic Armour.',
      'Al nivel 60 actualiza tus frascos a Ultimate Life Flask y Ultimate Mana Flask.',
      'Al terminar Acto 6, cambia tu archivo en el Build Planner de Xbox a Endgame - Spark Swap.',
    ],
    vendorQuickCheck: [
      'Ultimate Life Flask y Ultimate Mana Flask (Nv. 60).',
      'Un Chiming Staff decente para equipar en Weapon Set 2 al entrar en Endgame.',
      'Revisa que tus 3 resistencias elementales estén al 75% para empezar mapas.',
    ],
  },
  {
    id: 'spark-swap',
    shortLabel: 'Spark Swap',
    title: 'Endgame · Spark Swap',
    subtitle: 'Vuelve Spark 5L + Chiming Staff en Weapon Set 2 para mapas',
    levelRange: 'Nv. 65+ (Mapas iniciales)',
    buildFileName: 'Endgame - Spark Swap - [1.0] SPARK COMET.build',
    passiveCount: 171,
    ascendancyNote: 'Asegura Shaper of Storms antes del siguiente paso (CoA Comet).',
    spiritSummary:
      '60 Spirit activos → Mana Remnants (30) + Siphon Elements (30). Sale Arctic Armour para dejar margen hacia CoA Comet (160 Spirit).',
    combos: {
      clear: {
        summary: 'Spark vuelve como rey del clear: llena toda la pantalla de proyectiles acelerados.',
        steps: [
          'Lanza Flame Wall + Orb of Storms al inicio del pack.',
          'Spammea Spark (con Projectile Acceleration I y Rapid Casting II) para barrer fuera de pantalla.',
          'Deja que Mana Remnants y Siphon Elements te mantengan lleno de Mana e Infusiones.',
        ],
      },
      singleTarget: {
        summary: 'Weapon Set 2 aplica Frost Bomb en cascada + maldición potenciada en 1 segundo.',
        steps: [
          'Lanza Elemental Weakness (4L en Set 2) y Frost Bomb con Spell Cascade (Set 2). Si quieres burst extra, pulsa Sigil of Power.',
          'Abre Mana Tempest + Orb of Storms + Flame Wall (vuelve a Set 1 automáticamente).',
          'Descarga Firestorm y spammea Spark dentro de Mana Tempest.',
        ],
      },
    },
    skills: [
      {
        id: 'ss-spark',
        name: 'Spark',
        role: 'Principal Clear & DPS (5L)',
        weaponSet: 'set1',
        badge: 'SWAP',
        note: 'Vuelve sustituyendo a Ember Fusillade. Usa un Greater Jeweller’s Orb para el 5º enlace.',
        supports: [
          { id: 'ss-sp-acc', name: 'Projectile Acceleration I', legacyName: 'Acceleration', badge: 'NUEVA' },
          { id: 'ss-sp-cd', name: 'Controlled Destruction' },
          { id: 'ss-sp-rc2', name: 'Rapid Casting II', legacyName: 'Arcane Tempo II' },
          { id: 'ss-sp-lm', name: 'Lightning Mastery', badge: 'NUEVA' },
          { id: 'ss-sp-eff2', name: 'Efficiency II', legacyName: 'Inspiration II' },
        ],
      },
      {
        id: 'ss-oos',
        name: 'Orb of Storms',
        role: 'Sinergia Rayo (5L)',
        weaponSet: 'set1',
        minLevel: 14,
        supports: [
          { id: 'ss-oos-oa2', name: 'Overabundance II' },
          { id: 'ss-oos-unleash', name: 'Unleash' },
          { id: 'ss-oos-cc', name: 'Considered Casting' },
          { id: 'ss-oos-eff2', name: 'Efficiency II', legacyName: 'Inspiration II' },
          { id: 'ss-oos-lm', name: 'Lightning Mastery', badge: 'NUEVA' },
        ],
      },
      {
        id: 'ss-firestorm',
        name: 'Firestorm',
        role: 'Burst de Jefes',
        weaponSet: 'set1',
        minLevel: 41,
        supports: [
          { id: 'ss-fs-rt', name: 'Rising Tempest' },
          { id: 'ss-fs-cd', name: 'Controlled Destruction' },
          { id: 'ss-fs-cc', name: 'Considered Casting' },
          { id: 'ss-fs-del', name: 'Deliberation' },
        ],
      },
      {
        id: 'ss-flamewall',
        name: 'Flame Wall',
        role: 'Potenciador de Spark',
        weaponSet: 'set1',
        supports: [
          { id: 'ss-fw-pd2', name: 'Prolonged Duration II', legacyName: 'Persistence II' },
          { id: 'ss-fw-rc2', name: 'Rapid Casting II', legacyName: 'Arcane Tempo II' },
          { id: 'ss-fw-eff2', name: 'Efficiency II', legacyName: 'Inspiration II', badge: 'NUEVA' },
        ],
      },
      {
        id: 'ss-manatempest',
        name: 'Mana Tempest',
        role: 'Burst de jefes',
        weaponSet: 'set1',
        minLevel: 22,
        supports: [
          { id: 'ss-mt-eff2', name: 'Efficiency II', legacyName: 'Inspiration II' },
          { id: 'ss-mt-mob', name: 'Mobility' },
        ],
      },
      {
        id: 'ss-frostbomb',
        name: 'Frost Bomb',
        role: 'Exposure en área (Weapon Set 2)',
        weaponSet: 'set2',
        note: 'Configúrala en Weapon Set 2 (Chiming Staff).',
        supports: [
          { id: 'ss-fb-rc2', name: 'Rapid Casting II', legacyName: 'Arcane Tempo II' },
          { id: 'ss-fb-sa', name: 'Strip Away' },
          { id: 'ss-fb-sc', name: 'Spell Cascade', badge: 'NUEVA' },
        ],
      },
      {
        id: 'ss-ew',
        name: 'Elemental Weakness',
        role: 'Maldición 4L (Weapon Set 2)',
        weaponSet: 'set2',
        minLevel: 22,
        note: 'Configúrala en Weapon Set 2 (Chiming Staff).',
        supports: [
          { id: 'ss-ew-fc', name: 'Focused Curse' },
          { id: 'ss-ew-exp', name: 'Expanse' },
          { id: 'ss-ew-pd2', name: 'Prolonged Duration II', legacyName: 'Persistence II', badge: 'NUEVA' },
          { id: 'ss-ew-hc', name: 'Heightened Curse', badge: 'NUEVA' },
        ],
      },
      {
        id: 'ss-manaremnants',
        name: 'Mana Remnants',
        role: 'Sustain de Mana',
        weaponSet: 'spirit',
        spiritCost: 30,
        minLevel: 10,
        supports: [
          { id: 'ss-mr-hr2', name: 'Harmonic Remnants II', legacyName: 'Dissipate II' },
          { id: 'ss-mr-rp', name: 'Remnant Potency', legacyName: 'Interlude' },
        ],
      },
      {
        id: 'ss-siphon',
        name: 'Siphon Elements',
        role: 'Infusiones elementales',
        weaponSet: 'spirit',
        spiritCost: 30,
        minLevel: 26,
        supports: [
          { id: 'ss-se-hr2', name: 'Harmonic Remnants II', legacyName: 'Dissipate II' },
        ],
      },
    ],
    gearPriorities: [
      {
        slot: 'Weapon Set 1 (Principal)',
        exampleBase: 'Gelid Staff (luego Sanctified Staff)',
        priorities: [
          '+3/+4 Level of all Spell Skills',
          'increased Spell Damage + Gain % Extra Fire/Cold Damage',
          'Cast Speed + maximum Mana + Intelligence',
        ],
      },
      {
        slot: 'Weapon Set 2 (Utilidad)',
        exampleBase: 'Chiming Staff',
        priorities: [
          'Implícito Sigil of Power',
          '+3/+4 Level of all Spell Skills + Cast Speed + Spell Damage',
        ],
        vendorTip: 'Asigna Frost Bomb, Elemental Weakness y Sigil of Power solo al Weapon Set 2.',
      },
      {
        slot: 'Pechera',
        exampleBase: 'Elementalist Robe (Alto ES + Spirit)',
        priorities: ['+38 a +50+ Spirit (imprescindible para el salto a CoA Comet)', 'Alto Energy Shield + Life', 'Resistencias'],
      },
      {
        slot: 'Casco, Guantes y Botas',
        exampleBase: 'Jungle Tiara · Pauascale Gloves · Dunerunner Sandals',
        priorities: [
          '75% Resistencias elementales (+ empieza a sumar Chaos Resistance o Energy Shield alto)',
          'Movement Speed 25–30% en botas',
          'Mana per enemy killed + Energy Shield en guantes',
        ],
      },
      {
        slot: 'Amuleto, Anillos, Cinturón y Charms',
        exampleBase: 'Bloodstone/Solar Amulet · Ruby Ring · Thawing + Stone Charm',
        priorities: [
          'Busca un Solar Amulet con +Spirit y +2/+3 Spell Skills para CoA Comet',
          'Cast Speed + maximum Mana + Resistencias en anillo raro',
          'Thawing Charm (con +% max charges) + Stone Charm',
        ],
      },
    ],
    runes: [
      {
        name: 'Desert Rune',
        where: 'Arma principal',
        reason: 'Prepara una fuente de Extra Fire Damage para cuando cambies a CoA Comet.',
        priority: 'principal',
      },
      {
        name: 'Storm Rune / Glacial Rune',
        where: 'Armadura',
        reason: 'Mantén 75% de resistencias elementales en mapas amarillos y rojos.',
        priority: 'alternativa',
      },
      {
        name: 'Iron Rune',
        where: 'Casco / Pechera / Botas',
        reason: 'Sube tu Energy Shield global para acercarte al umbral seguro de Chaos Inoculation.',
        priority: 'alternativa',
      },
    ],
    uniques: [
      {
        name: 'Call of the Brotherhood',
        slot: 'Anillo (objetivo de compra)',
        mandatory: false,
        reason: 'Aún opcional en Spark Swap, pero es tu compra prioritaria #1 antes de saltar a CoA Comet.',
      },
      {
        name: 'Birthright Buckle',
        slot: 'Cinturón',
        mandatory: false,
        reason: 'Opcional mientras farmas mapas tempranos.',
      },
      {
        name: 'Glowswarm',
        slot: 'Anillo',
        mandatory: false,
        reason: 'Opcional hasta sustituirlo por Call of the Brotherhood + anillo raro de Endgame.',
      },
    ],
    milestones: [
      'Cambia de Ember Fusillade a Spark 5L (Projectile Acceleration I + Controlled Destruction + Rapid Casting II + Lightning Mastery + Efficiency II).',
      'Activa el doble bastón: Gelid Staff en Weapon Set 1 y Chiming Staff en Weapon Set 2 (Frost Bomb con Spell Cascade + Elemental Weakness 4L).',
      'Farmea mapas cómodamente con Spark Swap mientras completas los 5 puntos del Semáforo CoA Comet.',
      'NO hagas el cambio a CoA Comet hasta tener el Semáforo en verde (5/5).',
    ],
    vendorQuickCheck: [
      'Prioridad de trade/loot #1: anillo Call of the Brotherhood.',
      'Prioridad #2: Solar Amulet (+Spirit) con +Level of all Spell Skills y Pechera con +Spirit + Energy Shield.',
      'Prioridad #3: Sanctified Staff (Nv. 58+) con +4 Spell Skills, More/Increased Spell Damage, Cast Speed y Mana Regen/on Kill.',
    ],
  },
  {
    id: 'coa-comet',
    shortLabel: 'CoA Comet',
    title: 'Endgame · CoA Comet (Forma Final)',
    subtitle: 'Cast on Elemental Ailment + Comet automático + Call of the Brotherhood',
    levelRange: 'Nv. 65+ (Endgame Completo)',
    buildFileName: 'Endgame - CoA Comet - [1.0] SPARK COMET.build',
    passiveCount: 187,
    ascendancyNote: 'Shaper of Storms OBLIGATORIO (para aplicar Shock pese a convertir a Frío con Call of the Brotherhood).',
    spiritSummary:
      '160 Spirit obligatorios → Cast on Elemental Ailment (100) + Mana Remnants (30) + Siphon Elements (30).',
    combos: {
      clear: {
        summary: 'Spark congela, electrocuta y quema toda la pantalla: Comet cae automáticamente del cielo.',
        steps: [
          'Lanza Orb of Storms (genera Arcane Surge y remata sinergias) al entrar en packs grandes.',
          'Spammea Spark (con Vilenta’s Propulsion y Freeze): al congelar/electrocutar/quemar, Cast on Elemental Ailment dispara Comet automáticamente.',
          'Recoge los Remnants para mantener Mana e Infusiones al máximo.',
        ],
      },
      singleTarget: {
        summary: 'Weapon Set 2 deja Cursed Ground + Frost Bomb y Set 1 desata lluvia de Comets y Firestorm.',
        steps: [
          'Aplica Elemental Weakness (ahora con Cursed Ground en Set 2) y Frost Bomb (Spell Cascade + Strip Away en Set 2).',
          'Abre Mana Tempest + Orb of Storms (Set 1, con Consecrate de tu Sanctified Staff si necesitas suelo consagrado).',
          'Lanza Firestorm y spammea Spark dentro de Mana Tempest para encadenar triggers de Comet.',
        ],
      },
    },
    skills: [
      {
        id: 'coa-trigger',
        name: 'Cast on Elemental Ailment',
        role: 'Motor Trigger (100 Spirit · Nv. 58+)',
        weaponSet: 'spirit',
        spiritCost: 100,
        minLevel: 58,
        badge: 'CORE',
        note: 'Dispara Comet automáticamente al aplicar Freeze, Shock e Ignite.',
        supports: [
          { id: 'coa-comet', name: 'Comet', minLevel: 41, isTriggeredSkill: true, badge: 'NUEVA' },
          { id: 'coa-cd', name: 'Controlled Destruction' },
          { id: 'coa-eff2', name: 'Efficiency II', legacyName: 'Inspiration II' },
          { id: 'coa-ef', name: 'Elemental Focus', badge: 'NUEVA' },
          { id: 'coa-imp2', name: 'Impetus II', badge: 'NUEVA' },
        ],
      },
      {
        id: 'coa-spark',
        name: 'Spark',
        role: 'Generador de Estados y Clear (5L)',
        weaponSet: 'set1',
        badge: 'CORE',
        note: 'Vilenta’s Propulsion hace que tu Cast Speed escale también la velocidad de los proyectiles.',
        supports: [
          { id: 'coa-sp-cd', name: 'Controlled Destruction' },
          { id: 'coa-sp-lm', name: 'Lightning Mastery' },
          { id: 'coa-sp-vp', name: "Vilenta's Propulsion", minLevel: 65, badge: 'NUEVA' },
          { id: 'coa-sp-frz', name: 'Freeze', legacyName: 'Glaciation', badge: 'NUEVA' },
          { id: 'coa-sp-eff2', name: 'Efficiency II', legacyName: 'Inspiration II' },
        ],
      },
      {
        id: 'coa-oos',
        name: 'Orb of Storms',
        role: 'Arcane Surge + Sinergia (5L)',
        weaponSet: 'set1',
        minLevel: 14,
        supports: [
          { id: 'coa-oos-oa2', name: 'Overabundance II' },
          { id: 'coa-oos-unleash', name: 'Unleash' },
          { id: 'coa-oos-cc', name: 'Considered Casting' },
          { id: 'coa-oos-eff2', name: 'Efficiency II', legacyName: 'Inspiration II' },
          { id: 'coa-oos-as', name: 'Arcane Surge', badge: 'NUEVA' },
        ],
      },
      {
        id: 'coa-firestorm',
        name: 'Firestorm',
        role: 'Burst de Jefes',
        weaponSet: 'set1',
        minLevel: 41,
        supports: [
          { id: 'coa-fs-rt', name: 'Rising Tempest' },
          { id: 'coa-fs-cd', name: 'Controlled Destruction' },
          { id: 'coa-fs-cc', name: 'Considered Casting' },
          { id: 'coa-fs-del', name: 'Deliberation' },
        ],
      },
      {
        id: 'coa-manatempest',
        name: 'Mana Tempest',
        role: 'Burst de Jefes',
        weaponSet: 'set1',
        minLevel: 22,
        supports: [
          { id: 'coa-mt-eff2', name: 'Efficiency II', legacyName: 'Inspiration II' },
          { id: 'coa-mt-mob', name: 'Mobility' },
        ],
      },
      {
        id: 'coa-frostbomb',
        name: 'Frost Bomb',
        role: 'Exposure en área (Weapon Set 2)',
        weaponSet: 'set2',
        supports: [
          { id: 'coa-fb-rc2', name: 'Rapid Casting II', legacyName: 'Arcane Tempo II' },
          { id: 'coa-fb-sa', name: 'Strip Away' },
          { id: 'coa-fb-sc', name: 'Spell Cascade' },
        ],
      },
      {
        id: 'coa-ew',
        name: 'Elemental Weakness',
        role: 'Maldición 5L con Cursed Ground (Set 2)',
        weaponSet: 'set2',
        minLevel: 22,
        supports: [
          { id: 'coa-ew-fc', name: 'Focused Curse' },
          { id: 'coa-ew-exp', name: 'Expanse' },
          { id: 'coa-ew-pd2', name: 'Prolonged Duration II', legacyName: 'Persistence II' },
          { id: 'coa-ew-hc', name: 'Heightened Curse' },
          { id: 'coa-ew-cg', name: 'Cursed Ground', badge: 'NUEVA' },
        ],
      },
      {
        id: 'coa-manaremnants',
        name: 'Mana Remnants',
        role: 'Sustain de Mana',
        weaponSet: 'spirit',
        spiritCost: 30,
        minLevel: 10,
        supports: [
          { id: 'coa-mr-hr2', name: 'Harmonic Remnants II', legacyName: 'Dissipate II' },
          { id: 'coa-mr-rp', name: 'Remnant Potency', legacyName: 'Interlude' },
        ],
      },
      {
        id: 'coa-siphon',
        name: 'Siphon Elements',
        role: 'Infusiones elementales',
        weaponSet: 'spirit',
        spiritCost: 30,
        minLevel: 26,
        supports: [
          { id: 'coa-se-hr2', name: 'Harmonic Remnants II', legacyName: 'Dissipate II' },
        ],
      },
      {
        id: 'coa-consecrate',
        name: 'Consecrate',
        role: 'Implícito Sanctified Staff (Set 1)',
        weaponSet: 'staff',
        note: 'Viene en Sanctified Staff.',
        supports: [],
      },
      {
        id: 'coa-freezingshards',
        name: 'Freezing Shards',
        role: 'Opcional si aún usas Gelid Staff',
        weaponSet: 'staff',
        supports: [],
      },
    ],
    gearPriorities: [
      {
        slot: 'Weapon Set 1 (Principal)',
        exampleBase: 'Sanctified Staff (Nv. 58+)',
        priorities: [
          '+4+ Level of all Spell Skills',
          'more / increased Spell Damage + Gain % Extra Cold Damage',
          '35%+ Cast Speed + Mana Regen + Mana per enemy killed',
          'Inserta Desert Rune para asegurar Extra Fire Damage (Ignite)',
        ],
      },
      {
        slot: 'Weapon Set 2 (Utilidad)',
        exampleBase: 'Chiming Staff',
        priorities: [
          'Implícito Sigil of Power',
          '+4 Level of all Spell Skills + Spell Damage + Cast Speed + maximum Mana',
        ],
      },
      {
        slot: 'Anillo 1 (OBLIGATORIO) y Anillo 2',
        exampleBase: 'Call of the Brotherhood + Ruby/Breach Ring',
        priorities: [
          'Anillo 1: Call of the Brotherhood (obligatorio para convertir Rayo → Frío)',
          'Anillo 2: Cast Speed + maximum Mana + Intelligence/Strength + Resistencias',
        ],
      },
      {
        slot: 'Amuleto',
        exampleBase: 'Solar Amulet (+Spirit implícito)',
        priorities: [
          '+3 Level of all Spell Skills',
          '+Spirit suficiente para llegar a 160 total',
          'maximum Mana / Energy Shield / Skill Speed',
        ],
      },
      {
        slot: 'Pechera, Casco, Guantes, Botas y Cinturón',
        exampleBase: 'Elementalist Robe · Jungle Tiara · Pauascale Gloves · Dunerunner Sandals · Fine Belt',
        priorities: [
          'Pechera con +Spirit + alto Energy Shield',
          'Escala Energy Shield en todas las armaduras antes de activar Chaos Inoculation',
          '75% Resistencias elementales + Movement Speed 25–30% en botas',
        ],
      },
      {
        slot: 'Charms y Frascos',
        exampleBase: 'Thawing Charm · Stone Charm · The Black Cat',
        priorities: [
          'Thawing Charm (inmunidad Freeze) + Stone Charm (inmunidad Stun)',
          'The Black Cat (Charm único opcional contra Shock/Rayo)',
          'Ultimate Life Flask (o cambia al activar CI) + Ultimate Mana Flask',
        ],
      },
    ],
    runes: [
      {
        name: 'Desert Rune',
        where: 'Arma principal (Sanctified Staff)',
        reason: 'Clave para añadir Extra Fire Damage y garantizar Ignite junto a Freeze y Shock.',
        priority: 'obligatoria',
      },
      {
        name: 'Iron Rune',
        where: 'Pechera / Casco / Botas',
        reason: 'Maximiza tu Energy Shield antes y después de activar Chaos Inoculation.',
        priority: 'principal',
      },
      {
        name: 'Storm Rune / Glacial Rune',
        where: 'Armadura',
        reason: 'Cubre cualquier hueco de resistencia elemental tras equipar Call of the Brotherhood.',
        priority: 'alternativa',
      },
    ],
    uniques: [
      {
        name: 'Call of the Brotherhood',
        slot: 'Anillo',
        mandatory: true,
        reason: 'OBLIGATORIO: convierte tu daño de Rayo a Frío para congelar con Spark y disparar Cast on Elemental Ailment + Comet sin parar.',
      },
      {
        name: 'The Black Cat',
        slot: 'Charm (Grounding Charm)',
        mandatory: false,
        reason: 'Opcional defensivo: inmunidad a Shock y hace que el daño de Rayo enemigo sea Unlucky.',
      },
    ],
    milestones: [
      'Comprueba el Semáforo CoA Comet (5/5) antes de activar Cast on Elemental Ailment.',
      'Sale Flame Wall para hacer hueco a Cast on Elemental Ailment + Comet.',
      'Añade Vilenta’s Propulsion (Nv. 65+) y Freeze a Spark, y Cursed Ground a Elemental Weakness en Weapon Set 2.',
      'No actives Chaos Inoculation hasta sentirte cómodo con tu pool de Energy Shield en mapas.',
    ],
    vendorQuickCheck: [
      'Verifica 160+ Spirit totales en tu ficha antes de entrar al mapa.',
      'Comprueba que Spark aplica los 3 estados: Freeze (Call of the Brotherhood), Shock (Shaper of Storms) e Ignite (Desert Rune / Extra Fire).',
      'Busca mejoras progresivas de Energy Shield en casco, pechera y botas.',
    ],
  },
];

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

export interface QuestRewardTip {
  zone: string;
  source: string;
  reward: string;
  highlight?: boolean;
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
  questRewards: QuestRewardTip[];
  milestones: string[];
  pitfalls: string[];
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
      'Convierte el 100% de tu daño de Rayo a Frío para disparar Freeze/Chill de forma constante con Spark y cargar Cast on Elemental Ailment.',
  },
  {
    id: 'coa-shaper',
    title: 'Ascendencia Shaper of Storms asignada (3ª Ascendencia)',
    detail:
      'Imprescindible: garantiza que todo tu daño (incluido el convertido a Frío) siga aplicando Shock para multiplicar daño y energía de CoA.',
  },
  {
    id: 'coa-fire',
    title: 'Fuente de Extra Fire Damage activa (ej. Desert Rune en el arma)',
    detail:
      'Necesitas un mínimo de daño de Fuego en tus golpes (Desert Rune o prefijo del bastón) para aplicar Ignite y disparar los 3 estados elementales (Freeze + Shock + Ignite).',
  },
  {
    id: 'coa-spirit',
    title: '160 Spirit totales (pechera + Solar Amulet / Ventor’s Gamble)',
    detail:
      'Cast on Elemental Ailment reserva 100 Spirit + Mana Remnants (30) + Siphon Elements (30) = 160 Spirit totales (100 de campaña + 60 de equipo).',
  },
  {
    id: 'coa-es-ci',
    title: 'Pool sólido de Energy Shield antes de activar Chaos Inoculation',
    detail:
      'No actives Chaos Inoculation al mismo tiempo que CoA si tu casco y pechera aún tienen poco Energy Shield.',
    warning:
      '¡PELIGRO MORTAL CON CI!: al activar Chaos Inoculation, QUITA Heavy Buffer del árbol inmediatamente y revisa que tu Mana Flask NO tenga un mod que quite Vida al usarlo (te mataría al instante con 1 de Vida).',
  },
];

export const PHASES: PhaseData[] = [
  {
    id: 'act1',
    shortLabel: 'Acto 1',
    title: 'Acto 1 · Arranque Elemental',
    subtitle: 'Spark + Contagion + Flame Wall y preparación de Ember Fusillade',
    levelRange: 'Nv. 1–16',
    buildFileName: 'Act 1 - [1.0] SPARK COMET Stormweaver.build',
    passiveCount: 30,
    ascendancyNote: 'Aún sin ascendencia (Sorceress base). En Acto 2 elegirás Constant Gale.',
    spiritSummary: '30 Spirit al derrotar a The King in the Mists (Freythorn) → activa Mana Remnants.',
    combos: {
      clear: {
        summary: 'Empieza con Spark + Flame Wall (y Contagion al principio) hasta desbloquear Orb of Storms y Ember Fusillade.',
        steps: [
          'Lanza Flame Wall delante del grupo de enemigos.',
          'Dispara Spark (con Unleash) a través de Flame Wall para limpiar rápido.',
          'En cuanto desbloquees Orb of Storms (Nv. 14 / gema Tier 5), pasa Unleash de Spark a Orb of Storms y talla Ember Fusillade.',
        ],
      },
      singleTarget: {
        summary: 'Combina Exposure de Frost Bomb + Flame Wall + Orb of Storms contra jefes.',
        steps: [
          'Coloca Frost Bomb bajo el jefe (baja sus resistencias con Exposure) y lanza Contagion.',
          'Pon Flame Wall delante tuya y Orb of Storms (Nv. 14+) a tus pies.',
          'Spammea Spark (o carga Ember Fusillade desde Nv. 14). Si llevas Chiming Staff, suelta Sigil of Power.',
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
        note: 'Cuando consigas Orb of Storms (gema Tier 5), pásale Unleash.',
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
        weaponSet: 'set2',
        note: 'Súbela siempre de nivel para no perder Exposure.',
        supports: [
          { id: 'a1-fb-rc1', name: 'Rapid Casting I', legacyName: 'Arcane Tempo' },
        ],
      },
      {
        id: 'a1-contagion',
        name: 'Contagion',
        role: 'Apoyo temprano (sale en Acto 2)',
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
        note: 'Nunca le pongas Controlled Destruction: necesita críticos para Mana Remnants.',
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
        slot: 'Arma Principal (Bastón / Varita)',
        exampleBase: 'Chiming Staff / Bastón elemental',
        priorities: [
          '+1 a +3 Level of all Spell Skills',
          '% MORE / increased Spell Damage (en 1.0 los bastones tienen MORE Spell Damage)',
          'increased Cast Speed + Gain % Extra Elemental Damage',
        ],
        vendorTip: 'Revisa al vendedor cada vez que subas de nivel: su inventario se renueva en cada subida.',
      },
      {
        slot: 'Botas',
        exampleBase: 'Cualquier base con velocidad (o Luminous Pace)',
        priorities: ['Movement Speed (10%+ desde Acto 1)', 'maximum Life', 'Cold Resistance (clave para el jefe final del Acto 1)'],
      },
      {
        slot: 'Pechera y Casco',
        exampleBase: 'Elementalist Robe / Jungle Tiara',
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
        priorities: ['Thawing Charm (imprescindible contra el frío del Acto 1)', 'Stone Charm (evita stuns)', 'Frascos de Life y Mana al nivel de la zona'],
      },
    ],
    runes: [
      {
        name: 'Iron / Storm / Glacial / Desert Rune',
        where: 'Arma',
        reason: 'En campaña cualquiera de las 4 da buen daño extra (Iron: % Spell Damage; las elementales: Extra Damage).',
        priority: 'principal',
      },
      {
        name: 'Glacial Rune',
        where: 'Armadura (antes del jefe final de Acto 1)',
        reason: 'Sube Cold Resistance rápido para aguantar al Conde Geonor.',
        priority: 'principal',
      },
      {
        name: 'Storm / Desert Rune',
        where: 'Armadura',
        reason: 'Rellena Lightning o Fire Resistance según el hueco que te falte.',
        priority: 'alternativa',
      },
    ],
    uniques: [
      {
        name: 'Luminous Pace',
        slot: 'Botas',
        mandatory: false,
        reason: 'Opcional de leveo: 10% Movement Speed, Energy Shield e inicio de recarga de ES más rápido.',
      },
      {
        name: 'Goldrim / Wanderlust / Lifesprig',
        slot: 'Casco / Botas / Varita',
        mandatory: false,
        reason: 'Opcionales clásicos de leveo si te caen: no los compres caros ni te pongas muchos únicos a la vez.',
      },
      {
        name: 'Birthright Buckle / Glowswarm',
        slot: 'Cinturón / Anillo',
        mandatory: false,
        reason: 'Opcionales: frascos instantáneos con poca vida/mana y sustain extra de Mana.',
      },
    ],
    questRewards: [
      { zone: 'Clearfell', source: 'Beira of the Rotten Pack', reward: '+10% Cold Resistance permanente', highlight: true },
      { zone: 'Hunting Grounds', source: 'The Crowbell', reward: '+2 Weapon Set Passive Points' },
      { zone: 'Freythorn', source: 'The King in the Mists', reward: '+30 Spirit permanentes (¡activa Mana Remnants!)', highlight: true },
      { zone: 'Ogham Farmlands', source: "Una's Hut (Lute)", reward: '+2 Weapon Set Passive Points' },
      { zone: 'Ogham Manor', source: 'Candlemass', reward: '+20 Maximum Life permanente' },
    ],
    milestones: [
      'No te saltes Freythorn (The King in the Mists): te da tus primeros +30 Spirit para encender Mana Remnants.',
      'Al llegar a nivel 14 (gemas Tier 5), pasa Unleash de Spark a Orb of Storms y empieza a preparar Ember Fusillade.',
      'En 1.0 los bastones tienen prefijos de MORE Spell Damage (multiplicativo): no mires solo +Level of Spell Skills.',
    ],
    pitfalls: [
      'No pongas Controlled Destruction en Orb of Storms: necesita hacer críticos para activar Mana Remnants.',
      'No te pongas todos los únicos opcionales a la vez o te quedarás sin resistencias elementales.',
    ],
    vendorQuickCheck: [
      'Bastón/Varita: +Level of Spell Skills + MORE/increased Spell Damage + Cast Speed.',
      'Botas: Movement Speed (cómpralas aunque sean azules).',
      'Anillos: Sapphire Ring (Cold Res) antes del jefe final del Acto 1.',
    ],
  },
  {
    id: 'act2',
    shortLabel: 'Acto 2',
    title: 'Acto 2 · Cambio a Ember Fusillade',
    subtitle: 'Ember Fusillade + Orb of Storms + 1ª Ascendencia (Constant Gale)',
    levelRange: 'Nv. 16–32',
    buildFileName: 'Act 2 - [1.0] SPARK COMET Stormweaver.build',
    passiveCount: 63,
    ascendancyNote: '1ª Ascendencia (Trial of the Sekhemas): elige Constant Gale (Arcane Surge permanente = Mana + Cast Speed).',
    spiritSummary: '30 Spirit → Mana Remnants con Harmonic Remnants II.',
    combos: {
      clear: {
        summary: 'Combo real de campaña: suelta Orb of Storms y MANTÉN pulsado Ember Fusillade para que los orbes disparen mientras cargas.',
        steps: [
          'Pulsa Orb of Storms (suelta varios orbes de golpe gracias a Unleash).',
          'Mantén pulsado Ember Fusillade para cargar las brasas: los orbes dispararán rayos encadenados automáticamente mientras cargas.',
          'Suelta Ember Fusillade para lanzar la salva final (y pon Flame Wall en pasillos o packs grandes).',
        ],
      },
      singleTarget: {
        summary: 'Aplica debuffs en Set 2 y sal de Mana Tempest justo después de lanzarla.',
        steps: [
          'Lanza Frost Bomb (con Potent Exposure) y Elemental Weakness (Nv. 22+) en Weapon Set 2.',
          'Coloca Orb of Storms + Flame Wall y pulsa Mana Tempest (Nv. 22+) → da un paso FUERA del círculo para conservar el bufo sin vaciar tu Mana.',
          'Carga y suelta Ember Fusillade repetidamente.',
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
        note: 'Sustituye a Spark y Contagion. Usa aquí tu Lesser Jeweller’s Orb gratis del Acto 2.',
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
        note: 'Dispara rayos automáticamente mientras cargas Ember Fusillade.',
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
        note: 'Asígnala a Weapon Set 2 en el menú de gemas y súbela siempre de nivel.',
        supports: [
          { id: 'a2-fb-rc1', name: 'Rapid Casting I', legacyName: 'Arcane Tempo' },
          { id: 'a2-fb-pe', name: 'Potent Exposure', legacyName: 'Strip Away', badge: 'NUEVA' },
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
        weaponSet: 'set2',
        minLevel: 22,
        badge: 'NUEVA',
        note: 'Va en Weapon Set 2. Sal del círculo tras lanzarla para mantener el bufo sin drenar todo tu Mana.',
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
        slot: 'Arma Principal (Weapon Set 1)',
        exampleBase: 'Chiming Staff o Gelid Staff',
        priorities: [
          '+Level of all Spell Skills > Cast Speed > MORE/increased Spell Damage',
          'Gain % Extra Elemental Damage > Level of Fire/Lightning Skills > Mana Regen',
        ],
        vendorTip: 'Guarda cualquier Chiming Staff barato para Weapon Set 2 (no hace falta que sea caro).',
      },
      {
        slot: 'Pechera',
        exampleBase: 'Elementalist Robe',
        priorities: ['Energy Shield + maximum Life', '+Spirit (útil pronto para bufos extra)', 'Resistencias elementales'],
      },
      {
        slot: 'Casco y Guantes',
        exampleBase: 'Jungle Tiara / Pauascale Gloves',
        priorities: ['maximum Life + Energy Shield', 'Lightning & Fire Resistance (clave en Acto 2)', 'Mana per enemy killed en guantes'],
      },
      {
        slot: 'Botas',
        exampleBase: 'Botas con 15–20% MS (o Luminous Pace)',
        priorities: ['Movement Speed 15–20%', 'Life + Energy Shield + 2 Resistencias'],
      },
      {
        slot: 'Amuleto, Anillos y Charms',
        exampleBase: 'Ruby Ring · Thawing + Stone Charm',
        priorities: ['Cast Speed + maximum Mana + Mana Regen', 'All Elemental Resistances en amuleto', 'Mantén Thawing Charm y Stone Charm'],
      },
    ],
    runes: [
      {
        name: 'Storm Rune',
        where: 'Armadura (antes del jefe final de Acto 2)',
        reason: 'Sube Lightning Resistance para sobrevivir a Jamanra (jefe final del Acto 2).',
        priority: 'principal',
      },
      {
        name: 'Iron / Desert / Glacial Rune',
        where: 'Arma',
        reason: 'Aumenta Spell Damage (Iron) o añade daño elemental extra en tu bastón.',
        priority: 'principal',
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
        reason: 'Opcional: ayuda mucho a sostener el gasto de Mana.',
      },
    ],
    questRewards: [
      { zone: 'Keth', source: 'Kabala, Constrictor Queen', reward: '+2 Weapon Set Passive Points' },
      {
        zone: 'Valley of the Titans',
        source: 'Medallion Relic (Elección)',
        reward: 'ELIGE: 30% increased Charm Charges gained (+1 Charm Slot)',
        highlight: true,
      },
      { zone: 'Deshar', source: 'Final Letter (Shambrin)', reward: '+2 Weapon Set Passive Points' },
      { zone: 'Spires of Deshar', source: 'Sisters of Garukhan', reward: '+10% Lightning Resistance permanente', highlight: true },
      { zone: 'Buried Shrines', source: 'Primer encuentro de liga', reward: 'Lesser Jeweller’s Orb gratis → úsalo en Ember Fusillade', highlight: true },
    ],
    milestones: [
      'Al entrar en Acto 2, cambia Spark y Contagion por Ember Fusillade + Orb of Storms.',
      'Completa el Trial of the Sekhemas y asigna Constant Gale (1ª Ascendencia) para resolver gran parte del Mana.',
      'En Valley of the Titans elige 30% increased Charm Charges gained.',
      'Sube Lightning Resistance antes del jefe final del Acto 2 (Jamanra) usando Storm Runes o un Topaz Ring.',
    ],
    pitfalls: [
      'No te quedes parado dentro de Mana Tempest: lánzala y sal del círculo para quedarte con el bufo sin secar el Mana.',
      'No uses botones de combo de jefe (Elemental Weakness / Mana Tempest) contra packs normales: solo para jefes y raros duros.',
    ],
    vendorQuickCheck: [
      'Arma: +Spell Skills + MORE/increased Spell Damage + Cast Speed.',
      'Anillos: Topaz Ring (Lightning Res) para el jefe final del Acto 2.',
      'Guarda un Chiming Staff barato para Weapon Set 2.',
    ],
  },
  {
    id: 'act3',
    shortLabel: 'Acto 3',
    title: 'Acto 3 · Gelid Staff, Arctic Armour y 2ª Ascendencia',
    subtitle: 'Soportes Tier II, Storm’s Recollection y Weapon Set 2 con Chiming Staff',
    levelRange: 'Nv. 32–45',
    buildFileName: 'Act 3 - [1.0] SPARK COMET Stormweaver.build',
    passiveCount: 92,
    ascendancyNote: "2ª Ascendencia (Trial of Chaos): elige Storm's Recollection (Remnants reaparecen 1 vez y se recogen desde más lejos).",
    spiritSummary: '60 Spirit → Mana Remnants (30) + Arctic Armour (30). Consigue +30 Spirit derrotando a Ignagduk (The Azak Bog).',
    combos: {
      clear: {
        summary: 'Orb of Storms + Ember Fusillade (ya con Tier II) limpian sin frenar.',
        steps: [
          'Suelta Orb of Storms y mantén pulsado Ember Fusillade (Compressed Duration II + Swift Affliction II).',
          'Usa Freezing Shards (del Gelid Staff) si necesitas congelar enemigos cuerpo a cuerpo.',
          'Enciende Arctic Armour junto a Mana Remnants en cuanto mates a Ignagduk (+30 Spirit).',
        ],
      },
      singleTarget: {
        summary: 'Weapon Set 2 (Chiming Staff barato) lanza debuffs + Sigil of Power automáticamente.',
        steps: [
          'Pulsa Frost Bomb (Potent Exposure), Elemental Weakness y Sigil of Power (todos en Set 2).',
          'Lanza Mana Tempest (Set 2, ya con Efficiency I) y sal del círculo inmediatamente.',
          'Coloca Orb of Storms + Flame Wall y descarga Ember Fusillade (Set 1).',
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
        note: 'Usa aquí tu Lesser Jeweller’s Orb gratis de Sandswept Marsh.',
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
          { id: 'a3-fb-pe', name: 'Potent Exposure', legacyName: 'Strip Away' },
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
        weaponSet: 'set2',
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
          'MORE / increased Spell Damage + Gain % Extra Fire Damage',
          'Cast Speed + maximum Mana + Intelligence',
        ],
      },
      {
        slot: 'Arma Secundaria (Weapon Set 2)',
        exampleBase: 'Chiming Staff (barato)',
        priorities: [
          'Implícito Sigil of Power para jefes',
          'No gastes mucho: cualquier Chiming Staff barato cumple perfectamente',
        ],
        vendorTip: 'Asigna Frost Bomb, Elemental Weakness, Sigil of Power y Mana Tempest a Weapon Set 2 en Xbox: cambiará solo al pulsarlas.',
      },
      {
        slot: 'Botas',
        exampleBase: 'Dunerunner Sandals (Raras)',
        priorities: ['Movement Speed 20–25%', '+100+ maximum Life', 'Doble Resistencia (Fire/Cold) + Energy Shield'],
      },
      {
        slot: 'Pechera',
        exampleBase: 'Elementalist Robe',
        priorities: ['+30 a +40 Spirit', 'maximum Life + Energy Shield', 'Resistencias + Stun Threshold'],
      },
      {
        slot: 'Casco, Guantes, Joyería y Charms',
        exampleBase: 'Jungle Tiara · Pauascale Gloves · Bloodstone Amulet',
        priorities: [
          'Capear Fire/Cold/Lightning Resistance hacia 75%',
          'Mana per enemy killed en guantes + Cast Speed en anillos',
          'Thawing Charm + Stone Charm',
        ],
      },
    ],
    runes: [
      {
        name: 'Desert / Glacial / Storm Rune',
        where: 'Armadura',
        reason: 'Rellena la resistencia elemental más baja para llegar al 75%.',
        priority: 'principal',
      },
      {
        name: 'Iron Rune',
        where: 'Arma / Armadura',
        reason: 'Buen empujón de Spell Damage en bastón o Energy Shield si ya tienes resistencias cubiertas.',
        priority: 'alternativa',
      },
    ],
    uniques: [
      {
        name: 'Birthright Buckle',
        slot: 'Cinturón',
        mandatory: false,
        reason: 'Opcional: recuperación instantánea en momentos de peligro.',
      },
      {
        name: 'Glowswarm',
        slot: 'Anillo',
        mandatory: false,
        reason: 'Opcional: gran sustain de Mana.',
      },
    ],
    questRewards: [
      { zone: 'Sandswept Marsh', source: 'Orok Campsite (cesta)', reward: 'Lesser Jeweller’s Orb gratis → úsalo en Orb of Storms', highlight: true },
      { zone: 'Jungle Ruins', source: 'Mighty Silverfist', reward: '+2 Weapon Set Passive Points' },
      {
        zone: 'The Venom Crypts',
        source: 'Venom Draught (Elección)',
        reward: 'ELIGE: 25% increased Mana Regeneration Rate',
        highlight: true,
      },
      { zone: "Jiquani's Machinarium", source: 'Blackjaw, the Remnant', reward: '+10% Fire Resistance permanente', highlight: true },
      { zone: 'The Azak Bog', source: 'Ignagduk, the Bog Witch', reward: '+30 Spirit permanentes (60 Spirit total → activa Arctic Armour)', highlight: true },
      { zone: 'The Molten Vault / Aggorat', source: 'Mektul / Blood Sacrifice', reward: 'Reforging Bench + 2 Weapon Set Passive Points' },
    ],
    milestones: [
      'Derrota a Ignagduk (The Azak Bog) para sumar +30 Spirit (60 total) y activar Arctic Armour.',
      'En The Venom Crypts elige SIN DUDAR: 25% increased Mana Regeneration Rate.',
      'Haz Trial of Chaos para desbloquear Storm’s Recollection (2ª Ascendencia).',
      'Equipa un Chiming Staff barato en Weapon Set 2 y actualiza tus soportes clave a Tier II.',
    ],
    pitfalls: [
      'No compres un Chiming Staff caro para Weapon Set 2: solo es para debuffs y Sigil of Power.',
      'Asegúrate de subir el nivel de Frost Bomb para que siga aplicando buena Exposure.',
    ],
    vendorQuickCheck: [
      'Gelid Staff: +3 Spell Skills + MORE/increased Spell Damage + Cast Speed.',
      'Chiming Staff barato para Weapon Set 2.',
      'Botas raras: 20%+ Movement Speed + Life + 2 Resistencias.',
    ],
  },
  {
    id: 'act4',
    shortLabel: 'Acto 4',
    title: 'Acto 4 · Optimización Tier II y Recompensas Clave',
    subtitle: 'Más velocidad de casteo, Mobility y Greater Jeweller’s Orb gratis',
    levelRange: 'Nv. 45–52',
    buildFileName: 'Act 4 - [1.0] SPARK COMET Stormweaver.build',
    passiveCount: 117,
    ascendancyNote: "Mantén Constant Gale + Storm's Recollection activos.",
    spiritSummary: '60 Spirit → Mana Remnants (30) + Arctic Armour (30).',
    combos: {
      clear: {
        summary: 'Más Orbs activos con Overabundance II y casteos mucho más ágiles.',
        steps: [
          'Lanza Orb of Storms (Overabundance II) y mantén pulsado Ember Fusillade.',
          'Usa Flame Wall (Rapid Casting II) en pasillos largos.',
          'Recoge los Remnants dobles de Storm’s Recollection.',
        ],
      },
      singleTarget: {
        summary: 'Mobility en Mana Tempest te deja reposicionarte mucho más cómodo en jefes.',
        steps: [
          'Aplica Elemental Weakness + Frost Bomb (Rapid Casting II + Potent Exposure) + Sigil of Power en Set 2.',
          'Pulsa Mana Tempest (Efficiency II + Mobility) y sal rápido del círculo.',
          'Despliega Flame Wall + Orb of Storms y castea Ember Fusillade.',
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
        note: 'Usa aquí tu Greater Jeweller’s Orb gratis de Ngakanu para preparar el 5L.',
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
          { id: 'a4-fb-pe', name: 'Potent Exposure', legacyName: 'Strip Away' },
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
        weaponSet: 'set2',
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
          'MORE / increased Spell Damage + Gain % Extra Elemental Damage',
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
        priorities: ['All Elemental Resistances + Spell Damage en amuleto', 'Cast Speed + Mana + Strength/Intelligence para requisitos de gemas'],
      },
    ],
    runes: [
      {
        name: 'Desert / Storm / Glacial Rune',
        where: 'Armadura',
        reason: 'Mantén 75% en las tres resistencias elementales conforme sube la penalización de actos.',
        priority: 'principal',
      },
      {
        name: 'Iron Rune',
        where: 'Pechera / Casco',
        reason: 'Refuerza tu Energy Shield si ya tienes las resistencias cubiertas.',
        priority: 'alternativa',
      },
    ],
    uniques: [
      {
        name: 'Birthright Buckle',
        slot: 'Cinturón',
        mandatory: false,
        reason: 'Opcional: excelente cinturón defensivo en campaña media/alta.',
      },
      {
        name: 'Glowswarm',
        slot: 'Anillo',
        mandatory: false,
        reason: 'Opcional: sustain muy cómodo.',
      },
    ],
    questRewards: [
      { zone: "Journey's End", source: 'Captain Hartlin', reward: '+2 Weapon Set Passive Points + Skill Gem Nv. 13' },
      { zone: 'Eye of Hinekora', source: "Navali's Rest", reward: '+5% increased Maximum Mana permanente', highlight: true },
      {
        zone: 'Halls of the Dead',
        source: 'Tattoos (Tawhoa / Tasalio / Ngamahu) + Yama',
        reward: 'ELIGE las 3 Resistencias (+5% Lightning, Cold y Fire) + 2 Passive Points',
        highlight: true,
      },
      {
        zone: 'Abandoned Prison',
        source: 'Goddess of Justice (Elección)',
        reward: 'ELIGE: 30% increased Mana Recovery from Flasks',
        highlight: true,
      },
      {
        zone: 'Misión Shark Fin',
        source: 'Recompensa de elección',
        reward: "ELIGE: Kaom's Lesson (+30% Armour, Evasion y Energy Shield)",
        highlight: true,
      },
      { zone: 'Ngakanu', source: 'Primer encuentro de liga', reward: 'Greater Jeweller’s Orb gratis → úsalo en Orb of Storms', highlight: true },
    ],
    milestones: [
      'Coge los 3 tatuajes de resistencia elemental en Halls of the Dead (+5% a cada una) y Kaom’s Lesson (+30% defensas).',
      'En Abandoned Prison elige 30% increased Mana Recovery from Flasks.',
      'Actualiza Overabundance II en Orb of Storms y añade Mobility + Efficiency II a Mana Tempest.',
    ],
    pitfalls: [
      'Revisa tus atributos (Str 15 / Dex 15 / Int 45) si alguna gema Tier II no te deja equiparla.',
      'No olvides renovar tus frascos de vida y mana al nivel del acto.',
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
    title: 'Acto 5 · Firestorm (Boss Killer) y +40 Spirit',
    subtitle: 'Desbloqueo de Firestorm 4L y 100 Spirit totales de campaña',
    levelRange: 'Nv. 52–58',
    buildFileName: 'Act 5 - [1.0] SPARK COMET Stormweaver.build',
    passiveCount: 125,
    ascendancyNote: 'Aprovecha la rotación de 3 elementos (Frío + Rayo + Fuego) para activar Rising Tempest.',
    spiritSummary: '¡Llegas a 100 Spirit base al completar Blighted Crypt (+40 Spirit)! De momento mantienes Mana Remnants (30) + Arctic Armour (30).',
    combos: {
      clear: {
        summary: 'Ember Fusillade + Orb of Storms siguen barriendo; reserva Firestorm para raros duros.',
        steps: [
          'Suelta Orb of Storms y carga/dispara Ember Fusillade.',
          'Ante enemigos raros resistentes, deja caer Firestorm encima.',
          'Mantén Flame Wall en pasillos estrechos.',
        ],
      },
      singleTarget: {
        summary: 'Pre-castea durante la entrada del jefe y activa los 3 elementos para Rising Tempest.',
        steps: [
          'En Weapon Set 2: lanza Frost Bomb (Frío) + Elemental Weakness + Sigil of Power.',
          'Pulsa Mana Tempest (Set 2) y da un paso fuera inmediatamente.',
          'En Weapon Set 1: pon Orb of Storms (Rayo), deja caer Firestorm (Fuego con Rising Tempest al máximo) y rellena con Ember Fusillade.',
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
          { id: 'a5-fb-pe', name: 'Potent Exposure', legacyName: 'Strip Away' },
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
        weaponSet: 'set2',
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
        priorities: ['+3/+4 Level of all Spell Skills', 'MORE/increased Spell Damage + Extra Fire/Cold Damage', 'Cast Speed + maximum Mana'],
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
        priorities: ['Cast Speed + Mana + Resistencias', 'Guarda cualquier Solar Amulet (+Spirit implícito) que te caiga para Endgame'],
      },
    ],
    runes: [
      {
        name: 'Desert / Storm / Glacial Rune',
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
    questRewards: [
      { zone: 'Den of Pleasure', source: 'Misión opcional', reward: '+2 Weapon Set Passive Points' },
      { zone: 'The Grand Arena', source: 'Thrax', reward: '+2 Weapon Set Passive Points' },
      {
        zone: 'Blighted Crypt',
        source: 'Source of the Blight',
        reward: '+40 Spirit permanentes (¡alcanzas los 100 Spirit de campaña!)',
        highlight: true,
      },
    ],
    milestones: [
      'No te saltes Blighted Crypt (+40 Spirit): completa los 100 Spirit gratuitos de campaña necesarios para Acto 6 y Endgame.',
      'Añade Firestorm (Nv. 41+) con sus 4 soportes para derretir jefes.',
      'Lanza Frost Bomb (Frío) y Orb of Storms (Rayo) antes de Firestorm (Fuego) para aprovechar Rising Tempest.',
    ],
    pitfalls: [
      'No olvides pre-castear Frost Bomb + Sigil of Power + Firestorm mientras los jefes terminan su animación de entrada.',
    ],
    vendorQuickCheck: [
      'Guarda Solar Amulets (implícito +Spirit) y bases de Sanctified Staff (Nv. 58+).',
      'Prepárate para actualizar a Ultimate Life/Mana Flask al nivel 60.',
      'Prioriza Life + Resistencias al 75% en cualquier pieza rezagada.',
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
    ascendancyNote: 'Prepara tu 3ª Ascendencia (Shaper of Storms) al cerrar la campaña o entrar en mapas.',
    spiritSummary:
      '90–100 Spirit → Mana Remnants (30) + Siphon Elements (30, +10 con Clarity I) + Arctic Armour (30). Si te faltan 10 Spirit, quita Clarity I temporalmente.',
    combos: {
      clear: {
        summary: 'Siphon Elements llena el suelo de Remnants de Infusión para potenciar tus hechizos continuamente.',
        steps: [
          'Lanza Orb of Storms (ya 4L con Efficiency II) y mantén/suelta Ember Fusillade (Rapid Casting II).',
          'Recoge los Remnants de Mana Remnants + Siphon Elements (duplicados por Storm’s Recollection).',
          'Usa Firestorm en grupos grandes o raros.',
        ],
      },
      singleTarget: {
        summary: 'Combo completo de campaña final antes de cambiar a Spark Swap en Endgame.',
        steps: [
          'Set 2: aplica Frost Bomb + Elemental Weakness + Sigil of Power.',
          'Set 2: lanza Mana Tempest y sal rápido del círculo.',
          'Set 1: coloca Orb of Storms + Flame Wall, suelta Firestorm y spammea Ember Fusillade.',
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
        weaponSet: 'set2',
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
          { id: 'a6-fb-pe', name: 'Potent Exposure', legacyName: 'Strip Away' },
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
        priorities: ['+3/+4 Level of all Spell Skills', 'MORE/increased Spell Damage + Extra Fire Damage', 'Cast Speed + maximum Mana'],
      },
      {
        slot: 'Arma Secundaria (Weapon Set 2)',
        exampleBase: 'Chiming Staff',
        priorities: ['Chiming Staff barato listo en Set 2 para Sigil of Power, Frost Bomb, Elemental Weakness y Mana Tempest'],
      },
      {
        slot: 'Pechera',
        exampleBase: 'Elementalist Robe',
        priorities: ['+38+ Spirit (indispensable para ir preparando Endgame)', 'maximum Life + Energy Shield', 'Stun Threshold'],
      },
      {
        slot: 'Casco, Guantes y Botas',
        exampleBase: 'Jungle Tiara · Pauascale Gloves · Dunerunner Sandals',
        priorities: ['75% en todas las resistencias elementales', 'Movement Speed 25% en botas', 'Ultimate Life Flask y Ultimate Mana Flask (Nv. 60)'],
      },
      {
        slot: 'Amuleto, Anillos y Charms',
        exampleBase: 'Bloodstone Amulet · Ruby Ring · Thawing/Stone Charm',
        priorities: ['Resistencias + Mana + Cast Speed', 'Ahorra Exalted/Divine Orbs para Call of the Brotherhood'],
      },
    ],
    runes: [
      {
        name: 'Storm / Glacial / Desert Rune',
        where: 'Armadura',
        reason: 'Deja las 3 resistencias elementales al 75% antes de entrar en tus primeros Waystones (mapas).',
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
        reason: 'Opcional: sustain excelente hasta cambiar a anillos de Endgame.',
      },
    ],
    questRewards: [
      { zone: "Oriana's Dream", source: 'Church of the Fractured', reward: '+2 Weapon Set Passive Points', highlight: true },
    ],
    milestones: [
      'Activa Siphon Elements junto a Mana Remnants y Arctic Armour (90 Spirit sin Clarity I, 100 Spirit con Clarity I).',
      'Al nivel 60 actualiza tus frascos a Ultimate Life Flask y Ultimate Mana Flask.',
      'Al terminar Acto 6, cambia tu archivo en el Build Planner de Xbox a Endgame - Spark Swap.',
    ],
    pitfalls: [
      'Si no llegas a 100 Spirit todavía, quita Clarity I de Siphon Elements temporalmente (baja el coste a 90 Spirit).',
      'Verifica Str 25 / Dex 20 / Int 70 para todas las gemas del Acto 6.',
    ],
    vendorQuickCheck: [
      'Ultimate Life Flask y Ultimate Mana Flask (Nv. 60).',
      'Comprueba que tus 3 resistencias elementales estén al 75% para empezar mapas.',
      'Guarda cualquier Solar Amulet (+Spirit) o Sanctified Staff bueno.',
    ],
  },
  {
    id: 'spark-swap',
    shortLabel: 'Spark Swap',
    title: 'Endgame · Spark Swap',
    subtitle: 'Vuelve Spark 5L + Chiming Staff en Weapon Set 2 para farmear mapas',
    levelRange: 'Nv. 65+ (Mapas iniciales)',
    buildFileName: 'Endgame - Spark Swap - [1.0] SPARK COMET.build',
    passiveCount: 171,
    ascendancyNote: '3ª Ascendencia: consigue Shaper of Storms antes de dar el salto a CoA Comet.',
    spiritSummary:
      '60 Spirit activos → Mana Remnants (30) + Siphon Elements (30). Sale Arctic Armour para dejar margen hacia CoA Comet (160 Spirit).',
    combos: {
      clear: {
        summary: 'Spark vuelve como rey del clear: suelta Orb of Storms y llena la pantalla de chispas aceleradas.',
        steps: [
          'Lanza Orb of Storms al entrar en un pack (y Frost Bomb si quieres Cold Infusions para proyectiles extra de Spark).',
          'Mantén/pulsa Spark (5L con Projectile Acceleration I y Rapid Casting II) para barrer fuera de pantalla.',
          'No hace falta lanzar maldiciones ni Mana Tempest en packs normales.',
        ],
      },
      singleTarget: {
        summary: 'Weapon Set 2 aplica Frost Bomb (Spell Cascade) + Elemental Weakness 4L + Sigil of Power en 1 segundo.',
        steps: [
          'Set 2: lanza Frost Bomb (Spell Cascade), Elemental Weakness (4L) y Sigil of Power.',
          'Set 2: pulsa Mana Tempest y sal rápido del círculo para conservar el bufo.',
          'Set 1: coloca Orb of Storms + Flame Wall, suelta Firestorm y spammea Spark.',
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
        note: 'SIN Controlled Destruction para que pueda hacer críticos y generar Mana Remnants en jefes.',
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
        role: 'Burst de jefes (Weapon Set 2)',
        weaponSet: 'set2',
        minLevel: 22,
        note: 'Sal del círculo al instante tras lanzarla.',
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
          { id: 'ss-fb-pe', name: 'Potent Exposure', legacyName: 'Strip Away' },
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
          '+Level of all / Lightning Spell Skills',
          'MORE / increased Spell o Lightning Damage > Cast Speed',
          'Gain % Extra Elemental Damage > Mana Regen',
        ],
      },
      {
        slot: 'Weapon Set 2 (Utilidad)',
        exampleBase: 'Chiming Staff',
        priorities: [
          'Implícito Sigil of Power',
          '+Spell Skills + Cast Speed + Spell Damage (no hace falta gastar mucho aquí)',
        ],
        vendorTip: 'Asigna Frost Bomb, Elemental Weakness, Sigil of Power y Mana Tempest al Weapon Set 2.',
      },
      {
        slot: 'Pechera y Casco (prioridad Energy Shield)',
        exampleBase: 'Elementalist Robe · Jungle Tiara',
        priorities: ['+38 a +50+ Spirit en pechera (imprescindible para CoA Comet)', 'Alto Energy Shield + Life (pre-CI)', 'Resistencias elementales'],
      },
      {
        slot: 'Guantes y Botas',
        exampleBase: 'Pauascale Gloves · Dunerunner Sandals',
        priorities: ['Movement Speed 25–30% en botas', 'Mana per enemy killed + Energy Shield en guantes', '75% Resistencias'],
      },
      {
        slot: 'Amuleto, Anillos, Cinturón y Charms',
        exampleBase: 'Bloodstone/Solar Amulet · Ruby Ring · Thawing + Stone Charm',
        priorities: [
          'Anoint recomendado en amuleto: Conservative Casting (Mana), Efficient Killing (Mapas) o Empowering Infusions (Daño)',
          'Busca un Solar Amulet con +Spirit y +Spell Skills para CoA Comet',
          'Thawing Charm + Stone Charm (+ Grounding Charm)',
        ],
      },
    ],
    runes: [
      {
        name: 'Desert Rune',
        where: 'Arma principal',
        reason: 'Prepara una fuente barata de Extra Fire Damage para cuando cambies a CoA Comet.',
        priority: 'principal',
      },
      {
        name: 'Storm / Glacial Rune',
        where: 'Armadura',
        reason: 'Mantén 75% de resistencias elementales en mapas.',
        priority: 'alternativa',
      },
      {
        name: 'Iron Rune',
        where: 'Casco / Pechera / Botas',
        reason: 'Sube tu Energy Shield para acercarte al umbral seguro de Chaos Inoculation.',
        priority: 'alternativa',
      },
    ],
    uniques: [
      {
        name: 'Call of the Brotherhood',
        slot: 'Anillo (compra prioritaria #1)',
        mandatory: false,
        reason: 'Aún opcional en Spark Swap, pero es tu objetivo principal antes de saltar a CoA Comet.',
      },
      {
        name: 'Birthright Buckle / Glowswarm',
        slot: 'Cinturón / Anillo',
        mandatory: false,
        reason: 'Opcionales cómodos mientras farmeas mapas tempranos.',
      },
    ],
    questRewards: [
      { zone: 'Atlas / Mapas iniciales', source: 'Progresión Endgame', reward: 'Farmea currency en Spark Swap hasta tener los 5 puntos del Semáforo CoA', highlight: true },
      { zone: 'Anoint en Amuleto', source: 'Distilled Emotions', reward: 'Conservative Casting (Mana) o Efficient Killing (Mapas)' },
    ],
    milestones: [
      'Cambia de Ember Fusillade a Spark 5L (Projectile Acceleration I + Controlled Destruction + Rapid Casting II + Lightning Mastery + Efficiency II).',
      'Activa el doble bastón: Gelid Staff en Set 1 y Chiming Staff en Set 2 (Frost Bomb con Spell Cascade + Elemental Weakness 4L + Mana Tempest).',
      'Farmea mapas cómodamente con Spark Swap mientras completas el Semáforo CoA Comet (5/5).',
    ],
    pitfalls: [
      'NO hagas el cambio a CoA Comet antes de tener Call of the Brotherhood + Shaper of Storms + 160 Spirit + Extra Fire Damage.',
      'Mantén Orb of Storms SIN Controlled Destruction para que siga haciendo críticos a jefes.',
    ],
    vendorQuickCheck: [
      'Objetivo #1: anillo Call of the Brotherhood.',
      'Objetivo #2: Pechera con +Spirit + Energy Shield y/o Solar Amulet (+Spirit) con +Spell Skills.',
      'Objetivo #3: Sanctified Staff (Nv. 58+) con +4 Spell Skills, MORE Spell Damage, Cast Speed y Mana Regen.',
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
    ascendancyNote: '3ª Ascendencia: Shaper of Storms (OBLIGATORIO). 4ª Ascendencia: Strike Twice (doble Shock).',
    spiritSummary:
      '160 Spirit obligatorios → Cast on Elemental Ailment (100) + Mana Remnants (30) + Siphon Elements (30).',
    combos: {
      clear: {
        summary: 'Spark congela, electrocuta y quema toda la pantalla: Comet llueve del cielo automáticamente.',
        steps: [
          'Lanza Orb of Storms (genera Arcane Surge) al entrar en packs grandes.',
          'Spammea Spark (con Vilenta’s Propulsion y Freeze): al aplicar Freeze + Shock + Ignite, Cast on Elemental Ailment dispara Comet solo.',
          'Recoge los Remnants para mantener Mana e Infusiones al máximo.',
        ],
      },
      singleTarget: {
        summary: 'Weapon Set 2 deja Cursed Ground + Frost Bomb y Set 1 desata lluvia de Comets y Firestorm.',
        steps: [
          'Set 2: lanza Elemental Weakness (con Cursed Ground) + Frost Bomb (Spell Cascade) + Sigil of Power.',
          'Set 2: pulsa Mana Tempest y sal rápido del círculo para no drenar todo el Mana.',
          'Set 1: coloca Orb of Storms, suelta Firestorm y spammea Spark para encadenar triggers de Comet.',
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
        note: 'Dispara Comet automáticamente al aplicar Freeze, Shock e Ignite. Sube su nivel y calidad.',
        supports: [
          { id: 'coa-comet', name: 'Comet', minLevel: 41, isTriggeredSkill: true, badge: 'NUEVA' },
          { id: 'coa-cd', name: 'Controlled Destruction' },
          { id: 'coa-eff2', name: 'Efficiency II', legacyName: 'Inspiration II' },
          { id: 'coa-ef', name: 'Elemental Focus', badge: 'NUEVA' },
          { id: 'coa-be2', name: 'Boundless Energy II', legacyName: 'Impetus II', badge: 'NUEVA' },
        ],
      },
      {
        id: 'coa-spark',
        name: 'Spark',
        role: 'Generador de Estados y Clear (5L)',
        weaponSet: 'set1',
        badge: 'CORE',
        note: 'Usa Projectile Acceleration I hasta conseguir Vilenta’s Propulsion (Nv. 65+).',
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
        role: 'Burst de Jefes (Weapon Set 2)',
        weaponSet: 'set2',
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
          { id: 'coa-fb-pe', name: 'Potent Exposure', legacyName: 'Strip Away' },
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
          'MORE / increased Spell o Cold Damage (con Call of the Brotherhood, el daño de Rayo ya NO escala el daño convertido)',
          'Cast Speed + Gain Extra Fire Damage (o inserta Desert Rune) + Gain Extra Cold Damage + Mana Regen',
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
        exampleBase: 'Call of the Brotherhood + Ruby/Breach Ring (o Ventor’s Gamble)',
        priorities: [
          'Anillo 1: Call of the Brotherhood (100% Lightning → Cold)',
          'Anillo 2: Resistencias + Cast Speed + Mana Regen + Cold Damage (Ventor’s Gamble es top si cubre Resis + Spirit)',
        ],
      },
      {
        slot: 'Amuleto',
        exampleBase: 'Solar Amulet (+Spirit) · Anoint: Emboldened Avatar / Conservative Casting',
        priorities: [
          '+3 Level of all Spell Skills + Spirit suficiente para llegar a 160 total',
          'Cast Speed / Spell Damage / Energy Shield / Mana Regen',
          'Yoke of Suffering es alternativa ofensiva top si ya resuelves el Spirit en la pechera',
        ],
      },
      {
        slot: 'Pechera, Casco, Guantes, Botas y Cinturón',
        exampleBase: 'Elementalist Robe · Jungle Tiara · Pauascale Gloves · Dunerunner Sandals · Fine Belt',
        priorities: [
          'Pechera y Casco son tus mayores fuentes de Energy Shield antes de Chaos Inoculation',
          'Pechera con +Spirit + alto Energy Shield',
          '75% Resistencias elementales + Movement Speed 25–30% en botas + Cinturón raro para cuadrar resistencias',
        ],
      },
      {
        slot: 'Charms y Frascos',
        exampleBase: 'Thawing Charm · Stone Charm · The Black Cat',
        priorities: [
          'Thawing Charm + Stone Charm + The Black Cat (Grounding Charm único contra Rayo)',
          '¡REVISA TU MANA FLASK ANTES DE CI!: no puede tener mod de quitar Vida al usarlo',
        ],
      },
    ],
    runes: [
      {
        name: 'Desert Rune',
        where: 'Arma principal (Sanctified Staff)',
        reason: 'Muy recomendada si tu bastón no tiene Extra Fire Damage: habilita Ignite barato para disparar Cast on Elemental Ailment.',
        priority: 'obligatoria',
      },
      {
        name: 'Iron Rune',
        where: 'Pechera / Casco / Botas',
        reason: 'Maximiza tu Energy Shield antes y después de activar Chaos Inoculation.',
        priority: 'principal',
      },
      {
        name: 'Storm / Glacial Rune',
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
        reason: 'OBLIGATORIO: convierte 100% de Rayo a Frío para congelar con Spark y disparar Cast on Elemental Ailment + Comet sin parar.',
      },
      {
        name: 'The Black Cat',
        slot: 'Charm (Grounding Charm)',
        mandatory: false,
        reason: 'Opcional defensivo: inmunidad a Shock y hace que el daño de Rayo enemigo sea Unlucky.',
      },
      {
        name: 'Yoke of Suffering',
        slot: 'Amuleto',
        mandatory: false,
        reason: 'Opcional ofensivo muy fuerte si ya tienes los 160 Spirit resueltos sin Solar Amulet.',
      },
    ],
    questRewards: [
      { zone: '4ª Ascendencia', source: 'Stormweaver', reward: 'Strike Twice (permite 2 Shocks a la vez sobre jefes)', highlight: true },
      { zone: 'Anoint en Amuleto', source: 'Distilled Emotions', reward: 'Emboldened Avatar (más triggers CoA) o Conservative Casting (Mana)' },
    ],
    milestones: [
      'Comprueba el Semáforo CoA Comet (5/5) antes de activar Cast on Elemental Ailment.',
      'Sale Flame Wall para hacer hueco a Cast on Elemental Ailment + Comet.',
      'Al llevar Call of the Brotherhood, busca mods de Cold/Spell Damage en vez de Lightning Damage en el bastón.',
      'Si Comet salta lento: revisa que tengas Shaper of Storms, Extra Fire Damage (Desert Rune), Boundless Energy II y buena calidad/nivel en CoA.',
    ],
    pitfalls: [
      '¡PELIGRO MORTAL CI!: quita Heavy Buffer del árbol al activar Chaos Inoculation (deja pasar daño a través del ES y te mata con 1 de Vida).',
      '¡PELIGRO MORTAL CI!: revisa que tu Mana Flask NO tenga un modificador que reste Vida al beberlo (suicidio instantáneo).',
      'No cambies a Chaos Inoculation al mismo tiempo que CoA si aún no has mejorado el Energy Shield de tu pechera y casco.',
    ],
    vendorQuickCheck: [
      'Verifica 160+ Spirit totales en tu ficha antes de entrar al mapa.',
      'Comprueba que Spark aplica los 3 estados: Freeze (Call of the Brotherhood), Shock (Shaper of Storms) e Ignite (Desert Rune / Extra Fire).',
      'Mejora Energy Shield en Pechera y Casco antes de tocar Chaos Inoculation.',
    ],
  },
];

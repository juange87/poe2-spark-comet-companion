export interface GemHelpInfo {
  uncutType: 'Uncut Skill Gem' | 'Uncut Support Gem' | 'Uncut Spirit Gem' | 'Implícito de Bastón';
  summary: string;
}

export interface CurrencyGuideItem {
  name: string;
  tier: 'usa-libre' | 'usa-con-cabeza' | 'guarda-endgame' | 'cuidado';
  tierLabel: string;
  whatItDoes: string;
  whenToUse: string;
}

export interface GlossaryEntry {
  term: string;
  category: 'Combate' | 'Gemas' | 'Equipo' | 'Supervivencia' | 'Endgame';
  short: string;
}

export interface AscendancyStep {
  order: number;
  name: string;
  when: string;
  why: string;
}

export interface ControllerBinding {
  button: string;
  skill: string;
  note: string;
}

export interface LootDecisionRule {
  badge: string;
  tone: 'emerald' | 'sky' | 'slate';
  title: string;
  items: string[];
}

export interface GemUpgradePriority {
  rank: number;
  gems: string;
  reason: string;
}

export const LOOT_DECISION_RULES: LootDecisionRule[] = [
  {
    badge: 'RECOGE SIEMPRE',
    tone: 'emerald',
    title: 'Sin pensarlo (aunque no sea de tu clase)',
    items: [
      'Todas las Orbes (Currency), Runas y Uncut Gems (Skill / Support / Spirit).',
      'Objetos Naranjas (Únicos) — aunque no los uses, guárdalos en el alijo o véndelos.',
      'Anillos, Amuletos, Cinturones y Charms (ocupan poco espacio y te arreglan resistencias y Mana).',
      'CUALQUIER arma o armadura (¡aunque sea de Guerrero o Arquero!) que tenga huecos de runa (sockets) o % de Calidad ("Superior") → para romperla en la Salvage Bench.',
    ],
  },
  {
    badge: 'RECOGE Y MIRA',
    tone: 'sky',
    title: 'Posibles mejoras para tu Stormweaver',
    items: [
      'Bastones (Staff) y Varitas (Wand) + Focus que sean Azules (Magic) o Amarillos (Rare).',
      'Botas Azules o Amarillas (busca Movement Speed + Life + Resistencias).',
      'Cascos, Pecheras y Guantes de Energy Shield (o híbridos) Azules o Amarillos.',
      'Frascos de Life y Mana de un nivel superior al que llevas equipado.',
    ],
  },
  {
    badge: 'DEJA EN EL SUELO',
    tone: 'slate',
    title: 'Ignóralos para no llenar la mochila cada 2 minutos',
    items: [
      'Espadas, hachas, mazas, arcos, ballestas, lanzas y escudos de Armadura/Evasión SIN huecos de runa ni % de Calidad.',
      'Objetos Blancos (Normal) sin huecos ni calidad — única excepción: bases buenas de Chiming Staff, Gelid Staff, Sanctified Staff o Solar Amulet si quieres tirarles Orbes.',
      'Objetos Azules de otras clases que no tengan huecos ni calidad.',
    ],
  },
];

export const TOWN_ROUTINE_STEPS: { step: string; detail: string }[] = [
  {
    step: '1. Identifica todo gratis',
    detail: 'Habla con el NPC del campamento (The Hooded One / Doryani) y pulsa "Identify Items" para revelar todos los objetos de golpe sin gastar pergaminos.',
  },
  {
    step: '2. Compara en 3 segundos',
    detail: 'Mira solo tus piezas candidatas (Bastón, Botas, Pechera, Joyería). Si alguna mejora lo que llevas, equípala.',
  },
  {
    step: '3. Huecos y Calidad → Salvage Bench',
    detail: 'Rompe en la Salvage Bench todo lo sobrante que tenga huecos de runa o % Calidad para conseguir Artificer’s Shards (para abrir huecos en TU equipo).',
  },
  {
    step: '4. Amarillos malos → Disenchant o Vender',
    detail: 'Si necesitas Regal Shards haz Disenchant; si vas corto de Oro (para comprar a vendedores o reasignar pasivas), véndelos por Oro.',
  },
  {
    step: '5. Vacía al Alijo (Stash)',
    detail: 'Guarda Orbes, Runas, Uncut Gems sobrantes y Únicos en tu alijo y vuelve al mapa con la mochila limpia.',
  },
];

export const GEM_UPGRADE_PRIORITIES: GemUpgradePriority[] = [
  {
    rank: 1,
    gems: 'Tu habilidad principal (Spark en Acto 1/Endgame · Ember Fusillade en Actos 2–6)',
    reason: 'Es el 80% de tu daño al limpiar mapas. Súbela siempre primero.',
  },
  {
    rank: 2,
    gems: 'Orb of Storms',
    reason: 'Tu segundo mayor daño y motor de sinergia tanto en packs como en jefes.',
  },
  {
    rank: 3,
    gems: 'Frost Bomb',
    reason: '¡No la dejes a nivel bajo! Si se queda atrás respecto a la zona, su Exposure pierde efectividad.',
  },
  {
    rank: 4,
    gems: 'Firestorm (Acto 5+) y Comet / Cast on Elemental Ailment (Endgame)',
    reason: 'Tus nukes contra jefes; cada nivel aumenta mucho el daño de explosión.',
  },
  {
    rank: 5,
    gems: 'Flame Wall y Elemental Weakness (¡solo si te sobra Mana!)',
    reason: 'Subirlas aumenta el coste de Mana. Si ves que te secas rápido, déjalas unos niveles más bajas sin problema.',
  },
];

export const GEM_FAQ_TIPS: { title: string; body: string; highlight?: boolean }[] = [
  {
    title: '¿Por qué me salen gemas que la build NO usa (Ice Nova, Arc, Fireball...)?',
    body: 'El menú te enseña TODAS las habilidades de la Sorceress para que elijas libremente, pero tú NO tienes que tallarlas ni rellenar todos los huecos de tu barra. Ignora cualquier habilidad que no salga en la pestaña Gemas de tu fase.',
    highlight: true,
  },
  {
    title: '¡Me cae una Uncut Skill Gem de mayor nivel! ¿Tallo una nueva o subo una existente?',
    body: 'Regla simple: 1) Primero mira en la pestaña Gemas de tu fase si te falta alguna habilidad nueva que ya puedas desbloquear. 2) Si ya las tienes todas, NO talles habilidades al azar: selecciona "Subir nivel" (Upgrade) sobre tus gemas actuales siguiendo el orden de prioridad de abajo. 3) Si ya están todas al nivel máximo de esa gema, guárdala en tu Alijo (Stash) para más adelante.',
    highlight: true,
  },
  {
    title: '¡No encuentro una gema o soporte en el menú de Xbox!',
    body: 'Truco fundamental: 1) Contagion (Acto 1) NO está en Sorceress, está en Occult / Witch (pulsa "All Gems" / Todas las gemas). 2) En soportes, el juego activa por defecto el filtro "Recommended" y ESCONDE muchos soportes de nuestra build: desactiva Recomendados o entra en "All Supports" para ver la lista completa.',
    highlight: true,
  },
  {
    title: 'La guía pone 3 o 4 soportes, pero mi gema solo tiene 2 huecos',
    body: '¡Es totalmente normal! Todas las habilidades empiezan con 2 huecos de soporte (3L). Equipa los 2 primeros soportes de la lista (van por orden de importancia). Cuando consigas un Lesser Jeweller’s Orb abrirás el 3er hueco, y con un Greater Jeweller’s Orb el 4º.',
  },
  {
    title: '¿Qué hago si al subir una gema me falta Inteligencia / Fuerza / Destreza?',
    body: 'No pasa nada: deja la Uncut Gem guardada en el alijo o cambia 1 nodo pequeño del árbol de pasivas (o un anillo) al atributo que te falte. Nunca fuerces una subida si te va a dejar sin poder castear.',
  },
];

export const ASCENDANCY_ORDER: AscendancyStep[] = [
  {
    order: 1,
    name: 'Constant Gale',
    when: '1ª Ascendencia (Acto 2 · Trial of the Sekhemas)',
    why: 'Te da Arcane Surge permanente: regeneración de Mana constante y más Cast Speed durante toda la campaña.',
  },
  {
    order: 2,
    name: "Storm's Recollection",
    when: '2ª Ascendencia (Acto 3 · Trial of Chaos)',
    why: 'Los Remnants reaparecen una vez tras recogerlos y se absorben desde más lejos (sustain brutal con Mana Remnants).',
  },
  {
    order: 3,
    name: 'Shaper of Storms',
    when: '3ª Ascendencia (antes de cambiar a CoA Comet)',
    why: 'Todo tu daño puede aplicar Shock. Es OBLIGATORIO antes de equipar Call of the Brotherhood (que convierte tu rayo en frío).',
  },
  {
    order: 4,
    name: 'Strike Twice',
    when: '4ª Ascendencia (Endgame)',
    why: 'Permite aplicar dos Shocks a la vez sobre el mismo enemigo para multiplicar daño y energía en jefes.',
  },
];

export const XBOX_CONTROLLER_LAYOUT: {
  primary: ControllerBinding[];
  secondary: ControllerBinding[];
} = {
  primary: [
    { button: 'X / RT', skill: 'Spark (Acto 1 / Endgame) o Ember Fusillade (Actos 2–6)', note: 'Tu habilidad principal: ponla donde puedas mantener pulsado sin cansar el dedo.' },
    { button: 'Y / RB', skill: 'Orb of Storms', note: 'La pulsarás antes de cada pack y contra jefes.' },
    { button: 'B', skill: 'Dodge Roll (esquivar)', note: 'Botón nativo de esquiva: úsalo para cancelar animaciones y salir de ataques rojos.' },
    { button: 'A', skill: 'Interactuar / Flame Wall', note: 'Deja A libre o con Flame Wall si prefieres comodidad al recoger loot.' },
  ],
  secondary: [
    { button: 'LT + X', skill: 'Frost Bomb (Weapon Set 2)', note: 'Baja resistencias del jefe (Exposure) y cambia al Chiming Staff automáticamente.' },
    { button: 'LT + Y', skill: 'Elemental Weakness (Weapon Set 2)', note: 'Maldición para jefes y raros duros.' },
    { button: 'LT + RB', skill: 'Mana Tempest (Weapon Set 2)', note: 'Burst de jefes: lánzala y sal rápido del círculo para no quedarte sin Mana.' },
    { button: 'LT + A', skill: 'Firestorm / Sigil of Power', note: 'Combo de jefes (Acto 5 en adelante y Sigil del Chiming Staff).' },
  ],
};

export const CURRENCY_GUIDE: CurrencyGuideItem[] = [
  {
    name: 'Orb of Transmutation / Orb of Augmentation',
    tier: 'usa-libre',
    tierLabel: 'Usa sin miedo',
    whatItDoes: 'Transmutation vuelve azul (Mágico) un objeto blanco; Augmentation añade una 2ª estadística a uno azul.',
    whenToUse: 'Úsalos en campaña sobre bastones blancos/azules y botas para buscar +Spell Skills o Movement Speed.',
  },
  {
    name: 'Regal Orb',
    tier: 'usa-con-cabeza',
    tierLabel: 'Usa en buenas bases',
    whatItDoes: 'Convierte un objeto azul (Mágico) en amarillo (Raro) añadiendo 1 nueva línea.',
    whenToUse: 'Cuando tengas un bastón o botas azules ya muy buenos (ej. +Spell Skills + Cast Speed) y quieras subirlos a raros.',
  },
  {
    name: 'Artificer’s Orb',
    tier: 'usa-con-cabeza',
    tierLabel: 'Para huecos de runas',
    whatItDoes: 'Añade un hueco de runa (Socket) a un arma o armadura.',
    whenToUse: 'En tu mejor bastón o armadura para meter Runas (Desert/Storm/Glacial/Iron Rune). Se consigue rompiendo ítems con huecos en la Salvage Bench.',
  },
  {
    name: 'Lesser / Greater Jeweller’s Orb',
    tier: 'usa-con-cabeza',
    tierLabel: 'Más soportes en gemas',
    whatItDoes: 'Aumenta los huecos de gemas de soporte de una habilidad (Lesser → 3 soportes / 4L; Greater → 4 soportes / 5L).',
    whenToUse: 'Lesser en Ember Fusillade (Acto 2) y Orb of Storms (Acto 3). Greater en Orb of Storms (Acto 4) y Spark (Endgame).',
  },
  {
    name: 'Exalted Orb',
    tier: 'guarda-endgame',
    tierLabel: 'Moneda valiosa / Trade',
    whatItDoes: 'Añade una estadística nueva a un objeto raro (hasta 6). También es la moneda principal de comercio temprano.',
    whenToUse: 'No los gastes a lo loco en campaña baja; guárdalos para comprar Call of the Brotherhood o piezas de Endgame.',
  },
  {
    name: 'Divine Orb',
    tier: 'guarda-endgame',
    tierLabel: '¡NO gastar en campaña!',
    whatItDoes: 'Re-tira los valores numéricos de un objeto, pero en comercio vale muchísimo.',
    whenToUse: 'Guárdalo siempre en tu alijo. Con 1 Divine puedes financiar medio equipo de Endgame.',
  },
  {
    name: 'Vaal Orb',
    tier: 'cuidado',
    tierLabel: '¡Cuidado: Corrompe!',
    whatItDoes: 'Modifica un objeto o gema de forma aleatoria y lo deja Corrupted (no se puede volver a modificar).',
    whenToUse: 'Como principiante, NO lo uses en tu equipo principal ni en tu gema principal o podrías estropearla.',
  },
];

export const SURVIVAL_CHECKLIST: { title: string; detail: string }[] = [
  {
    title: '1. Mira tus Resistencias Elementales (objetivo: 75%)',
    detail:
      'En PoE 2 el daño de los jefes está equilibrado asumiendo que vas cerca del 75%. Pasar de 50% a 75% de resistencia reduce a la MITAD el daño elemental que recibes. Rellena huecos con Runas (Glacial, Storm, Desert).',
  },
  {
    title: '2. Comprueba tus Charms (cinturón)',
    detail:
      'Lleva siempre Thawing Charm (evita morir congelado) y Stone Charm (evita quedarte bloqueado por stuns). Se activan solos al recibir el efecto.',
  },
  {
    title: '3. Sube de nivel tus gemas y frascos',
    detail:
      'Si tu daño se siente flojo, revisa si tienes Uncut Skill Gems de mayor nivel para subir Ember Fusillade / Spark y Frost Bomb. Compra o recoge frascos de Life y Mana de tu nivel actual.',
  },
  {
    title: '4. No te quedes quieto dentro de Mana Tempest',
    detail:
      'Mana Tempest drena tu Mana muy rápido mientras estás dentro. Lánzala y da un paso fuera al instante: mantienes el bufo unos segundos sin secarte.',
  },
  {
    title: '5. Usa Dodge Roll y lee los ataques rojos',
    detail:
      'El botón de esquivar (B en Xbox) te hace inmune a la mayoría de proyectiles y golpes de jefes durante la voltereta, pero NO a ataques de área imparables (los que brillan en rojo intenso: sal de la zona caminando/rodando antes de que caigan).',
  },
];

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'Uncut Skill / Support / Spirit Gem',
    category: 'Gemas',
    short: 'Gemas "en bruto" que caen de enemigos y misiones. Al usarlas desde el inventario eliges qué habilidad, soporte o bufo de Spirit tallar.',
  },
  {
    term: 'Spirit',
    category: 'Combate',
    short: 'Recurso distinto al Mana usado para activar bufos permanentes (Mana Remnants, Arctic Armour, Siphon Elements, Cast on Elemental Ailment). Se gana en jefes de campaña y en pecheras/amuletos.',
  },
  {
    term: 'Weapon Set 1 / Weapon Set 2',
    category: 'Equipo',
    short: 'Tienes 2 ranuras de arma. Si asignas una habilidad al Set 2 en su menú de opciones, en Xbox cambias de bastón automáticamente al pulsar el botón del hechizo.',
  },
  {
    term: 'Exposure',
    category: 'Combate',
    short: 'Debuff que reduce la resistencia elemental del enemigo (lo aplicamos con Frost Bomb) para que reciba mucho más daño.',
  },
  {
    term: 'Shock',
    category: 'Combate',
    short: 'Estado eléctrico que hace que el enemigo reciba más daño de todas las fuentes. Con Shaper of Storms, todos tus hechizos aplican Shock.',
  },
  {
    term: 'Freeze / Chill',
    category: 'Combate',
    short: 'Estados de frío: Chill ralentiza enemigos y Freeze los congela por completo (control defensivo enorme + carga Cast on Elemental Ailment).',
  },
  {
    term: 'Ignite',
    category: 'Combate',
    short: 'Quemadura de fuego. En CoA Comet añadimos Extra Fire Damage (ej. Desert Rune) para aplicar Ignite además de Freeze y Shock.',
  },
  {
    term: 'Remnants',
    category: 'Combate',
    short: 'Orbes que caen al suelo (de Mana Remnants o Siphon Elements). Al caminar cerca los absorbes para recuperar Mana o ganar Infusiones de daño.',
  },
  {
    term: 'Infusions (Elemental Infusions)',
    category: 'Combate',
    short: 'Cargas elementales que potencian habilidades (por ejemplo, extra proyectiles o rayos encadenados en Spark y Ember Fusillade).',
  },
  {
    term: 'Energy Shield (ES)',
    category: 'Supervivencia',
    short: 'Escudo azul encima de tu barra de Vida que absorbe daño antes que la Vida y se recarga solo tras no recibir golpes unos segundos.',
  },
  {
    term: 'Chaos Inoculation (CI)',
    category: 'Endgame',
    short: 'Nodo clave de Endgame: te hace inmune al daño de Caos pero deja tu Vida máxima en 1. Solo se activa cuando ya tienes muchísimo Energy Shield.',
  },
  {
    term: 'Heavy Buffer (¡Ojo con CI!)',
    category: 'Supervivencia',
    short: 'Nodo del árbol que hace que parte del daño salte tu Energy Shield. Debes quitarlo OBLIGATORIAMENTE antes de activar Chaos Inoculation o morirás de un golpe.',
  },
  {
    term: '4L / 5L (Enlaces)',
    category: 'Gemas',
    short: 'Cantidad total de gemas en una habilidad (1 activa + 3 soportes = 4L; 1 activa + 4 soportes = 5L). Se amplían con Lesser y Greater Jeweller’s Orbs.',
  },
  {
    term: 'More vs Increased Damage',
    category: 'Equipo',
    short: '"Increased" se suma con otros porcentajes; "More" multiplica todo el resultado final (vale muchísimo más). En PoE 2 1.0 los bastones pueden tener % More Spell Damage.',
  },
  {
    term: 'Cast on Elemental Ailment (CoA / CoEA)',
    category: 'Endgame',
    short: 'Meta-gema de 100 Spirit: acumula energía cada vez que aplicas Freeze, Shock o Ignite y lanza automáticamente la gema vinculada (Comet).',
  },
  {
    term: 'Salvage Bench',
    category: 'Equipo',
    short: 'Mesa del campamento para romper objetos con huecos de runa o calidad y obtener Artificer’s Shards / materiales de mejora.',
  },
  {
    term: 'Disenchant',
    category: 'Equipo',
    short: 'Opción en el vendedor de la ciudad para desencantar objetos azules/amarillos que no uses y sacar fragmentos de Regal Orb.',
  },
  {
    term: 'Charms',
    category: 'Supervivencia',
    short: 'Talismanes en tu cinturón que se disparan automáticamente cuando te congelan (Thawing), aturden (Stone) o electrocutan (Grounding / The Black Cat).',
  },
  {
    term: 'Stun Threshold',
    category: 'Supervivencia',
    short: 'Resistencia a quedar interrumpido/aturdido por golpes enemigos. Muy útil en pecheras y mediante Stone Charm.',
  },
  {
    term: 'Anoint (Amulet)',
    category: 'Endgame',
    short: 'En Endgame puedes aplicar Distilled Emotions a tu amuleto para asignarle un nodo notable extra del árbol sin gastar puntos.',
  },
  {
    term: 'Waystones',
    category: 'Endgame',
    short: 'Los "mapas" de Endgame en el Atlas de PoE 2. Se introducen en el Map Device al terminar la campaña (Acto 6).',
  },
  {
    term: 'Arcane Surge',
    category: 'Combate',
    short: 'Bufo que aumenta tu velocidad de casteo y regeneración de Mana. Con la 1ª ascendencia Constant Gale lo tendrás activo todo el tiempo.',
  },
];

export const GEM_HELP: Record<string, GemHelpInfo> = {
  // Active skills
  Spark: {
    uncutType: 'Uncut Skill Gem',
    summary: 'Dispara chispas de rayo que rebotan por toda la pantalla. Tu skill principal en Acto 1 y en Endgame.',
  },
  'Ember Fusillade': {
    uncutType: 'Uncut Skill Gem',
    summary: 'Carga brasas flotantes que salen disparadas en ráfaga. Tu skill principal de campaña (Actos 2 a 6).',
  },
  'Orb of Storms': {
    uncutType: 'Uncut Skill Gem',
    summary: 'Deja un orbe eléctrico que lanza rayos cada vez que casteas hechizos cerca. Clave tanto en packs como en jefes.',
  },
  'Flame Wall': {
    uncutType: 'Uncut Skill Gem',
    summary: 'Muro de fuego que añade daño extra de fuego a cualquier proyectil (como Spark) que lo atraviese.',
  },
  'Frost Bomb': {
    uncutType: 'Uncut Skill Gem',
    summary: 'Bomba de hielo que aplica Exposure (baja resistencias del jefe) y genera Infusiones de frío. ¡Súbela siempre de nivel!',
  },
  Contagion: {
    uncutType: 'Uncut Skill Gem',
    summary: 'Daño en el tiempo que salta entre enemigos al morir. Solo se usa como apoyo rápido en Acto 1.',
  },
  'Elemental Weakness': {
    uncutType: 'Uncut Skill Gem',
    summary: 'Maldición en área que reduce las resistencias elementales de jefes y raros. Úsala en Weapon Set 2.',
  },
  'Mana Tempest': {
    uncutType: 'Uncut Skill Gem',
    summary: 'Tormenta que multiplica el daño de tus hechizos gastando Mana (NO Spirit). Lánzala y sal rápido del círculo para conservar el bufo sin secarte.',
  },
  Firestorm: {
    uncutType: 'Uncut Skill Gem',
    summary: 'Lluvia de meteoros de fuego para derretir jefes y raros duros a partir de Acto 5.',
  },
  Comet: {
    uncutType: 'Uncut Skill Gem',
    summary: 'Meteoro de hielo gigantesco. Va metido dentro de Cast on Elemental Ailment para caer del cielo automáticamente.',
  },
  // Spirit buffs & meta
  'Mana Remnants': {
    uncutType: 'Uncut Spirit Gem',
    summary: 'Bufo de 30 Spirit: los enemigos con estados elementales sueltan orbes de Mana al morir o recibir críticos.',
  },
  'Arctic Armour': {
    uncutType: 'Uncut Spirit Gem',
    summary: 'Bufo defensivo de 30 Spirit: reduce el daño físico y de fuego que recibes en campaña (Actos 3–6).',
  },
  'Siphon Elements': {
    uncutType: 'Uncut Spirit Gem',
    summary: 'Bufo de 30 Spirit: al congelar, electrocutar o quemar genera Remnants de Infusión elemental para potenciar tus hechizos.',
  },
  'Cast on Elemental Ailment': {
    uncutType: 'Uncut Spirit Gem',
    summary: 'Meta-gema de 100 Spirit: acumula energía al aplicar Freeze, Shock o Ignite y dispara Comet automáticamente.',
  },
  // Staff implicits
  'Sigil of Power': {
    uncutType: 'Implícito de Bastón',
    summary: 'Viene gratis en cualquier Chiming Staff (Weapon Set 2). Crea un círculo que aumenta mucho tu daño de hechizos al gastar Mana.',
  },
  'Freezing Shards': {
    uncutType: 'Implícito de Bastón',
    summary: 'Viene gratis en Gelid Staff. Dispara esquirlas de hielo en abanico útiles para congelar enemigos cercanos.',
  },
  Consecrate: {
    uncutType: 'Implícito de Bastón',
    summary: 'Viene gratis en Sanctified Staff. Crea suelo consagrado defensivo/regenerativo.',
  },
  // Support gems
  Unleash: {
    uncutType: 'Uncut Support Gem',
    summary: 'Acumula sellos para lanzar la habilidad varias veces de golpe. En Acto 1 pasa de Spark a Orb of Storms al desbloquearlo.',
  },
  'Controlled Destruction': {
    uncutType: 'Uncut Support Gem',
    summary: 'Gran multiplicador de daño de hechizo a cambio de no hacer críticos. ¡NUNCA la pongas en Orb of Storms!',
  },
  'Rapid Casting I': {
    uncutType: 'Uncut Support Gem',
    summary: 'Lanzas el hechizo más rápido (Cast Speed). Antes se llamaba Arcane Tempo.',
  },
  'Rapid Casting II': {
    uncutType: 'Uncut Support Gem',
    summary: 'Versión mejorada de Rapid Casting I: mayor velocidad de lanzamiento.',
  },
  'Prolonged Duration I': {
    uncutType: 'Uncut Support Gem',
    summary: 'Hace que habilidades con duración (como Flame Wall o maldiciones) duren más tiempo activas.',
  },
  'Prolonged Duration II': {
    uncutType: 'Uncut Support Gem',
    summary: 'Versión mejorada de Prolonged Duration: aún más duración.',
  },
  'Magnified Area I': {
    uncutType: 'Uncut Support Gem',
    summary: 'Amplía el radio del área de efecto de la habilidad.',
  },
  'Overabundance I': {
    uncutType: 'Uncut Support Gem',
    summary: 'Te permite tener más copias activas de Orb of Storms a la vez a cambio de menor duración.',
  },
  'Overabundance II': {
    uncutType: 'Uncut Support Gem',
    summary: 'Versión mejorada de Overabundance para desplegar más orbes en pantalla.',
  },
  'Compressed Duration I': {
    uncutType: 'Uncut Support Gem',
    summary: 'Reduce la duración para que Ember Fusillade dispare sus brasas casi al instante en vez de esperar.',
  },
  'Compressed Duration II': {
    uncutType: 'Uncut Support Gem',
    summary: 'Versión mejorada de Compressed Duration: disparo aún más rápido de Ember Fusillade.',
  },
  'Swift Affliction I': {
    uncutType: 'Uncut Support Gem',
    summary: 'Más daño a cambio de menor duración (sinergia directa con Ember Fusillade).',
  },
  'Swift Affliction II': {
    uncutType: 'Uncut Support Gem',
    summary: 'Versión Tier II de Swift Affliction: todavía más daño.',
  },
  'Harmonic Remnants I': {
    uncutType: 'Uncut Support Gem',
    summary: 'Te permite absorber Remnants desde mucho más lejos sin tener que pisarlos encima.',
  },
  'Harmonic Remnants II': {
    uncutType: 'Uncut Support Gem',
    summary: 'Versión Tier II: mayor radio y comodidad para recoger Mana Remnants y Siphon Elements.',
  },
  'Considered Casting': {
    uncutType: 'Uncut Support Gem',
    summary: 'Aumenta mucho el daño de hechizos auto-lanzados a cambio de un poco menos de velocidad.',
  },
  'Potent Exposure': {
    uncutType: 'Uncut Support Gem',
    summary: 'Aumenta el efecto de Exposure de Frost Bomb para bajar todavía más la resistencia del jefe.',
  },
  'Focused Curse': {
    uncutType: 'Uncut Support Gem',
    summary: 'Hace que Elemental Weakness se active mucho más rápido sobre los enemigos.',
  },
  Expanse: {
    uncutType: 'Uncut Support Gem',
    summary: 'Aumenta enormemente el área de la maldición para cubrir al jefe y sus secuaces fácilmente.',
  },
  'Efficiency I': {
    uncutType: 'Uncut Support Gem',
    summary: 'Reduce el coste de Mana de la habilidad para que no te quedes seco.',
  },
  'Efficiency II': {
    uncutType: 'Uncut Support Gem',
    summary: 'Versión Tier II: reduce hasta un 40% el coste de Mana de la habilidad.',
  },
  Mobility: {
    uncutType: 'Uncut Support Gem',
    summary: 'Te permite moverte mucho más rápido mientras casteas o te reposicionas con Mana Tempest.',
  },
  'Rising Tempest': {
    uncutType: 'Uncut Support Gem',
    summary: 'Multiplica el daño elemental por cada elemento distinto (Frío, Rayo, Fuego) que hayas lanzado en los últimos 8 segundos.',
  },
  Deliberation: {
    uncutType: 'Uncut Support Gem',
    summary: 'Aumenta el daño del hechizo a cambio de moverte un poco más lento durante el casteo.',
  },
  'Remnant Potency': {
    uncutType: 'Uncut Support Gem',
    summary: 'Aumenta el Mana o poder que otorga cada Remnant recogido.',
  },
  'Clarity I': {
    uncutType: 'Uncut Support Gem',
    summary: 'Vinculada a un bufo de Spirit, te da regeneración extra de Mana (+10 Spirit de coste adicional).',
  },
  'Projectile Acceleration I': {
    uncutType: 'Uncut Support Gem',
    summary: 'Aumenta la velocidad de los proyectiles de Spark para cubrir toda la pantalla. Úsala hasta tener Vilenta’s Propulsion.',
  },
  'Lightning Mastery': {
    uncutType: 'Uncut Support Gem',
    summary: 'Sube niveles/potencia de habilidades de Rayo (+daño directo a Spark y Orb of Storms).',
  },
  'Spell Cascade': {
    uncutType: 'Uncut Support Gem',
    summary: 'Hace que Frost Bomb explote en 3 zonas seguidas para cubrir mucho más terreno y generar más Infusiones.',
  },
  'Heightened Curse': {
    uncutType: 'Uncut Support Gem',
    summary: 'Aumenta la potencia de Elemental Weakness para quitar aún más resistencia elemental.',
  },
  "Vilenta's Propulsion": {
    uncutType: 'Uncut Support Gem',
    summary: 'Lineage Support (Nv. 65+): hace que tu Cast Speed aumente también la velocidad de los proyectiles de Spark.',
  },
  Freeze: {
    uncutType: 'Uncut Support Gem',
    summary: 'Aumenta la acumulación de congelación (Freeze Buildup) para congelar y disparar Cast on Elemental Ailment muchísimo más rápido.',
  },
  'Arcane Surge': {
    uncutType: 'Uncut Support Gem',
    summary: 'Activa Arcane Surge al gastar Mana con la habilidad vinculada, sumando Cast Speed y regeneración.',
  },
  'Cursed Ground': {
    uncutType: 'Uncut Support Gem',
    summary: 'Convierte Elemental Weakness en una zona fija en el suelo que maldice al instante a quien pise dentro.',
  },
  'Elemental Focus': {
    uncutType: 'Uncut Support Gem',
    summary: 'Multiplica el daño elemental bruto de Comet (no necesita aplicar estados porque Spark ya los aplica por él).',
  },
  'Boundless Energy II': {
    uncutType: 'Uncut Support Gem',
    summary: 'Acelera drásticamente la generación de Energía de Cast on Elemental Ailment para lanzar más Comets por segundo.',
  },
};

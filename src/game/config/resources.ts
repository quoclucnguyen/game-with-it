/**
 * Resource Types for Industrial Terrain Game
 * Resources flow through production chains from raw materials to advanced products
 */

export enum ResourceType {
  // Tier 1 - Raw Materials
  ROUND_WOOD = 'round_wood',
  STONE = 'stone',

  // Tier 2 - Processed Materials
  PLANKS = 'planks',
  CHARCOAL = 'charcoal',

  // Tier 3 - Industrial Materials
  IRON_ORE = 'iron_ore',
  IRON = 'iron',
  COAL = 'coal',
  STEEL = 'steel',

  // Tier 4 - Advanced Materials
  SAND = 'sand',
  GLASS = 'glass',
  WATER = 'water',
  ENERGY = 'energy',

  // Tier 5 - Modern Materials
  CONCRETE = 'concrete',
  CRUDE_OIL = 'crude_oil',
  PLASTIC = 'plastic',

  // Tier 6 - Future Materials
  GLASS_FIBER = 'glass_fiber',
  CARBON_FIBER = 'carbon_fiber',
}

export interface ResourceConfig {
  id: ResourceType;
  name: string;
  nameVi: string;
  tier: number;
  color: number;
  icon: string;
  description: string;
}

export const RESOURCE_CONFIG: Record<ResourceType, ResourceConfig> = {
  // Tier 1
  [ResourceType.ROUND_WOOD]: {
    id: ResourceType.ROUND_WOOD,
    name: 'Round Wood',
    nameVi: 'Gỗ tròn',
    tier: 1,
    color: 0x8b4513,
    icon: '🪵',
    description: 'Raw wood harvested from forests',
  },
  [ResourceType.STONE]: {
    id: ResourceType.STONE,
    name: 'Stone',
    nameVi: 'Đá',
    tier: 1,
    color: 0x696969,
    icon: '🪨',
    description: 'Raw stone from quarries',
  },

  // Tier 2
  [ResourceType.PLANKS]: {
    id: ResourceType.PLANKS,
    name: 'Planks',
    nameVi: 'Tấm ván',
    tier: 2,
    color: 0xdeb887,
    icon: '🪓',
    description: 'Processed wood planks',
  },
  [ResourceType.CHARCOAL]: {
    id: ResourceType.CHARCOAL,
    name: 'Charcoal',
    nameVi: 'Than củi',
    tier: 2,
    color: 0x2f2f2f,
    icon: '⬛',
    description: 'Charcoal made from wood',
  },

  // Tier 3
  [ResourceType.IRON_ORE]: {
    id: ResourceType.IRON_ORE,
    name: 'Iron Ore',
    nameVi: 'Quặng sắt',
    tier: 3,
    color: 0xcd853f,
    icon: '🟤',
    description: 'Raw iron ore from mines',
  },
  [ResourceType.IRON]: {
    id: ResourceType.IRON,
    name: 'Iron',
    nameVi: 'Sắt',
    tier: 3,
    color: 0xa9a9a9,
    icon: '🔩',
    description: 'Smelted iron ingots',
  },
  [ResourceType.COAL]: {
    id: ResourceType.COAL,
    name: 'Coal',
    nameVi: 'Than đá',
    tier: 3,
    color: 0x1a1a1a,
    icon: '⚫',
    description: 'Coal from surface mines',
  },
  [ResourceType.STEEL]: {
    id: ResourceType.STEEL,
    name: 'Steel',
    nameVi: 'Thép',
    tier: 3,
    color: 0x778899,
    icon: '🔧',
    description: 'Steel alloy from iron and coal',
  },

  // Tier 4
  [ResourceType.SAND]: {
    id: ResourceType.SAND,
    name: 'Sand',
    nameVi: 'Cát',
    tier: 4,
    color: 0xf5deb3,
    icon: '🏖️',
    description: 'Sand from gravel pits',
  },
  [ResourceType.GLASS]: {
    id: ResourceType.GLASS,
    name: 'Glass',
    nameVi: 'Thủy tinh',
    tier: 4,
    color: 0x87ceeb,
    icon: '🔷',
    description: 'Glass made from sand',
  },
  [ResourceType.WATER]: {
    id: ResourceType.WATER,
    name: 'Water',
    nameVi: 'Nước',
    tier: 4,
    color: 0x1e90ff,
    icon: '💧',
    description: 'Water from pumps',
  },
  [ResourceType.ENERGY]: {
    id: ResourceType.ENERGY,
    name: 'Energy',
    nameVi: 'Năng lượng',
    tier: 4,
    color: 0xffff00,
    icon: '⚡',
    description: 'Electrical energy',
  },

  // Tier 5
  [ResourceType.CONCRETE]: {
    id: ResourceType.CONCRETE,
    name: 'Concrete',
    nameVi: 'Bê tông',
    tier: 5,
    color: 0xd3d3d3,
    icon: '🏗️',
    description: 'Concrete from stone, sand and water',
  },
  [ResourceType.CRUDE_OIL]: {
    id: ResourceType.CRUDE_OIL,
    name: 'Crude Oil',
    nameVi: 'Dầu thô',
    tier: 5,
    color: 0x2f4f4f,
    icon: '🛢️',
    description: 'Crude oil from oil rigs',
  },
  [ResourceType.PLASTIC]: {
    id: ResourceType.PLASTIC,
    name: 'Plastic',
    nameVi: 'Nhựa',
    tier: 5,
    color: 0xff69b4,
    icon: '🧪',
    description: 'Plastic from oil processing',
  },

  // Tier 6
  [ResourceType.GLASS_FIBER]: {
    id: ResourceType.GLASS_FIBER,
    name: 'Glass Fiber',
    nameVi: 'Sợi thủy tinh',
    tier: 6,
    color: 0xe0ffff,
    icon: '🧵',
    description: 'Glass fiber from advanced processing',
  },
  [ResourceType.CARBON_FIBER]: {
    id: ResourceType.CARBON_FIBER,
    name: 'Carbon Fiber',
    nameVi: 'Sợi carbon',
    tier: 6,
    color: 0x363636,
    icon: '🛡️',
    description: 'Advanced carbon fiber material',
  },
};

// Resource tiers for progression
export const TIER_RESOURCES: Record<number, ResourceType[]> = {
  1: [ResourceType.ROUND_WOOD, ResourceType.STONE],
  2: [ResourceType.PLANKS, ResourceType.CHARCOAL],
  3: [ResourceType.IRON_ORE, ResourceType.IRON, ResourceType.COAL, ResourceType.STEEL],
  4: [ResourceType.SAND, ResourceType.GLASS, ResourceType.WATER, ResourceType.ENERGY],
  5: [ResourceType.CONCRETE, ResourceType.CRUDE_OIL, ResourceType.PLASTIC],
  6: [ResourceType.GLASS_FIBER, ResourceType.CARBON_FIBER],
};

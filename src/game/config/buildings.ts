/**
 * Building Configuration for Industrial Terrain Game
 * 30 buildings across 6 tiers with production chains
 */

import { ResourceType } from './resources';
import { TerrainType } from './terrain';

export enum BuildingType {
  // Tier 1 - Primitive
  STORAGE = 'storage',
  ROAD = 'road',
  LUMBERJACK_HUT = 'lumberjack_hut',
  SMALL_STONE_MINE = 'small_stone_mine',

  // Tier 2 - Processing
  CARPENTER = 'carpenter',
  CHARCOAL_KILN = 'charcoal_kiln',

  // Tier 3 - Industrial
  IRON_MINE = 'iron_mine',
  IRON_SMELTER = 'iron_smelter',
  SURFACE_COAL_MINE = 'surface_coal_mine',
  SMALL_STEEL_MILL = 'small_steel_mill',

  // Tier 4 - Energy & Water
  WIND_TURBINE = 'wind_turbine',
  BATTERY = 'battery',
  CABLE = 'cable',
  SAWMILL = 'sawmill',
  GRAVEL_PIT = 'gravel_pit',
  LARGE_STONE_MINE = 'large_stone_mine',
  COAL_MINE = 'coal_mine',
  GLASS_FACTORY = 'glass_factory',
  WATER_PUMP = 'water_pump',
  RESERVOIR = 'reservoir',
  PIPE = 'pipe',
  HYDRO_PLANT = 'hydro_plant',

  // Tier 5 - Advanced
  CONCRETE_PLANT = 'concrete_plant',
  LARGE_STEEL_MILL = 'large_steel_mill',
  COAL_POWER_PLANT = 'coal_power_plant',
  OIL_RIG = 'oil_rig',
  CHEMICAL_PLANT = 'chemical_plant',
  SOLAR_PANEL = 'solar_panel',

  // Tier 6 - Future
  GLASS_FIBER_LAB = 'glass_fiber_lab',
  CARBON_LAB = 'carbon_lab',
}

export interface BuildingConfig {
  id: BuildingType;
  name: string;
  nameVi: string;
  tier: number;
  description: string;
  size: { width: number; height: number };
  color: number;
  terrainRequired?: TerrainType[]; // If specified, can only be built on these terrains
  constructionCost: Partial<Record<ResourceType, number>>;
  inputs?: Partial<Record<ResourceType, number>>; // Resources consumed per tick
  outputs?: Partial<Record<ResourceType, number>>; // Resources produced per tick
  energyConsumption?: number; // Energy needed per tick
  energyProduction?: number; // Energy produced per tick
  waterConsumption?: number; // Water needed per tick
  waterProduction?: number; // Water produced per tick
  storageCapacity?: number; // For storage buildings
  processingTime: number; // Ticks to process inputs to outputs
  isNetworkConnector?: 'energy' | 'water' | 'both'; // For batteries, reservoirs
}

export function getBuildingIconKey(buildingType: BuildingType): string {
  return `building-icon-${buildingType}`;
}

export function getBuildingIconPath(buildingType: BuildingType): string {
  return `assets/buildings/${buildingType}.svg`;
}

export const BUILDING_CONFIG: Record<BuildingType, BuildingConfig> = {
  // ==================== TIER 1 - Primitive ====================
  [BuildingType.STORAGE]: {
    id: BuildingType.STORAGE,
    name: 'Storage',
    nameVi: 'Kho',
    tier: 1,
    description: 'Basic storage building for resources',
    size: { width: 1, height: 1 },
    color: 0xcd853f,
    constructionCost: { [ResourceType.ROUND_WOOD]: 10 },
    storageCapacity: 100,
    processingTime: 0,
  },
  [BuildingType.ROAD]: {
    id: BuildingType.ROAD,
    name: 'Road',
    nameVi: 'Đường',
    tier: 1,
    description: 'Road for transportation',
    size: { width: 1, height: 1 },
    color: 0x8b7355,
    constructionCost: { [ResourceType.STONE]: 5 },
    processingTime: 0,
  },
  [BuildingType.LUMBERJACK_HUT]: {
    id: BuildingType.LUMBERJACK_HUT,
    name: 'Lumberjack Hut',
    nameVi: 'Chòi tiều phu',
    tier: 1,
    description: 'Harvests wood from forest',
    size: { width: 1, height: 1 },
    color: 0x8b4513,
    terrainRequired: [TerrainType.FOREST],
    constructionCost: { [ResourceType.STONE]: 5 },
    outputs: { [ResourceType.ROUND_WOOD]: 2 },
    processingTime: 60, // 60 ticks = 1 second at 60fps
  },
  [BuildingType.SMALL_STONE_MINE]: {
    id: BuildingType.SMALL_STONE_MINE,
    name: 'Small Stone Mine',
    nameVi: 'Mỏ đá nhỏ',
    tier: 1,
    description: 'Basic stone quarry',
    size: { width: 1, height: 1 },
    color: 0x696969,
    terrainRequired: [TerrainType.MOUNTAIN],
    constructionCost: { [ResourceType.ROUND_WOOD]: 10 },
    inputs: { [ResourceType.ROUND_WOOD]: 1 },
    outputs: { [ResourceType.STONE]: 2 },
    processingTime: 90,
  },

  // ==================== TIER 2 - Processing ====================
  [BuildingType.CARPENTER]: {
    id: BuildingType.CARPENTER,
    name: 'Carpenter',
    nameVi: 'Thợ mộc',
    tier: 2,
    description: 'Converts wood to planks',
    size: { width: 1, height: 1 },
    color: 0xdeb887,
    constructionCost: { [ResourceType.ROUND_WOOD]: 15 },
    inputs: { [ResourceType.ROUND_WOOD]: 2 },
    outputs: { [ResourceType.PLANKS]: 1 },
    processingTime: 120,
  },
  [BuildingType.CHARCOAL_KILN]: {
    id: BuildingType.CHARCOAL_KILN,
    name: 'Charcoal Kiln',
    nameVi: 'Lò than',
    tier: 2,
    description: 'Produces charcoal from wood',
    size: { width: 1, height: 1 },
    color: 0x2f2f2f,
    constructionCost: { [ResourceType.STONE]: 20 },
    inputs: { [ResourceType.ROUND_WOOD]: 3 },
    outputs: { [ResourceType.CHARCOAL]: 2 },
    processingTime: 150,
  },

  // ==================== TIER 3 - Industrial ====================
  [BuildingType.IRON_MINE]: {
    id: BuildingType.IRON_MINE,
    name: 'Iron Mine',
    nameVi: 'Mỏ sắt',
    tier: 3,
    description: 'Extracts iron ore from mountains',
    size: { width: 1, height: 1 },
    color: 0xcd853f,
    terrainRequired: [TerrainType.MOUNTAIN],
    constructionCost: { [ResourceType.PLANKS]: 20 },
    outputs: { [ResourceType.IRON_ORE]: 2 },
    processingTime: 120,
  },
  [BuildingType.IRON_SMELTER]: {
    id: BuildingType.IRON_SMELTER,
    name: 'Iron Smelter',
    nameVi: 'Nhà máy luyện sắt',
    tier: 3,
    description: 'Smelts iron ore into iron using charcoal',
    size: { width: 1, height: 1 },
    color: 0xff6347,
    constructionCost: { [ResourceType.STONE]: 30, [ResourceType.PLANKS]: 20 },
    inputs: { [ResourceType.CHARCOAL]: 2, [ResourceType.IRON_ORE]: 3 },
    outputs: { [ResourceType.IRON]: 2 },
    processingTime: 180,
  },
  [BuildingType.SURFACE_COAL_MINE]: {
    id: BuildingType.SURFACE_COAL_MINE,
    name: 'Surface Coal Mine',
    nameVi: 'Mỏ than bề mặt',
    tier: 3,
    description: 'Surface coal extraction',
    size: { width: 1, height: 1 },
    color: 0x1a1a1a,
    terrainRequired: [TerrainType.MOUNTAIN],
    constructionCost: { [ResourceType.PLANKS]: 15, [ResourceType.IRON]: 10 },
    outputs: { [ResourceType.COAL]: 3 },
    processingTime: 100,
  },
  [BuildingType.SMALL_STEEL_MILL]: {
    id: BuildingType.SMALL_STEEL_MILL,
    name: 'Small Steel Mill',
    nameVi: 'Nhà máy thép nhỏ',
    tier: 3,
    description: 'Produces steel from iron and coal',
    size: { width: 1, height: 1 },
    color: 0x778899,
    constructionCost: { [ResourceType.PLANKS]: 25, [ResourceType.IRON]: 30 },
    inputs: { [ResourceType.COAL]: 2, [ResourceType.IRON]: 3 },
    outputs: { [ResourceType.STEEL]: 2 },
    processingTime: 200,
  },

  // ==================== TIER 4 - Energy & Water ====================
  [BuildingType.WIND_TURBINE]: {
    id: BuildingType.WIND_TURBINE,
    name: 'Wind Turbine',
    nameVi: 'Tua bin gió',
    tier: 4,
    description: 'Generates energy from wind',
    size: { width: 1, height: 1 },
    color: 0xf0f0f0,
    constructionCost: { [ResourceType.STEEL]: 30 },
    energyProduction: 5,
    processingTime: 60,
  },
  [BuildingType.BATTERY]: {
    id: BuildingType.BATTERY,
    name: 'Battery',
    nameVi: 'Ắc quy',
    tier: 4,
    description: 'Stores and distributes energy. Required for long-distance energy connections.',
    size: { width: 1, height: 1 },
    color: 0xffff00,
    constructionCost: { [ResourceType.STEEL]: 20 },
    isNetworkConnector: 'energy',
    processingTime: 0,
  },
  [BuildingType.CABLE]: {
    id: BuildingType.CABLE,
    name: 'Cable',
    nameVi: 'Cáp',
    tier: 4,
    description: 'Connects energy producers/consumers to batteries',
    size: { width: 1, height: 1 },
    color: 0xffd700,
    constructionCost: { [ResourceType.STEEL]: 2 },
    isNetworkConnector: 'energy',
    processingTime: 0,
  },
  [BuildingType.SAWMILL]: {
    id: BuildingType.SAWMILL,
    name: 'Sawmill',
    nameVi: 'Nhà máy cưa gỗ',
    tier: 4,
    description: 'High-efficiency wood processing with energy',
    size: { width: 1, height: 1 },
    color: 0x8b7355,
    terrainRequired: [TerrainType.FOREST],
    constructionCost: { [ResourceType.PLANKS]: 20, [ResourceType.STEEL]: 15 },
    inputs: { [ResourceType.ROUND_WOOD]: 5 },
    outputs: { [ResourceType.PLANKS]: 4 },
    energyConsumption: 2,
    processingTime: 80,
  },
  [BuildingType.GRAVEL_PIT]: {
    id: BuildingType.GRAVEL_PIT,
    name: 'Gravel Pit',
    nameVi: 'Bãi khai thác đá dăm',
    tier: 4,
    description: 'Extracts sand using energy',
    size: { width: 1, height: 1 },
    color: 0xf5deb3,
    terrainRequired: [TerrainType.PLAINS, TerrainType.COAST],
    constructionCost: { [ResourceType.PLANKS]: 15, [ResourceType.STEEL]: 10 },
    outputs: { [ResourceType.SAND]: 3 },
    energyConsumption: 1,
    processingTime: 100,
  },
  [BuildingType.LARGE_STONE_MINE]: {
    id: BuildingType.LARGE_STONE_MINE,
    name: 'Large Stone Mine',
    nameVi: 'Mỏ đá lớn',
    tier: 4,
    description: 'High-output stone mine with energy',
    size: { width: 1, height: 1 },
    color: 0x808080,
    terrainRequired: [TerrainType.MOUNTAIN],
    constructionCost: { [ResourceType.PLANKS]: 25, [ResourceType.STEEL]: 20 },
    outputs: { [ResourceType.STONE]: 5 },
    energyConsumption: 2,
    processingTime: 80,
  },
  [BuildingType.COAL_MINE]: {
    id: BuildingType.COAL_MINE,
    name: 'Coal Mine',
    nameVi: 'Mỏ than',
    tier: 4,
    description: 'Deep coal mine with energy',
    size: { width: 1, height: 1 },
    color: 0x2f2f2f,
    terrainRequired: [TerrainType.MOUNTAIN],
    constructionCost: { [ResourceType.PLANKS]: 20, [ResourceType.STEEL]: 25 },
    outputs: { [ResourceType.COAL]: 5 },
    energyConsumption: 2,
    processingTime: 90,
  },
  [BuildingType.GLASS_FACTORY]: {
    id: BuildingType.GLASS_FACTORY,
    name: 'Glass Factory',
    nameVi: 'Nhà máy thủy tinh',
    tier: 4,
    description: 'Produces glass from sand',
    size: { width: 1, height: 1 },
    color: 0x87ceeb,
    terrainRequired: [TerrainType.PLAINS],
    constructionCost: { [ResourceType.PLANKS]: 20, [ResourceType.STEEL]: 15 },
    inputs: { [ResourceType.SAND]: 3 },
    outputs: { [ResourceType.GLASS]: 2 },
    energyConsumption: 3,
    processingTime: 150,
  },
  [BuildingType.WATER_PUMP]: {
    id: BuildingType.WATER_PUMP,
    name: 'Water Pump',
    nameVi: 'Máy bơm nước',
    tier: 4,
    description: 'Pumps water from sea or coast',
    size: { width: 1, height: 1 },
    color: 0x1e90ff,
    terrainRequired: [TerrainType.COAST, TerrainType.SEA],
    constructionCost: { [ResourceType.STEEL]: 20, [ResourceType.GLASS]: 10 },
    waterProduction: 5,
    energyConsumption: 2,
    processingTime: 60,
  },
  [BuildingType.RESERVOIR]: {
    id: BuildingType.RESERVOIR,
    name: 'Reservoir',
    nameVi: 'Hồ chứa',
    tier: 4,
    description: 'Stores and distributes water. Required for long-distance water connections.',
    size: { width: 1, height: 1 },
    color: 0x4682b4,
    terrainRequired: [TerrainType.PLAINS],
    constructionCost: { [ResourceType.STEEL]: 25, [ResourceType.GLASS]: 15 },
    isNetworkConnector: 'water',
    processingTime: 0,
  },
  [BuildingType.PIPE]: {
    id: BuildingType.PIPE,
    name: 'Pipe',
    nameVi: 'Ống dẫn chất lỏng',
    tier: 4,
    description: 'Connects water producers/consumers to reservoirs',
    size: { width: 1, height: 1 },
    color: 0x4169e1,
    constructionCost: { [ResourceType.GLASS]: 3 },
    isNetworkConnector: 'water',
    processingTime: 0,
  },
  [BuildingType.HYDRO_PLANT]: {
    id: BuildingType.HYDRO_PLANT,
    name: 'Hydro Plant',
    nameVi: 'Nhà máy thủy điện',
    tier: 4,
    description: 'Generates energy from water',
    size: { width: 1, height: 1 },
    color: 0x00ced1,
    terrainRequired: [TerrainType.COAST],
    constructionCost: { [ResourceType.STEEL]: 40, [ResourceType.GLASS]: 20 },
    energyProduction: 8,
    processingTime: 60,
  },

  // ==================== TIER 5 - Advanced ====================
  [BuildingType.CONCRETE_PLANT]: {
    id: BuildingType.CONCRETE_PLANT,
    name: 'Concrete Plant',
    nameVi: 'Nhà máy bê tông',
    tier: 5,
    description: 'Produces concrete from stone, sand and water',
    size: { width: 1, height: 1 },
    color: 0xd3d3d3,
    terrainRequired: [TerrainType.PLAINS],
    constructionCost: { [ResourceType.STEEL]: 30, [ResourceType.GLASS]: 20 },
    inputs: { [ResourceType.STONE]: 2, [ResourceType.SAND]: 2, [ResourceType.WATER]: 1 },
    outputs: { [ResourceType.CONCRETE]: 2 },
    energyConsumption: 3,
    processingTime: 180,
  },
  [BuildingType.LARGE_STEEL_MILL]: {
    id: BuildingType.LARGE_STEEL_MILL,
    name: 'Large Steel Mill',
    nameVi: 'Nhà máy thép lớn',
    tier: 5,
    description: 'High-efficiency steel production with energy',
    size: { width: 1, height: 1 },
    color: 0x696969,
    terrainRequired: [TerrainType.MOUNTAIN],
    constructionCost: { [ResourceType.CONCRETE]: 30, [ResourceType.GLASS]: 15 },
    inputs: { [ResourceType.IRON]: 5 },
    outputs: { [ResourceType.STEEL]: 4 },
    energyConsumption: 5,
    processingTime: 150,
  },
  [BuildingType.COAL_POWER_PLANT]: {
    id: BuildingType.COAL_POWER_PLANT,
    name: 'Coal Power Plant',
    nameVi: 'Nhà máy điện than',
    tier: 5,
    description: 'Generates energy from coal',
    size: { width: 1, height: 1 },
    color: 0x4a4a4a,
    terrainRequired: [TerrainType.PLAINS],
    constructionCost: { [ResourceType.CONCRETE]: 40, [ResourceType.GLASS]: 20 },
    inputs: { [ResourceType.COAL]: 5 },
    energyProduction: 20,
    processingTime: 60,
  },
  [BuildingType.OIL_RIG]: {
    id: BuildingType.OIL_RIG,
    name: 'Oil Rig',
    nameVi: 'Giàn khoan dầu',
    tier: 5,
    description: 'Extracts crude oil from sea or coast',
    size: { width: 1, height: 1 },
    color: 0x2f4f4f,
    terrainRequired: [TerrainType.SEA, TerrainType.COAST],
    constructionCost: { [ResourceType.CONCRETE]: 50, [ResourceType.GLASS]: 25 },
    outputs: { [ResourceType.CRUDE_OIL]: 3 },
    energyConsumption: 4,
    processingTime: 120,
  },
  [BuildingType.CHEMICAL_PLANT]: {
    id: BuildingType.CHEMICAL_PLANT,
    name: 'Chemical Plant',
    nameVi: 'Nhà máy hóa chất',
    tier: 5,
    description: 'Produces plastic from oil and coal',
    size: { width: 1, height: 1 },
    color: 0xff69b4,
    terrainRequired: [TerrainType.PLAINS],
    constructionCost: { [ResourceType.CONCRETE]: 35, [ResourceType.GLASS]: 20 },
    inputs: { [ResourceType.CRUDE_OIL]: 3, [ResourceType.COAL]: 1 },
    outputs: { [ResourceType.PLASTIC]: 2 },
    energyConsumption: 4,
    processingTime: 200,
  },
  [BuildingType.SOLAR_PANEL]: {
    id: BuildingType.SOLAR_PANEL,
    name: 'Solar Panel',
    nameVi: 'Tấm năng lượng mặt trời',
    tier: 5,
    description: 'Generates energy from sunlight',
    size: { width: 1, height: 1 },
    color: 0x4169e1,
    constructionCost: { [ResourceType.GLASS]: 15, [ResourceType.PLASTIC]: 10 },
    energyProduction: 3,
    processingTime: 60,
  },

  // ==================== TIER 6 - Future ====================
  [BuildingType.GLASS_FIBER_LAB]: {
    id: BuildingType.GLASS_FIBER_LAB,
    name: 'Glass Fiber Lab',
    nameVi: 'Phòng thí nghiệm ép đùn',
    tier: 6,
    description: 'Produces glass fiber from advanced materials',
    size: { width: 1, height: 1 },
    color: 0xe0ffff,
    terrainRequired: [TerrainType.PLAINS],
    constructionCost: { [ResourceType.GLASS]: 30, [ResourceType.PLASTIC]: 20 },
    inputs: {
      [ResourceType.IRON]: 1,
      [ResourceType.WATER]: 1,
      [ResourceType.GLASS]: 1,
      [ResourceType.PLASTIC]: 1
    },
    outputs: { [ResourceType.GLASS_FIBER]: 1 },
    energyConsumption: 8,
    processingTime: 300,
  },
  [BuildingType.CARBON_LAB]: {
    id: BuildingType.CARBON_LAB,
    name: 'Carbon Lab',
    nameVi: 'Phòng thí nghiệm nhiệt phân',
    tier: 6,
    description: 'Produces carbon fiber from glass fiber',
    size: { width: 1, height: 1 },
    color: 0x363636,
    terrainRequired: [TerrainType.PLAINS],
    constructionCost: { [ResourceType.GLASS_FIBER]: 20, [ResourceType.PLASTIC]: 15 },
    inputs: {
      [ResourceType.COAL]: 2,
      [ResourceType.CRUDE_OIL]: 1,
      [ResourceType.GLASS_FIBER]: 1,
      [ResourceType.PLASTIC]: 1
    },
    outputs: { [ResourceType.CARBON_FIBER]: 1 },
    energyConsumption: 10,
    processingTime: 400,
  },
};

// Buildings by tier for easy access
export const TIER_BUILDINGS: Record<number, BuildingType[]> = {
  1: [BuildingType.STORAGE, BuildingType.ROAD, BuildingType.LUMBERJACK_HUT, BuildingType.SMALL_STONE_MINE],
  2: [BuildingType.CARPENTER, BuildingType.CHARCOAL_KILN],
  3: [BuildingType.IRON_MINE, BuildingType.IRON_SMELTER, BuildingType.SURFACE_COAL_MINE, BuildingType.SMALL_STEEL_MILL],
  4: [
    BuildingType.WIND_TURBINE, BuildingType.BATTERY, BuildingType.CABLE, BuildingType.SAWMILL,
    BuildingType.GRAVEL_PIT, BuildingType.LARGE_STONE_MINE, BuildingType.COAL_MINE, BuildingType.GLASS_FACTORY,
    BuildingType.WATER_PUMP, BuildingType.RESERVOIR, BuildingType.PIPE, BuildingType.HYDRO_PLANT
  ],
  5: [
    BuildingType.CONCRETE_PLANT, BuildingType.LARGE_STEEL_MILL, BuildingType.COAL_POWER_PLANT,
    BuildingType.OIL_RIG, BuildingType.CHEMICAL_PLANT, BuildingType.SOLAR_PANEL
  ],
  6: [BuildingType.GLASS_FIBER_LAB, BuildingType.CARBON_LAB],
};

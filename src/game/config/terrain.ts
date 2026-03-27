/**
 * Terrain Types for Industrial Terrain Game
 * Each terrain type determines which buildings can be placed
 */

export enum TerrainType {
  FOREST = 'forest',
  MOUNTAIN = 'mountain',
  PLAINS = 'plains',
  COAST = 'coast',
  SEA = 'sea',
}

export interface TerrainConfig {
  id: TerrainType;
  name: string;
  nameVi: string;
  color: number; // Hex color for procedural rendering
  availableResources: string[];
  description: string;
}

export const TERRAIN_CONFIG: Record<TerrainType, TerrainConfig> = {
  [TerrainType.FOREST]: {
    id: TerrainType.FOREST,
    name: 'Forest',
    nameVi: 'Rừng',
    color: 0x228b22, // Forest green
    availableResources: ['round_wood'],
    description: 'Dense forest area. Source of wood and lumberjack huts.',
  },
  [TerrainType.MOUNTAIN]: {
    id: TerrainType.MOUNTAIN,
    name: 'Mountain',
    nameVi: 'Núi',
    color: 0x808080, // Gray
    availableResources: ['stone', 'coal', 'iron_ore'],
    description: 'Rocky mountain terrain. Rich in minerals and coal.',
  },
  [TerrainType.PLAINS]: {
    id: TerrainType.PLAINS,
    name: 'Plains',
    nameVi: 'Đồng bằng',
    color: 0x90ee90, // Light green
    availableResources: ['sand'],
    description: 'Flat plains. Ideal for factories and processing plants.',
  },
  [TerrainType.COAST]: {
    id: TerrainType.COAST,
    name: 'Coast',
    nameVi: 'Bờ biển',
    color: 0xf4d03f, // Sandy yellow
    availableResources: ['water', 'sand', 'crude_oil'],
    description: 'Coastal area. Access to water and offshore resources.',
  },
  [TerrainType.SEA]: {
    id: TerrainType.SEA,
    name: 'Sea',
    nameVi: 'Biển',
    color: 0x4169e1, // Royal blue
    availableResources: ['water', 'crude_oil'],
    description: 'Deep sea. Oil rigs and water pumps can be built here.',
  },
};

export const TERRAIN_COLORS: number[] = [
  TERRAIN_CONFIG[TerrainType.FOREST].color,
  TERRAIN_CONFIG[TerrainType.MOUNTAIN].color,
  TERRAIN_CONFIG[TerrainType.PLAINS].color,
  TERRAIN_CONFIG[TerrainType.COAST].color,
  TERRAIN_CONFIG[TerrainType.SEA].color,
];

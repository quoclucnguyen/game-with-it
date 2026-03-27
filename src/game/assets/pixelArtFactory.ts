import Phaser from 'phaser';
import { TerrainType, TERRAIN_CONFIG } from '../config/terrain';
import { BuildingType, BUILDING_CONFIG } from '../config/buildings';

const LOGICAL_TILE_SIZE = 16;
const PIXEL_SCALE = 2; // 16 logical pixels -> 32 rendered pixels
const TILE_SIZE = LOGICAL_TILE_SIZE * PIXEL_SCALE;

const PALETTE = {
  deepBlack: 0x0a0a0f,
  spaceGray: 0x1a1a2e,
  borderGray: 0x2d2d44,
  neonCyan: 0x00fff5,
  softMagenta: 0xff6bcb,
  cosmicGold: 0xffd93d,
  validGreen: 0x39ff14,
  alertRed: 0xff4757,
  mysteryPurple: 0x6c5ce7,
  mainWhite: 0xe8e8e8,
  secondaryGray: 0xa0a0a0,
  interactiveCyan: 0x7fefef,
} as const;

type PixelPainter = {
  fill: (color: number, alpha?: number) => void;
  px: (x: number, y: number, w?: number, h?: number) => void;
  hLine: (x: number, y: number, length: number) => void;
  vLine: (x: number, y: number, length: number) => void;
};

function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  return Math.abs(hash >>> 0);
}

function shade(color: number, amount: number): number {
  const adjust = (channel: number): number => {
    const next = channel + 255 * amount;
    return Math.max(0, Math.min(255, Math.floor(next)));
  };

  const r = adjust((color >> 16) & 0xff);
  const g = adjust((color >> 8) & 0xff);
  const b = adjust(color & 0xff);
  return (r << 16) | (g << 8) | b;
}

function drawPixelArtTexture(
  scene: Phaser.Scene,
  key: string,
  logicalWidth: number,
  logicalHeight: number,
  drawFn: (p: PixelPainter) => void
): void {
  const graphics = scene.make.graphics({ x: 0, y: 0 });

  const painter: PixelPainter = {
    fill: (color: number, alpha = 1) => {
      graphics.fillStyle(color, alpha);
    },
    px: (x: number, y: number, w = 1, h = 1) => {
      graphics.fillRect(
        x * PIXEL_SCALE,
        y * PIXEL_SCALE,
        w * PIXEL_SCALE,
        h * PIXEL_SCALE
      );
    },
    hLine: (x: number, y: number, length: number) => {
      graphics.fillRect(x * PIXEL_SCALE, y * PIXEL_SCALE, length * PIXEL_SCALE, PIXEL_SCALE);
    },
    vLine: (x: number, y: number, length: number) => {
      graphics.fillRect(x * PIXEL_SCALE, y * PIXEL_SCALE, PIXEL_SCALE, length * PIXEL_SCALE);
    },
  };

  drawFn(painter);

  graphics.generateTexture(key, logicalWidth * PIXEL_SCALE, logicalHeight * PIXEL_SCALE);
  graphics.destroy();
}

function drawTerrainPattern(type: TerrainType, p: PixelPainter): void {
  const base = TERRAIN_CONFIG[type].color;
  const dark = shade(base, -25 / 255);
  const light = shade(base, 18 / 255);

  p.fill(base);
  p.px(0, 0, LOGICAL_TILE_SIZE, LOGICAL_TILE_SIZE);

  // 1px border for crisp tile separation
  p.fill(dark);
  p.hLine(0, 0, LOGICAL_TILE_SIZE);
  p.hLine(0, LOGICAL_TILE_SIZE - 1, LOGICAL_TILE_SIZE);
  p.vLine(0, 0, LOGICAL_TILE_SIZE);
  p.vLine(LOGICAL_TILE_SIZE - 1, 0, LOGICAL_TILE_SIZE);

  const seed = hashString(type);

  switch (type) {
    case TerrainType.FOREST:
      p.fill(shade(base, -40 / 255));
      p.px(3, 10, 2, 3);
      p.px(11, 9, 2, 4);
      p.fill(shade(base, -12 / 255));
      p.px(2, 7, 4, 4);
      p.px(10, 6, 4, 4);
      p.px(6, 8, 4, 3);
      break;

    case TerrainType.MOUNTAIN:
      p.fill(light);
      p.px(3, 10, 10, 4);
      p.px(5, 7, 6, 3);
      p.fill(shade(base, -50 / 255));
      p.px(9, 9, 4, 5);
      break;

    case TerrainType.PLAINS:
      p.fill(light);
      p.px(2, 4, 2, 1);
      p.px(6, 11, 3, 1);
      p.px(11, 6, 2, 1);
      p.px(4, 13, 2, 1);
      break;

    case TerrainType.COAST:
      p.fill(shade(base, 26 / 255));
      p.px(1, 1, 14, 5);
      p.fill(shade(base, -35 / 255));
      p.hLine(2, 7, 11);
      p.hLine(3, 10, 9);
      break;

    case TerrainType.SEA:
      p.fill(shade(base, 22 / 255));
      p.hLine(2, 4, 11);
      p.hLine(4, 8, 10);
      p.hLine(2, 12, 9);
      p.fill(shade(base, -32 / 255));
      p.px(seed % 10 + 3, 6, 2, 1);
      break;
  }
}

function drawBuildingSignature(
  type: BuildingType,
  logicalWidth: number,
  logicalHeight: number,
  p: PixelPainter,
  baseColor: number
): void {
  const centerX = Math.floor(logicalWidth / 2);
  const centerY = Math.floor(logicalHeight / 2);

  switch (type) {
    case BuildingType.STORAGE:
      p.fill(shade(baseColor, -60 / 255));
      p.px(centerX - 2, logicalHeight - 5, 4, 4);
      break;

    case BuildingType.WIND_TURBINE:
      p.fill(PALETTE.mainWhite);
      p.vLine(centerX, 3, 9);
      p.hLine(centerX - 3, 4, 7);
      p.px(centerX - 2, 6, 1, 1);
      p.px(centerX + 2, 6, 1, 1);
      break;

    case BuildingType.SOLAR_PANEL:
      p.fill(PALETTE.spaceGray);
      p.px(3, 4, logicalWidth - 6, logicalHeight - 7);
      p.fill(PALETTE.interactiveCyan);
      p.vLine(6, 5, logicalHeight - 9);
      p.vLine(9, 5, logicalHeight - 9);
      p.vLine(12, 5, logicalHeight - 9);
      break;

    case BuildingType.WATER_PUMP:
    case BuildingType.RESERVOIR:
    case BuildingType.HYDRO_PLANT:
      p.fill(shade(baseColor, 32 / 255));
      p.px(4, 8, logicalWidth - 8, 5);
      p.fill(PALETTE.interactiveCyan);
      p.hLine(5, 10, logicalWidth - 10);
      break;

    case BuildingType.OIL_RIG:
      p.fill(PALETTE.deepBlack);
      p.vLine(centerX, 2, logicalHeight - 4);
      p.fill(PALETTE.secondaryGray);
      p.hLine(centerX - 4, centerY, 9);
      break;

    case BuildingType.BATTERY:
      p.fill(PALETTE.cosmicGold);
      p.px(4, 4, logicalWidth - 8, logicalHeight - 7);
      p.fill(PALETTE.deepBlack);
      p.px(centerX - 3, centerY - 2, 2, 4);
      p.px(centerX + 1, centerY - 2, 2, 4);
      break;

    case BuildingType.CABLE:
      p.fill(PALETTE.cosmicGold);
      p.hLine(3, centerY, logicalWidth - 6);
      p.vLine(centerX, centerY - 4, 9);
      break;

    case BuildingType.PIPE:
      p.fill(shade(baseColor, 18 / 255));
      p.hLine(3, centerY, logicalWidth - 6);
      p.fill(shade(baseColor, -40 / 255));
      p.hLine(3, centerY + 1, logicalWidth - 6);
      break;

    case BuildingType.GLASS_FIBER_LAB:
    case BuildingType.CARBON_LAB:
      p.fill(PALETTE.neonCyan);
      p.px(3, 5, 3, 3);
      p.px(logicalWidth - 6, 5, 3, 3);
      p.fill(PALETTE.softMagenta);
      p.vLine(centerX, 1, 3);
      break;

    case BuildingType.IRON_SMELTER:
    case BuildingType.SMALL_STEEL_MILL:
    case BuildingType.LARGE_STEEL_MILL:
    case BuildingType.CHARCOAL_KILN:
    case BuildingType.COAL_POWER_PLANT:
      p.fill(PALETTE.secondaryGray);
      p.px(logicalWidth - 5, 1, 2, 5);
      p.fill(PALETTE.spaceGray);
      p.px(logicalWidth - 5, 0, 2, 1);
      break;

    default:
      p.fill(shade(baseColor, 40 / 255));
      p.px(3, 5, 3, 3);
      p.px(logicalWidth - 6, 5, 3, 3);
      break;
  }
}

export function generateTerrainPixelTexture(scene: Phaser.Scene, type: TerrainType): void {
  drawPixelArtTexture(scene, type, LOGICAL_TILE_SIZE, LOGICAL_TILE_SIZE, (p) => {
    drawTerrainPattern(type, p);
  });
}

export function generateBuildingPixelTexture(scene: Phaser.Scene, type: BuildingType): void {
  const config = BUILDING_CONFIG[type];
  const logicalWidth = LOGICAL_TILE_SIZE * config.size.width;
  const logicalHeight = LOGICAL_TILE_SIZE * config.size.height;

  drawPixelArtTexture(scene, type, logicalWidth, logicalHeight, (p) => {
    const baseColor = config.color;
    const topColor = shade(baseColor, 18 / 255);
    const edgeColor = shade(baseColor, -42 / 255);

    p.fill(baseColor);
    p.px(1, 1, logicalWidth - 2, logicalHeight - 2);

    // top highlight
    p.fill(topColor);
    p.hLine(2, 2, logicalWidth - 4);

    // outline
    p.fill(edgeColor);
    p.hLine(1, 1, logicalWidth - 2);
    p.hLine(1, logicalHeight - 2, logicalWidth - 2);
    p.vLine(1, 1, logicalHeight - 2);
    p.vLine(logicalWidth - 2, 1, logicalHeight - 2);

    drawBuildingSignature(type, logicalWidth, logicalHeight, p, baseColor);

    // subtle shared shadow strip
    p.fill(shade(baseColor, -55 / 255));
    p.vLine(logicalWidth - 3, 3, logicalHeight - 5);
  });
}

export function generateUIPixelTextures(scene: Phaser.Scene): number {
  drawPixelArtTexture(scene, 'selection', LOGICAL_TILE_SIZE, LOGICAL_TILE_SIZE, (p) => {
    p.fill(PALETTE.validGreen);
    p.hLine(0, 0, LOGICAL_TILE_SIZE);
    p.hLine(0, LOGICAL_TILE_SIZE - 1, LOGICAL_TILE_SIZE);
    p.vLine(0, 0, LOGICAL_TILE_SIZE);
    p.vLine(LOGICAL_TILE_SIZE - 1, 0, LOGICAL_TILE_SIZE);

    p.fill(PALETTE.deepBlack, 0.35);
    p.px(1, 1, LOGICAL_TILE_SIZE - 2, LOGICAL_TILE_SIZE - 2);
  });

  drawPixelArtTexture(scene, 'build_cursor', LOGICAL_TILE_SIZE * 2, LOGICAL_TILE_SIZE * 2, (p) => {
    const size = LOGICAL_TILE_SIZE * 2;
    p.fill(PALETTE.cosmicGold);
    p.hLine(0, 0, size);
    p.hLine(0, size - 1, size);
    p.vLine(0, 0, size);
    p.vLine(size - 1, 0, size);

    p.fill(PALETTE.cosmicGold, 0.2);
    p.px(1, 1, size - 2, size - 2);
  });

  return 2;
}

export const PIXEL_ART_TILE_SIZE = TILE_SIZE;
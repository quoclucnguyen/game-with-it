/**
 * GameScene - Main gameplay scene
 * Handles terrain, building placement, and resource management
 */

import Phaser from 'phaser';
import { TerrainType } from '../config/terrain';
import { BuildingType, BUILDING_CONFIG } from '../config/buildings';
import { ResourceType } from '../config/resources';

// Simple noise function for procedural generation
class SimplexNoise {
  private perm: number[] = [];

  constructor(seed: number = Math.random() * 10000) {
    const p = [];
    for (let i = 0; i < 256; i++) p[i] = i;

    // Shuffle using seed
    let n = seed;
    for (let i = 255; i > 0; i--) {
      n = (n * 16807) % 2147483647;
      const j = n % (i + 1);
      [p[i], p[j]] = [p[j], p[i]];
    }

    for (let i = 0; i < 512; i++) {
      this.perm[i] = p[i & 255];
    }
  }

  noise2D(x: number, y: number): number {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    x -= Math.floor(x);
    y -= Math.floor(y);

    const u = this.fade(x);
    const v = this.fade(y);

    const A = this.perm[X] + Y;
    const B = this.perm[X + 1] + Y;

    return this.lerp(v,
      this.lerp(u, this.grad(this.perm[A], x, y), this.grad(this.perm[B], x - 1, y)),
      this.lerp(u, this.grad(this.perm[A + 1], x, y - 1), this.grad(this.perm[B + 1], x - 1, y - 1))
    );
  }

  private fade(t: number): number { return t * t * t * (t * (t * 6 - 15) + 10); }
  private lerp(t: number, a: number, b: number): number { return a + t * (b - a); }
  private grad(hash: number, x: number, y: number): number {
    const h = hash & 3;
    const u = h < 2 ? x : y;
    const v = h < 2 ? y : x;
    return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v);
  }
}

// Tile data interface
interface Tile {
  x: number;
  y: number;
  terrain: TerrainType;
  building?: BuildingType;
  sprite?: Phaser.GameObjects.Sprite;
  buildingSprite?: Phaser.GameObjects.Sprite;
}

// Building instance
interface BuildingInstance {
  id: string;
  type: BuildingType;
  tileX: number;
  tileY: number;
  sprite: Phaser.GameObjects.Sprite;
  processingTimer: number;
  isActive: boolean;
}

// Resource storage
interface ResourceStorage {
  [key: string]: number;
}

export class GameScene extends Phaser.Scene {
  // Map settings
  private readonly MAP_WIDTH = 50;
  private readonly MAP_HEIGHT = 50;
  private readonly TILE_SIZE = 32;

  // Game objects
  private tiles: Map<string, Tile> = new Map();
  private buildings: Map<string, BuildingInstance> = new Map();
  private terrainContainer!: Phaser.GameObjects.Container;
  private buildingContainer!: Phaser.GameObjects.Container;
  private cursor!: Phaser.GameObjects.Sprite;
  private selection!: Phaser.GameObjects.Sprite;

  // Game state
  private resources: ResourceStorage = {};
  private selectedBuilding: BuildingType | null = null;
  private currentTier = 1;
  private noise: SimplexNoise;

  // Camera
  private isDragging = false;
  private dragStartX = 0;
  private dragStartY = 0;

  constructor() {
    super({ key: 'GameScene' });
    this.noise = new SimplexNoise(Date.now());
  }

  init(): void {
    // Initialize starting resources for early game
    this.resources = {
      // Tier 1 - Raw materials (generous starting amount)
      [ResourceType.ROUND_WOOD]: 200,
      [ResourceType.STONE]: 150,

      // Tier 2 - Already have some processed
      [ResourceType.PLANKS]: 50,
      [ResourceType.CHARCOAL]: 30,

      // Tier 3 - Industrial materials
      [ResourceType.IRON_ORE]: 0,
      [ResourceType.IRON]: 20,
      [ResourceType.COAL]: 20,
      [ResourceType.STEEL]: 10,

      // Tier 4 - Advanced materials
      [ResourceType.SAND]: 0,
      [ResourceType.GLASS]: 10,
      [ResourceType.WATER]: 50,
      [ResourceType.ENERGY]: 100,

      // Tier 5 - Modern materials
      [ResourceType.CONCRETE]: 0,
      [ResourceType.CRUDE_OIL]: 0,
      [ResourceType.PLASTIC]: 0,

      // Tier 6 - Future materials
      [ResourceType.GLASS_FIBER]: 0,
      [ResourceType.CARBON_FIBER]: 0,
    };
  }

  create(): void {
    this.createContainers();
    this.generateTerrain();
    this.setupCamera();
    this.setupInput();
    this.setupCursor();

    // Notify UI scene that game is ready
    this.events.emit('game-ready', {
      resources: this.resources,
      tier: this.currentTier,
    });
  }

  private createContainers(): void {
    this.terrainContainer = this.add.container(0, 0);
    this.buildingContainer = this.add.container(0, 0);
  }

  private generateTerrain(): void {
    // Generate terrain using noise
    for (let y = 0; y < this.MAP_HEIGHT; y++) {
      for (let x = 0; x < this.MAP_WIDTH; x++) {
        const terrain = this.determineTerrain(x, y);
        this.createTile(x, y, terrain);
      }
    }
  }

  private determineTerrain(x: number, y: number): TerrainType {
    // Use multiple noise layers for more interesting terrain
    const elevation = this.noise.noise2D(x * 0.08, y * 0.08);
    const moisture = this.noise.noise2D(x * 0.05 + 100, y * 0.05 + 100);
    const detail = this.noise.noise2D(x * 0.2, y * 0.2) * 0.3;

    const finalElevation = elevation + detail;

    // Sea - lowest elevation
    if (finalElevation < -0.3) {
      return TerrainType.SEA;
    }

    // Coast - transition from sea
    if (finalElevation < -0.1) {
      return TerrainType.COAST;
    }

    // Plains - mid-low elevation
    if (finalElevation < 0.2) {
      return TerrainType.PLAINS;
    }

    // Mountain - high elevation
    if (finalElevation > 0.5) {
      return TerrainType.MOUNTAIN;
    }

    // Forest - mid elevation with moisture
    if (moisture > 0) {
      return TerrainType.FOREST;
    }

    // Default to plains
    return TerrainType.PLAINS;
  }

  private createTile(x: number, y: number, terrain: TerrainType): void {
    const worldX = x * this.TILE_SIZE;
    const worldY = y * this.TILE_SIZE;

    const sprite = this.add.sprite(worldX, worldY, terrain);
    sprite.setOrigin(0, 0);

    const tile: Tile = {
      x,
      y,
      terrain,
      sprite,
    };

    this.tiles.set(`${x},${y}`, tile);
    this.terrainContainer.add(sprite);
  }

  private setupCamera(): void {
    const centerX = (this.MAP_WIDTH * this.TILE_SIZE) / 2;
    const centerY = (this.MAP_HEIGHT * this.TILE_SIZE) / 2;

    this.cameras.main.centerOn(centerX, centerY);
    this.cameras.main.setZoom(1);
    this.cameras.main.setBounds(
      0, 0,
      this.MAP_WIDTH * this.TILE_SIZE,
      this.MAP_HEIGHT * this.TILE_SIZE
    );
  }

  private setupInput(): void {
    // Mouse wheel zoom
    this.input.on('wheel', (_pointer: unknown, _gameObjects: unknown, _deltaX: unknown, deltaY: number) => {
      const zoom = this.cameras.main.zoom;
      const newZoom = zoom - deltaY * 0.001;
      this.cameras.main.setZoom(Phaser.Math.Clamp(newZoom, 0.5, 2));
    });

    // Track drag start position to distinguish click from drag
    let clickStartX = 0;
    let clickStartY = 0;
    let wasDragging = false;

    // Pointer down - track potential drag or click
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      clickStartX = pointer.x;
      clickStartY = pointer.y;
      wasDragging = false;

      if (pointer.rightButtonDown() || pointer.middleButtonDown()) {
        this.isDragging = true;
        this.dragStartX = pointer.x;
        this.dragStartY = pointer.y;
      }
    });

    // Pointer move - handle dragging and cursor
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      // Check if this is a drag (moved more than 5 pixels)
      if (this.isDragging || Math.abs(pointer.x - clickStartX) > 5 || Math.abs(pointer.y - clickStartY) > 5) {
        wasDragging = true;
      }

      if (this.isDragging) {
        const dx = pointer.x - this.dragStartX;
        const dy = pointer.y - this.dragStartY;
        this.cameras.main.scrollX -= dx / this.cameras.main.zoom;
        this.cameras.main.scrollY -= dy / this.cameras.main.zoom;
        this.dragStartX = pointer.x;
        this.dragStartY = pointer.y;
      }

      // Update cursor position
      this.updateCursor(pointer);
    });

    // Pointer up - place building or stop drag
    this.input.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      console.log('🖱️ pointerup event, buttons:', pointer.buttons, 'leftButtonReleased:', pointer.leftButtonReleased(), 'wasDragging:', wasDragging, 'selectedBuilding:', this.selectedBuilding);

      // Stop dragging
      this.isDragging = false;

      // Left click to place building (only if this was a click, not a drag)
      if (pointer.leftButtonReleased() && !wasDragging && this.selectedBuilding) {
        console.log('🖱️ Calling tryPlaceBuilding');
        this.tryPlaceBuilding(pointer);
      }
    });

    // Keyboard shortcuts
    this.input.keyboard?.on('keydown-ESC', () => {
      this.selectedBuilding = null;
      this.cursor.setVisible(false);
      this.events.emit('building-deselected');
    });
  }

  private setupCursor(): void {
    // Create default cursor using graphics
    const graphics = this.make.graphics({ x: 0, y: 0 });
    graphics.lineStyle(2, 0xffff00, 0.8);
    graphics.strokeRect(0, 0, 64, 64);
    graphics.fillStyle(0xffff00, 0.2);
    graphics.fillRect(0, 0, 64, 64);
    graphics.generateTexture('cursor_default', 64, 64);
    graphics.destroy();

    this.cursor = this.add.sprite(0, 0, 'cursor_default');
    this.cursor.setOrigin(0, 0);
    this.cursor.setVisible(false);
    this.cursor.setDepth(100);

    this.selection = this.add.sprite(0, 0, 'selection');
    this.selection.setOrigin(0, 0);
    this.selection.setVisible(false);
    this.selection.setDepth(99);
  }

  private updateCursor(pointer: Phaser.Input.Pointer): void {
    if (!this.selectedBuilding) {
      this.cursor.setVisible(false);
      return;
    }

    const worldPoint = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
    const tileX = Math.floor(worldPoint.x / this.TILE_SIZE);
    const tileY = Math.floor(worldPoint.y / this.TILE_SIZE);

    // Update cursor position
    this.cursor.setPosition(tileX * this.TILE_SIZE, tileY * this.TILE_SIZE);
    this.cursor.setVisible(true);

    // Check if placement is valid
    const canPlace = this.canPlaceBuilding(tileX, tileY, this.selectedBuilding);
    this.cursor.setTint(canPlace ? 0x00ff00 : 0xff0000);
  }

  private canPlaceBuilding(tileX: number, tileY: number, buildingType: BuildingType): boolean {
    const config = BUILDING_CONFIG[buildingType];

    // Check all tiles the building will occupy
    for (let dx = 0; dx < config.size.width; dx++) {
      for (let dy = 0; dy < config.size.height; dy++) {
        const tile = this.tiles.get(`${tileX + dx},${tileY + dy}`);
        if (!tile) {
          console.log('❌ Cannot place: tile not found at', tileX + dx, tileY + dy);
          return false;
        }
        if (tile.building) {
          console.log('❌ Cannot place: tile already has building');
          return false;
        }

        // Check terrain requirement
        if (config.terrainRequired && !config.terrainRequired.includes(tile.terrain)) {
          console.log('❌ Cannot place: wrong terrain. Need', config.terrainRequired, 'got', tile.terrain);
          return false;
        }
      }
    }

    // Check resources
    for (const [resource, amount] of Object.entries(config.constructionCost)) {
      if ((this.resources[resource] || 0) < (amount || 0)) {
        console.log('❌ Cannot place: not enough', resource, 'have', this.resources[resource], 'need', amount);
        return false;
      }
    }

    console.log('✅ Can place building at', tileX, tileY);
    return true;
  }

  private tryPlaceBuilding(pointer: Phaser.Input.Pointer): void {
    console.log('🖱️ tryPlaceBuilding called, selectedBuilding:', this.selectedBuilding);

    const worldPoint = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
    const tileX = Math.floor(worldPoint.x / this.TILE_SIZE);
    const tileY = Math.floor(worldPoint.y / this.TILE_SIZE);

    console.log('🖱️ World point:', worldPoint.x, worldPoint.y, 'Tile:', tileX, tileY);

    if (!this.selectedBuilding) return;

    if (this.canPlaceBuilding(tileX, tileY, this.selectedBuilding)) {
      this.placeBuilding(tileX, tileY, this.selectedBuilding);
    }
  }

  private placeBuilding(tileX: number, tileY: number, buildingType: BuildingType): void {
    console.log('🏗️ GameScene: Placing building', buildingType, 'at', tileX, tileY);
    const config = BUILDING_CONFIG[buildingType];

    // Deduct resources
    for (const [resource, amount] of Object.entries(config.constructionCost)) {
      this.resources[resource] -= amount || 0;
    }

    // Create building sprite
    const worldX = tileX * this.TILE_SIZE;
    const worldY = tileY * this.TILE_SIZE;
    const pixelWidth = config.size.width * this.TILE_SIZE;
    const pixelHeight = config.size.height * this.TILE_SIZE;

    const sprite = this.add.sprite(worldX, worldY, buildingType);
    sprite.setOrigin(0, 0);
    sprite.setDisplaySize(pixelWidth, pixelHeight);
    this.buildingContainer.add(sprite);

    // Create building instance
    const id = `${buildingType}-${Date.now()}`;
    const building: BuildingInstance = {
      id,
      type: buildingType,
      tileX,
      tileY,
      sprite,
      processingTimer: 0,
      isActive: false,
    };

    this.buildings.set(id, building);

    // Mark tiles as occupied
    for (let dx = 0; dx < config.size.width; dx++) {
      for (let dy = 0; dy < config.size.height; dy++) {
        const tile = this.tiles.get(`${tileX + dx},${tileY + dy}`);
        if (tile) {
          tile.building = buildingType;
          tile.buildingSprite = sprite;
        }
      }
    }

    // Notify UI of resource changes
    this.events.emit('resources-updated', this.resources);
    console.log('📤 GameScene: Emitted resources-updated', this.resources);
  }

  // Called from UIScene
  selectBuilding(buildingType: BuildingType): void {
    console.log('🎮 GameScene: Selecting building', buildingType);
    this.selectedBuilding = buildingType;
    const config = BUILDING_CONFIG[buildingType];

    console.log('🎮 Building config:', {
      name: config.name,
      size: config.size,
      tileSize: this.TILE_SIZE,
    });

    // Update cursor size
    const pixelWidth = config.size.width * this.TILE_SIZE;
    const pixelHeight = config.size.height * this.TILE_SIZE;
    const textureKey = 'cursor_' + buildingType;

    console.log('🎮 Creating cursor texture:', textureKey, pixelWidth, 'x', pixelHeight);

    // Check if texture already exists, if not create it
    if (!this.textures.exists(textureKey)) {
      const graphics = this.make.graphics({ x: 0, y: 0 });
      graphics.lineStyle(2, 0xffff00, 0.8);
      graphics.strokeRect(0, 0, pixelWidth, pixelHeight);
      graphics.fillStyle(0xffff00, 0.2);
      graphics.fillRect(0, 0, pixelWidth, pixelHeight);
      graphics.generateTexture(textureKey, pixelWidth, pixelHeight);
      graphics.destroy();
    }

    // Update cursor
    this.cursor.setTexture(textureKey);
    this.cursor.setDisplaySize(pixelWidth, pixelHeight);
    this.cursor.setVisible(true);
    console.log('🎮 Cursor visible:', this.cursor.visible, 'size:', pixelWidth, 'x', pixelHeight);
  }

  getResources(): ResourceStorage {
    return { ...this.resources };
  }

  update(_time: number, delta: number): void {
    this.updateBuildings(delta);
  }

  private updateBuildings(delta: number): void {
    for (const building of this.buildings.values()) {
      const config = BUILDING_CONFIG[building.type];

      // Skip non-producing buildings
      if (!config.inputs && !config.outputs && !config.energyProduction && !config.waterProduction) {
        continue;
      }

      building.processingTimer += delta;

      // Check if ready to produce
      if (building.processingTimer >= config.processingTime * 16.67) { // Convert ticks to ms
        building.processingTimer = 0;

        // Check if has required inputs
        let canProduce = true;

        if (config.inputs) {
          for (const [resource, amount] of Object.entries(config.inputs)) {
            if ((this.resources[resource] || 0) < (amount || 0)) {
              canProduce = false;
              break;
            }
          }
        }

        if (canProduce) {
          // Consume inputs
          if (config.inputs) {
            for (const [resource, amount] of Object.entries(config.inputs)) {
              this.resources[resource] -= amount || 0;
            }
          }

          // Produce outputs
          if (config.outputs) {
            for (const [resource, amount] of Object.entries(config.outputs)) {
              this.resources[resource] = (this.resources[resource] || 0) + (amount || 0);
            }
          }

          // Update building state
          building.isActive = true;

          // Notify UI of resource changes
          this.events.emit('resources-updated', this.resources);
        } else {
          building.isActive = false;
        }
      }

      // Visual feedback
      if (building.isActive) {
        building.sprite.setAlpha(1);
      } else {
        building.sprite.setAlpha(0.8);
      }
    }
  }
}

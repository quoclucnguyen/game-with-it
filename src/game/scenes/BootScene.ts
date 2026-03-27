/**
 * BootScene - Asset loading and procedural texture generation
 */

import Phaser from 'phaser';
import { TERRAIN_CONFIG } from '../config/terrain';
import { BUILDING_CONFIG, getBuildingIconKey, getBuildingIconPath } from '../config/buildings';
import {
  generateBuildingPixelTexture,
  generateTerrainPixelTexture,
  generateUIPixelTextures,
} from '../assets/pixelArtFactory';

export class BootScene extends Phaser.Scene {
  private progressBar!: Phaser.GameObjects.Graphics;
  private progressBox!: Phaser.GameObjects.Graphics;
  private loadingText!: Phaser.GameObjects.Text;

  constructor() {
    super({ key: 'BootScene' });
  }

  preload(): void {
    this.createLoadingUI();
    this.generatePixelArtTextures();
    this.preloadBuildingIcons();
  }

  private createLoadingUI(): void {
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;

    // Progress bar background
    this.progressBox = this.add.graphics();
    this.progressBox.fillStyle(0x222222, 0.8);
    this.progressBox.fillRect(width / 2 - 160, height / 2 - 25, 320, 50);

    // Progress bar
    this.progressBar = this.add.graphics();

    // Loading text
    this.loadingText = this.add.text(width / 2, height / 2 - 50, 'Generating Assets...', {
      font: '20px monospace',
      color: '#ffffff',
    });
    this.loadingText.setOrigin(0.5, 0.5);

    // Title
    const titleText = this.add.text(width / 2, height / 2 - 100, 'Industrial Terrain', {
      font: 'bold 32px monospace',
      color: '#00ff00',
    });
    titleText.setOrigin(0.5, 0.5);
  }

  private generatePixelArtTextures(): void {
    let loaded = 0;
    const uiTextureCount = 2;
    const total = Object.keys(TERRAIN_CONFIG).length + Object.keys(BUILDING_CONFIG).length + uiTextureCount;

    // Generate terrain textures (keys must match TerrainType values)
    Object.values(TERRAIN_CONFIG).forEach((config) => {
      generateTerrainPixelTexture(this, config.id);
      loaded++;
      this.updateProgress(loaded, total);
    });

    // Generate building textures (keys must match BuildingType values)
    Object.values(BUILDING_CONFIG).forEach((config) => {
      generateBuildingPixelTexture(this, config.id);
      loaded++;
      this.updateProgress(loaded, total);
    });

    // Generate UI textures
    loaded += generateUIPixelTextures(this);
    this.updateProgress(loaded, total);
  }

  private preloadBuildingIcons(): void {
    Object.values(BUILDING_CONFIG).forEach((config) => {
      this.load.svg(getBuildingIconKey(config.id), getBuildingIconPath(config.id));
    });
  }

  private updateProgress(current: number, total: number): void {
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;

    this.progressBar.clear();
    this.progressBar.fillStyle(0x00ff00, 1);
    this.progressBar.fillRect(
      width / 2 - 150,
      height / 2 - 15,
      (300 * current) / total,
      30
    );
  }

  create(): void {
    // Small delay to show complete progress bar
    this.time.delayedCall(500, () => {
      this.scene.start('GameScene');
      this.scene.launch('UIScene');
    });
  }
}

/**
 * Industrial Terrain Game - Main Entry Point
 * A Factorio-inspired factory building game
 */

import Phaser from 'phaser';
import { BootScene, GameScene, UIScene } from './scenes';

export const GAME_CONFIG: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 1280,
  height: 720,
  backgroundColor: '#0a0a0a',
  parent: 'game-container',
  pixelArt: true,
  antialias: false,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  physics: {
    default: 'arcade',
    arcade: {
      debug: false,
    },
  },
  scene: [BootScene, GameScene, UIScene],
};

export class IndustrialTerrainGame {
  private game: Phaser.Game | null = null;

  constructor(parentId: string = 'game-container') {
    const config = {
      ...GAME_CONFIG,
      parent: parentId,
    };
    this.game = new Phaser.Game(config);
  }

  destroy(): void {
    if (this.game) {
      this.game.destroy(true);
      this.game = null;
    }
  }

  getGame(): Phaser.Game | null {
    return this.game;
  }
}

export default IndustrialTerrainGame;

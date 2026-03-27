/**
 * UIScene - HUD overlay for building selection and resource display
 */

import Phaser from 'phaser';
import {
  BuildingType,
  BUILDING_CONFIG,
  getBuildingIconKey,
  TIER_BUILDINGS,
} from '../config/buildings';
import { ResourceType, RESOURCE_CONFIG } from '../config/resources';

interface ResourceDisplay {
  text: Phaser.GameObjects.Text;
  icon: Phaser.GameObjects.Text;
}

type BuildingButtonState = 'default' | 'hover' | 'selected';

interface GameSceneApi extends Phaser.Scene {
  selectBuilding: (buildingType: BuildingType) => void;
  getResources: () => Record<string, number>;
}

export class UIScene extends Phaser.Scene {
  private gameScene!: GameSceneApi;
  private resourceDisplays: Map<ResourceType, ResourceDisplay> = new Map();
  private buildingButtons: Phaser.GameObjects.Container[] = [];
  private selectedButton: Phaser.GameObjects.Container | null = null;
  private currentTier = 1;
  private tierTabs: Phaser.GameObjects.Text[] = [];
  private tooltip: Phaser.GameObjects.Container | null = null;

  constructor() {
    super({ key: 'UIScene' });
  }

  create(): void {
    this.gameScene = this.scene.get('GameScene') as GameSceneApi;

    this.createResourcePanel();
    this.createTierTabs();
    this.createBuildingPanel();
    this.createTooltip();
    this.setupEventListeners();
    this.createHelpText();
  }

  private createResourcePanel(): void {
    const panelWidth = 200;
    const panelHeight = 480; // Increased to fit all 18 resources

    // Background
    const bg = this.add.graphics();
    bg.fillStyle(0x1a1a1a, 0.9);
    bg.fillRoundedRect(10, 10, panelWidth, panelHeight, 8);
    bg.lineStyle(2, 0x444444, 1);
    bg.strokeRoundedRect(10, 10, panelWidth, panelHeight, 8);

    // Title
    this.add.text(20, 20, 'Resources', {
      font: 'bold 16px monospace',
      color: '#ffffff',
    });

    // Resource displays
    const startY = 50;
    const lineHeight = 22; // Slightly smaller to fit more

    Object.values(RESOURCE_CONFIG).forEach((config, index) => {
      const y = startY + index * lineHeight;

      // Icon (emoji)
      const icon = this.add.text(20, y, config.icon, {
        font: '12px monospace',
      });

      // Resource name (abbreviated if too long)
      const displayName = config.name.length > 10 ? config.name.substring(0, 10) + '..' : config.name;
      this.add.text(40, y, displayName, {
        font: '11px monospace',
        color: '#aaaaaa',
      });

      // Amount
      const text = this.add.text(panelWidth - 20, y + 1, '0', {
        font: 'bold 11px monospace',
        color: '#00ff00',
      });
      text.setOrigin(1, 0);

      this.resourceDisplays.set(config.id, { text, icon });
    });
  }

  private createTierTabs(): void {
    const startX = 220;
    const y = 10;
    const tabWidth = 60;

    for (let tier = 1; tier <= 6; tier++) {
      const x = startX + (tier - 1) * (tabWidth + 5);

      const bg = this.add.graphics();
      bg.fillStyle(tier <= this.currentTier ? 0x2a4a2a : 0x2a2a2a, 1);
      bg.fillRoundedRect(x, y, tabWidth, 30, 4);

      const text = this.add.text(x + tabWidth / 2, y + 15, `Tier ${tier}`, {
        font: 'bold 11px monospace',
        color: tier <= this.currentTier ? '#00ff00' : '#666666',
      });
      text.setOrigin(0.5, 0.5);

      // Make interactive
      const hitArea = this.add.rectangle(x, y, tabWidth, 30, 0x000000, 0);
      hitArea.setOrigin(0, 0);
      hitArea.setInteractive({ useHandCursor: true });
      hitArea.on('pointerover', () => {
        text.setColor('#ffffff');
      });
      hitArea.on('pointerout', () => {
        text.setColor(tier <= this.currentTier ? '#00ff00' : '#666666');
      });
      hitArea.on('pointerdown', () => {
        if (tier <= this.currentTier) {
          this.selectTier(tier);
        }
      });

      this.tierTabs.push(text);
    }
  }

  private selectTier(tier: number): void {
    this.currentTier = tier;
    this.updateBuildingPanel();
  }

  private createBuildingPanel(): void {
    // Panel background
    const panelX = 220;
    const panelY = 50;
    const panelWidth = 400;
    const panelHeight = 120;

    const bg = this.add.graphics();
    bg.fillStyle(0x1a1a1a, 0.9);
    bg.fillRoundedRect(panelX, panelY, panelWidth, panelHeight, 8);
    bg.lineStyle(2, 0x444444, 1);
    bg.strokeRoundedRect(panelX, panelY, panelWidth, panelHeight, 8);

    // Building buttons container
    this.updateBuildingPanel();
  }

  private updateBuildingPanel(): void {
    // Clear existing buttons
    this.buildingButtons.forEach(btn => btn.destroy());
    this.buildingButtons = [];

    const buildings = TIER_BUILDINGS[this.currentTier] || [];
    const startX = 230;
    const startY = 60;
    const buttonSize = 50;
    const padding = 10;

    buildings.forEach((buildingType, index) => {
      const row = Math.floor(index / 7);
      const col = index % 7;
      const x = startX + col * (buttonSize + padding);
      const y = startY + row * (buttonSize + padding);

      const button = this.createBuildingButton(x, y, buildingType);
      this.buildingButtons.push(button);
    });
  }

  private createBuildingButton(x: number, y: number, buildingType: BuildingType): Phaser.GameObjects.Container {
    const container = this.add.container(x, y);
    const size = 50;

    const frame = this.add.graphics();
    this.drawBuildingButtonFrame(frame, size, 'default');
    container.add(frame);

    const icon = this.add.image(size / 2, size / 2, getBuildingIconKey(buildingType));
    icon.setDisplaySize(size - 8, size - 8);
    container.add(icon);

    // Make interactive
    container.setSize(size, size);
    container.setInteractive({ useHandCursor: true });

    container.on('pointerover', () => {
      this.drawBuildingButtonFrame(frame, size, 'hover');
      this.showTooltip(buildingType, x + size + 10, y);
    });

    container.on('pointerout', () => {
      this.drawBuildingButtonFrame(frame, size, this.selectedButton === container ? 'selected' : 'default');
      this.hideTooltip();
    });

    // Store building type on container for later reference
    container.setData('buildingType', buildingType);
    container.setData('frame', frame);

    container.on('pointerdown', () => {
      this.selectBuilding(buildingType, container);
    });

    return container;
  }

  private selectBuilding(buildingType: BuildingType, button: Phaser.GameObjects.Container): void {
    console.log('🏗️ UIScene: Selecting building', buildingType);

    // Deselect previous - redraw with default border
    if (this.selectedButton) {
      const prevFrame = this.selectedButton.getData('frame') as Phaser.GameObjects.Graphics;
      this.drawBuildingButtonFrame(prevFrame, 50, 'default');
    }

    this.selectedButton = button;

    // Highlight selected
    const frame = button.getData('frame') as Phaser.GameObjects.Graphics;
    this.drawBuildingButtonFrame(frame, 50, 'selected');

    // Notify game scene
    console.log('🏗️ Calling gameScene.selectBuilding');
    this.gameScene.selectBuilding(buildingType);
  }

  private drawBuildingButtonFrame(
    graphics: Phaser.GameObjects.Graphics,
    size: number,
    state: BuildingButtonState
  ): void {
    const borderColor = state === 'default' ? 0x666666 : 0x00ff00;
    const borderWidth = state === 'default' ? 1 : 2;
    const fillAlpha = state === 'selected' ? 0.45 : 0.28;

    graphics.clear();
    graphics.fillStyle(0x0f172a, fillAlpha);
    graphics.fillRoundedRect(0, 0, size, size, 8);
    graphics.lineStyle(borderWidth, borderColor, 1);
    graphics.strokeRoundedRect(0, 0, size, size, 8);
  }

  private createTooltip(): void {
    this.tooltip = this.add.container(0, 0);
    this.tooltip.setVisible(false);
    this.tooltip.setDepth(1000);
  }

  private showTooltip(buildingType: BuildingType, x: number, y: number): void {
    if (!this.tooltip) return;

    this.tooltip.removeAll(true);
    const config = BUILDING_CONFIG[buildingType];

    const lines: string[] = [
      config.name,
      `(${config.nameVi})`,
      '',
      config.description,
    ];

    if (config.terrainRequired && config.terrainRequired.length > 0) {
      lines.push(`Terrain: ${config.terrainRequired.join(', ')}`);
    }

    if (config.constructionCost) {
      const costs = Object.entries(config.constructionCost)
        .map(([r, a]) => `${r}: ${a}`)
        .join(', ');
      lines.push(`Cost: ${costs}`);
    }

    if (config.inputs) {
      const inputs = Object.entries(config.inputs)
        .map(([r, a]) => `${r}: ${a}`)
        .join(', ');
      lines.push(`Input: ${inputs}`);
    }

    if (config.outputs) {
      const outputs = Object.entries(config.outputs)
        .map(([r, a]) => `${r}: ${a}`)
        .join(', ');
      lines.push(`Output: ${outputs}`);
    }

    // Calculate dimensions
    const padding = 10;
    const lineHeight = 16;
    const maxWidth = 250;
    const height = lines.length * lineHeight + padding * 2;

    // Background
    const bg = this.add.graphics();
    bg.fillStyle(0x000000, 0.95);
    bg.fillRoundedRect(0, 0, maxWidth, height, 8);
    bg.lineStyle(1, 0x00ff00, 1);
    bg.strokeRoundedRect(0, 0, maxWidth, height, 8);
    this.tooltip.add(bg);

    // Text
    const text = this.add.text(padding, padding, lines.join('\n'), {
      font: '12px monospace',
      color: '#ffffff',
      wordWrap: { width: maxWidth - padding * 2 },
    });
    this.tooltip.add(text);

    this.tooltip.setPosition(x, y);
    this.tooltip.setVisible(true);
  }

  private hideTooltip(): void {
    if (this.tooltip) {
      this.tooltip.setVisible(false);
    }
  }

  private setupEventListeners(): void {
    console.log('🎨 UIScene: Setting up event listeners');

    // Listen for resource updates from game scene
    this.gameScene.events.on('resources-updated', (resources: Record<string, number>) => {
      console.log('🎨 UIScene: Received resources-updated');
      this.updateResources(resources);
    });

    this.gameScene.events.on('game-ready', (data: { resources: Record<string, number>; tier: number }) => {
      console.log('🎨 UIScene: Received game-ready', data);
      this.updateResources(data.resources);
      this.currentTier = data.tier;
    });

    // Request initial resources after a short delay to ensure game is ready
    this.time.delayedCall(100, () => {
      console.log('🎨 UIScene: Requesting initial resources');
      const resources = this.gameScene.getResources?.() || {};
      console.log('🎨 UIScene: Got resources', resources);
      this.updateResources(resources);
    });
  }

  private updateResources(resources: Record<string, number>): void {
    for (const [resourceType, amount] of Object.entries(resources)) {
      const display = this.resourceDisplays.get(resourceType as ResourceType);
      if (display) {
        display.text.setText(Math.floor(amount).toString());
        // Color based on amount
        if (amount <= 0) {
          display.text.setColor('#ff6666');
        } else if (amount < 10) {
          display.text.setColor('#ffff00');
        } else {
          display.text.setColor('#00ff00');
        }
      }
    }
  }

  private createHelpText(): void {
    const helpText = [
      'Controls:',
      'Left Click - Place building',
      'Right/Mid Drag - Pan camera',
      'Mouse Wheel - Zoom',
      'ESC - Deselect building',
    ];

    this.add.text(10, 500, helpText.join('\n'), {
      font: '11px monospace',
      color: '#888888',
    });
  }
}

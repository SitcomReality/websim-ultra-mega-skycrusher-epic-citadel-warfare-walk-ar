import { Building } from './building.js';

export class BuildingManager {
    constructor() {
        this.buildings = [];
    }
    
    generateCity(count, width, height) {
        const centerX = width / 2;
        const centerY = height / 2;
        
        // Clear existing buildings
        this.buildings = [];
        
        // Four buildings in a square pattern
        const buildingSize = 120;
        const spacing = 400;
        
        // Building positions - top-left, top-right, bottom-left, bottom-right
        const positions = [
            { x: centerX - spacing, y: centerY - spacing, height: 200 },  // Shortest
            { x: centerX + spacing, y: centerY - spacing, height: 400 },   // Medium-short
            { x: centerX - spacing, y: centerY + spacing, height: 600 },   // Medium-tall
            { x: centerX + spacing, y: centerY + spacing, height: 800 }     // Tallest
        ];
        
        positions.forEach((pos, index) => {
            const colors = [
                { walls: '#1a1a2e', roof: '#16213e', accent: '#0f3460' },
                { walls: '#2a1b3d', roof: '#44318d', accent: '#8265a7' },
                { walls: '#3b2e5a', roof: '#59405f', accent: '#87556f' },
                { walls: '#1b262c', roof: '#0f4c75', accent: '#3282b8' }
            ][index % 4];
            
            this.buildings.push(new Building(pos.x, pos.y, buildingSize, buildingSize, pos.height, colors));
        });
    }
    
    getVisibleBuildings(x, y, width, height) {
        return this.buildings.filter(building => {
            return building.x + building.width > x && 
                   building.x < x + width &&
                   building.y + building.depth > y && 
                   building.y < y + height;
        });
    }
}

export { Building } from './building.js';
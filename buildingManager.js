import { Building } from './building.js';

export class BuildingManager {
    constructor() {
        this.buildings = [];
    }
    
    generateCity(count, width, height) {
        const centerX = width / 2;
        const centerY = height / 2;
        
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.pow(Math.random(), 0.5) * Math.min(width, height) * 0.4;
            const x = centerX + Math.cos(angle) * distance;
            const y = centerY + Math.sin(angle) * distance;
            
            const buildingWidth = 60 + Math.random() * 120;
            const buildingHeight = 60 + Math.random() * 120;
            const buildingDepth = 60 + Math.random() * 120;
            const stories = 1 + Math.floor(Math.random() * 15);
            
            // Create buildings with different color schemes
            const colorScheme = Math.floor(Math.random() * 4);
            const colors = [
                { walls: '#1a1a2e', roof: '#16213e', accent: '#0f3460' },
                { walls: '#2a1b3d', roof: '#44318d', accent: '#8265a7' },
                { walls: '#3b2e5a', roof: '#59405f', accent: '#87556f' },
                { walls: '#1b262c', roof: '#0f4c75', accent: '#3282b8' }
            ][colorScheme];
            
            this.buildings.push(new Building(x, y, buildingWidth, buildingDepth, stories * 20, colors));
        }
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


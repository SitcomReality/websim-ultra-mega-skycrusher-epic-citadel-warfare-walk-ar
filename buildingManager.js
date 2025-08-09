import { Building } from './building.js';

export class BuildingManager {
    constructor() {
        this.buildings = [];
    }
    
    generateCity(count, width, height) {
        const centerX = width / 2;
        const centerY = height / 2;
        
        // Add some larger buildings in the center
        const centralBuildings = [
            { x: centerX, y: centerY, w: 200, h: 200, d: 200, stories: 25 },
            { x: centerX - 300, y: centerY - 200, w: 150, h: 150, d: 150, stories: 20 },
            { x: centerX + 250, y: centerY + 150, w: 180, h: 180, d: 180, stories: 22 },
            { x: centerX - 150, y: centerY + 300, w: 160, h: 160, d: 160, stories: 18 },
            { x: centerX + 100, y: centerY - 300, w: 140, h: 140, d: 140, stories: 16 }
        ];
        
        centralBuildings.forEach(b => {
            const colorScheme = Math.floor(Math.random() * 4);
            const colors = [
                { walls: '#1a1a2e', roof: '#16213e', accent: '#0f3460' },
                { walls: '#2a1b3d', roof: '#44318d', accent: '#8265a7' },
                { walls: '#3b2e5a', roof: '#59405f', accent: '#87556f' },
                { walls: '#1b262c', roof: '#0f4c75', accent: '#3282b8' }
            ][colorScheme];
            
            this.buildings.push(new Building(b.x, b.y, b.w, b.d, b.stories * 20, colors));
        });
        
        // Generate surrounding smaller buildings
        for (let i = 0; i < count - 5; i++) {
            const angle = Math.random() * Math.PI * 2;
            const distance = 200 + Math.pow(Math.random(), 0.5) * Math.min(width, height) * 0.3;
            const x = centerX + Math.cos(angle) * distance;
            const y = centerY + Math.sin(angle) * distance;
            
            const buildingWidth = 40 + Math.random() * 80;
            const buildingHeight = 40 + Math.random() * 80;
            const buildingDepth = 40 + Math.random() * 80;
            const stories = 1 + Math.floor(Math.random() * 12);
            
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
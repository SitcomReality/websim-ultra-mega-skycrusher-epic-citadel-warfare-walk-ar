import { Building } from './building.js';

export class BuildingManager {
    constructor() {
        this.buildings = [];
    }
    
    generateCity(count, width, height) {
        const centerX = width / 2;
        const centerY = height / 2;
        
        // Add mega skyscrapers in the center
        const megaBuildings = [
            { x: centerX - 100, y: centerY - 100, w: 120, h: 120, d: 120, stories: 35 },
            { x: centerX + 50, y: centerY - 80, w: 100, h: 100, d: 100, stories: 30 },
            { x: centerX - 200, y: centerY + 50, w: 110, h: 110, d: 110, stories: 28 },
            { x: centerX + 150, y: centerY + 100, w: 90, h: 90, d: 90, stories: 25 },
            { x: centerX - 50, y: centerY + 150, w: 95, h: 95, d: 95, stories: 22 },
            { x: centerX + 80, y: centerY - 200, w: 85, h: 85, d: 85, stories: 20 }
        ];
        
        megaBuildings.forEach(b => {
            const colorScheme = Math.floor(Math.random() * 4);
            const colors = [
                { walls: '#0f0f23', roof: '#1a1a2e', accent: '#2a2a3e' },
                { walls: '#1a0b2e', roof: '#2a1b3d', accent: '#3a2b4d' },
                { walls: '#2e0b1a', roof: '#3e1a2a', accent: '#4e2a3a' },
                { walls: '#0b1a2e', roof: '#1a2a3e', accent: '#2a3a4e' }
            ][colorScheme];
            
            this.buildings.push(new Building(b.x, b.y, b.w, b.d, b.stories * 25, colors));
        });
        
        // Generate mid-size buildings in rings around center
        const ringDistance = 400;
        for (let ring = 0; ring < 3; ring++) {
            const buildingsInRing = 8 + ring * 4;
            const ringRadius = ringDistance + ring * 200;
            
            for (let i = 0; i < buildingsInRing; i++) {
                const angle = (i / buildingsInRing) * Math.PI * 2;
                const distance = ringRadius + (Math.random() - 0.5) * 100;
                const x = centerX + Math.cos(angle) * distance;
                const y = centerY + Math.sin(angle) * distance;
                
                const buildingWidth = 60 + Math.random() * 40;
                const buildingHeight = 60 + Math.random() * 40;
                const buildingDepth = 60 + Math.random() * 40;
                const stories = 8 + Math.floor(Math.random() * 15);
                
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
        
        // Generate smaller buildings in outer areas
        for (let i = 0; i < count - 50; i++) {
            const angle = Math.random() * Math.PI * 2;
            const distance = 600 + Math.pow(Math.random(), 0.3) * Math.min(width, height) * 0.4;
            const x = centerX + Math.cos(angle) * distance;
            const y = centerY + Math.sin(angle) * distance;
            
            const buildingWidth = 30 + Math.random() * 30;
            const buildingHeight = 30 + Math.random() * 30;
            const buildingDepth = 30 + Math.random() * 30;
            const stories = 3 + Math.floor(Math.random() * 10);
            
            const colorScheme = Math.floor(Math.random() * 4);
            const colors = [
                { walls: '#1a1a2e', roof: '#16213e', accent: '#0f3460' },
                { walls: '#2a1b3d', roof: '#44318d', accent: '#8265a7' },
                { walls: '#3b2e5a', roof: '#59405f', accent: '#87556f' },
                { walls: '#1b262c', roof: '#0f4c75', accent: '#3282b8' }
            ][colorScheme];
            
            this.buildings.push(new Building(x, y, buildingWidth, buildingDepth, stories * 15, colors));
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
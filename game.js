import { BuildingManager } from './buildingManager.js';
import { Player } from './player.js';
import { Camera } from './camera.js';
import { InputManager } from './inputManager.js';

class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        
        this.camera = new Camera(0, 0, this.width, this.height);
        this.player = new Player(0, 0);
        this.buildings = new BuildingManager();
        this.input = new InputManager(this.canvas);
        
        this.buildings.generateCity(50, 5000, 5000);
        
        this.lastTime = 0;
        this.init();
    }
    
    init() {
        window.addEventListener('resize', () => this.resize());
        this.gameLoop(0);
    }
    
    resize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        this.camera.resize(this.width, this.height);
    }
    
    update(deltaTime) {
        this.player.update(deltaTime, this.input.keys);
        this.camera.follow(this.player.x, this.player.y);
        this.input.update(deltaTime);
    }
    
    render() {
        this.ctx.fillStyle = '#0a0a0a';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        this.ctx.save();
        this.camera.applyTransform(this.ctx);
        
        // Draw buildings in depth order
        const visibleBuildings = this.buildings.getVisibleBuildings(
            this.camera.x - this.width/2, 
            this.camera.y - this.height/2,
            this.width, 
            this.height
        );
        
        visibleBuildings.sort((a, b) => a.sortOrder - b.sortOrder);
        
        visibleBuildings.forEach(building => {
            building.render(this.ctx, this.camera);
        });
        
        this.player.render(this.ctx);
        
        this.ctx.restore();
    }
    
    gameLoop(currentTime) {
        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;
        
        this.update(deltaTime);
        this.render();
        
        requestAnimationFrame((time) => this.gameLoop(time));
    }
}

// Start the game
new Game();


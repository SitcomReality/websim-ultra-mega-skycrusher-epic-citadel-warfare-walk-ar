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
        // Draw gradient sky
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
        gradient.addColorStop(0, '#1a1a2e');
        gradient.addColorStop(0.5, '#16213e');
        gradient.addColorStop(1, '#0f0f1e');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        // Add fog effect
        this.ctx.save();
        const fogGradient = this.ctx.createRadialGradient(
            this.width/2, this.height/2, 0,
            this.width/2, this.height/2, Math.max(this.width, this.height)
        );
        fogGradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
        fogGradient.addColorStop(0.7, 'rgba(0, 0, 0, 0.3)');
        fogGradient.addColorStop(1, 'rgba(0, 0, 0, 0.8)');
        this.ctx.fillStyle = fogGradient;
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        this.camera.applyTransform(this.ctx);
        
        // Draw ground grid
        this.ctx.strokeStyle = 'rgba(255, 0, 64, 0.1)';
        this.ctx.lineWidth = 1;
        const gridSize = 100;
        const startX = Math.floor((this.camera.x - this.width/2) / gridSize) * gridSize;
        const startY = Math.floor((this.camera.y - this.height/2) / gridSize) * gridSize;
        
        for (let x = startX; x < this.camera.x + this.width/2; x += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, this.camera.y - this.height/2);
            this.ctx.lineTo(x, this.camera.y + this.height/2);
            this.ctx.stroke();
        }
        
        for (let y = startY; y < this.camera.y + this.height/2; y += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(this.camera.x - this.width/2, y);
            this.ctx.lineTo(this.camera.x + this.width/2, y);
            this.ctx.stroke();
        }
        
        // Draw buildings in depth order
        const visibleBuildings = this.buildings.getVisibleBuildings(
            this.camera.x - this.width, 
            this.camera.y - this.height,
            this.width * 2, 
            this.height * 2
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
export class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.radius = 8;
        this.speed = 200;
        this.vx = 0;
        this.vy = 0;
    }
    
    update(deltaTime, keys) {
        this.vx = 0;
        this.vy = 0;
        
        if (keys.w) this.vy = -this.speed;
        if (keys.s) this.vy = this.speed;
        if (keys.a) this.vx = -this.speed;
        if (keys.d) this.vx = this.speed;
        
        // Normalize diagonal movement
        if (this.vx !== 0 && this.vy !== 0) {
            this.vx *= 0.707;
            this.vy *= 0.707;
        }
        
        this.x += this.vx * (deltaTime / 1000);
        this.y += this.vy * (deltaTime / 1000);
    }
    
    render(ctx) {
        ctx.fillStyle = '#ff0040';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Glow effect
        ctx.shadowColor = '#ff0040';
        ctx.shadowBlur = 20;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}


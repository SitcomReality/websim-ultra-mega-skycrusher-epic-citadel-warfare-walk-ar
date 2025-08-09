export class Camera {
    constructor(x, y, width, height) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.smoothing = 0.1;
    }
    
    follow(x, y) {
        const targetX = x;
        const targetY = y;
        
        this.x += (targetX - this.x) * this.smoothing;
        this.y += (targetY - this.y) * this.smoothing;
    }
    
    applyTransform(ctx) {
        ctx.translate(this.width / 2 - this.x, this.height / 2 - this.y);
    }
    
    resize(width, height) {
        this.width = width;
        this.height = height;
    }
}


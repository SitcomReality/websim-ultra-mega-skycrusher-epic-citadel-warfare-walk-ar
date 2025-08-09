export class Building {
    constructor(x, y, width, depth, height, colors) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.depth = depth;
        this.height = height;
        this.colors = colors;
        this.sortOrder = y + depth; // For depth sorting
    }
    
    render(ctx, camera) {
        const screenX = this.x - camera.x;
        const screenY = this.y - camera.y;
        
        // Calculate perspective offset based on camera position
        const perspectiveX = (camera.x - this.x - this.width/2) * 0.1;
        const perspectiveY = (camera.y - this.y - this.depth/2) * 0.1;
        
        // Draw building base
        ctx.fillStyle = this.colors.walls;
        ctx.fillRect(screenX, screenY, this.width, this.depth);
        
        // Draw building sides with perspective
        // Front face
        ctx.fillStyle = this.colors.walls;
        ctx.beginPath();
        ctx.moveTo(screenX, screenY);
        ctx.lineTo(screenX + this.width, screenY);
        ctx.lineTo(screenX + this.width + perspectiveX, screenY - this.height + perspectiveY);
        ctx.lineTo(screenX + perspectiveX, screenY - this.height + perspectiveY);
        ctx.closePath();
        ctx.fill();
        
        // Side face
        ctx.fillStyle = this.colors.accent;
        ctx.beginPath();
        ctx.moveTo(screenX + this.width, screenY);
        ctx.lineTo(screenX + this.width, screenY + this.depth);
        ctx.lineTo(screenX + this.width + perspectiveX, screenY + this.depth - this.height + perspectiveY);
        ctx.lineTo(screenX + this.width + perspectiveX, screenY - this.height + perspectiveY);
        ctx.closePath();
        ctx.fill();
        
        // Roof
        ctx.fillStyle = this.colors.roof;
        ctx.beginPath();
        ctx.moveTo(screenX + perspectiveX, screenY - this.height + perspectiveY);
        ctx.lineTo(screenX + this.width + perspectiveX, screenY - this.height + perspectiveY);
        ctx.lineTo(screenX + this.width + perspectiveX, screenY + this.depth - this.height + perspectiveY);
        ctx.lineTo(screenX + perspectiveX, screenY + this.depth - this.height + perspectiveY);
        ctx.closePath();
        ctx.fill();
        
        // Windows
        this.renderWindows(ctx, screenX, screenY, perspectiveX, perspectiveY);
    }
    
    renderWindows(ctx, screenX, screenY, perspectiveX, perspectiveY) {
        const windowSize = 6;
        const windowGap = 12;
        
        ctx.fillStyle = '#ffff00';
        
        // Front windows
        for (let wx = windowGap; wx < this.width - windowSize; wx += windowGap) {
            for (let wy = windowGap; wy < this.height - windowSize; wy += windowGap) {
                const windowX = screenX + wx + perspectiveX * (wy / this.height);
                const windowY = screenY - wy + perspectiveY * (wy / this.height);
                
                if (Math.random() > 0.3) { // Some windows are dark
                    ctx.fillRect(windowX, windowY, windowSize, windowSize);
                }
            }
        }
        
        // Side windows
        for (let wx = 0; wx < this.depth; wx += windowGap) {
            for (let wy = windowGap; wy < this.height - windowSize; wy += windowGap) {
                const windowX = screenX + this.width + perspectiveX * (wx / this.depth);
                const windowY = screenY + wx - wy + perspectiveY * (wx / this.depth);
                
                if (Math.random() > 0.3) {
                    ctx.fillRect(windowX, windowY, windowSize, windowSize);
                }
            }
        }
    }
}


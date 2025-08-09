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
        const perspectiveScale = 0.3; // How much the roof moves
        
        // Calculate offset based on camera position relative to building center
        const buildingCenterX = this.x + this.width / 2;
        const buildingCenterY = this.y + this.depth / 2;
        
        const deltaX = camera.x - buildingCenterX;
        const deltaY = camera.y - buildingCenterY;
        
        const perspectiveX = deltaX * perspectiveScale;
        const perspectiveY = deltaY * perspectiveScale;
        
        // Calculate wall heights based on perspective
        const frontHeight = this.height * (1 + Math.min(0, deltaY * 0.001));
        const backHeight = this.height * (1 - Math.max(0, deltaY * 0.001));
        
        // Draw building base (floor)
        ctx.fillStyle = '#111';
        ctx.fillRect(screenX, screenY, this.width, this.depth);
        
        // Draw front wall (dynamic height)
        const wallGradient = ctx.createLinearGradient(screenX, screenY - frontHeight, screenX, screenY);
        wallGradient.addColorStop(0, this.colors.walls);
        wallGradient.addColorStop(1, this.colors.accent);
        
        ctx.fillStyle = wallGradient;
        ctx.beginPath();
        ctx.moveTo(screenX, screenY);
        ctx.lineTo(screenX + this.width, screenY);
        ctx.lineTo(screenX + this.width + perspectiveX, screenY - frontHeight + perspectiveY);
        ctx.lineTo(screenX + perspectiveX, screenY - frontHeight + perspectiveY);
        ctx.closePath();
        ctx.fill();
        
        // Draw side wall (dynamic height)
        const sideGradient = ctx.createLinearGradient(
            screenX + this.width, screenY - backHeight,
            screenX + this.width, screenY
        );
        sideGradient.addColorStop(0, this.colors.accent);
        sideGradient.addColorStop(1, this.colors.walls);
        
        ctx.fillStyle = sideGradient;
        ctx.beginPath();
        ctx.moveTo(screenX + this.width, screenY);
        ctx.lineTo(screenX + this.width, screenY + this.depth);
        ctx.lineTo(screenX + this.width + perspectiveX, screenY + this.depth - backHeight + perspectiveY);
        ctx.lineTo(screenX + this.width + perspectiveX, screenY - frontHeight + perspectiveY);
        ctx.closePath();
        ctx.fill();
        
        // Draw roof (moves based on perspective)
        ctx.fillStyle = this.colors.roof;
        ctx.beginPath();
        ctx.moveTo(screenX + perspectiveX, screenY - frontHeight + perspectiveY);
        ctx.lineTo(screenX + this.width + perspectiveX, screenY - frontHeight + perspectiveY);
        ctx.lineTo(screenX + this.width + perspectiveX, screenY + this.depth - backHeight + perspectiveY);
        ctx.lineTo(screenX + perspectiveX, screenY + this.depth - backHeight + perspectiveY);
        ctx.closePath();
        ctx.fill();
        
        // Add edge highlights
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(screenX, screenY);
        ctx.lineTo(screenX + this.width, screenY);
        ctx.lineTo(screenX + this.width, screenY + this.depth);
        ctx.stroke();
        
        // Windows
        this.renderWindows(ctx, screenX, screenY, perspectiveX, perspectiveY, deltaX, deltaY);
    }
    
    renderWindows(ctx, screenX, screenY, perspectiveX, perspectiveY, deltaX, deltaY) {
        const windowSize = 4;
        const windowGap = 12;
        const windowRows = Math.floor(this.height / windowGap);
        
        // Front windows
        for (let row = 0; row < windowRows; row++) {
            const wy = row * windowGap;
            const windowY = screenY - wy + perspectiveY * (wy / this.height);
            
            // Calculate visible windows based on camera angle
            const visibleWindows = Math.floor(this.width / windowGap) - 1;
            
            for (let col = 0; col < visibleWindows; col++) {
                const wx = (col + 1) * windowGap;
                const windowX = screenX + wx + perspectiveX * (wy / this.height);
                
                // Only render windows facing the camera
                if (Math.random() > 0.2) {
                    const brightness = Math.max(0.3, 1 - Math.abs(deltaY) * 0.001);
                    ctx.fillStyle = `rgba(255, 255, ${Math.floor(brightness * 100)}, ${brightness})`;
                    ctx.fillRect(windowX, windowY, windowSize, windowSize);
                }
            }
        }
        
        // Side windows
        const sideWindowRows = Math.floor(this.height / windowGap);
        const sideWindows = Math.floor(this.depth / windowGap);
        
        for (let row = 0; row < sideWindowRows; row++) {
            const wy = row * windowGap;
            const windowY = screenY - wy + perspectiveY * (wy / this.height);
            
            for (let col = 0; col < sideWindows; col++) {
                const wx = col * windowGap;
                const windowX = screenX + this.width + perspectiveX * (wx / this.depth);
                const adjustedY = screenY + wx - wy + perspectiveY * (wx / this.depth);
                
                if (Math.random() > 0.3) {
                    const brightness = Math.max(0.3, 1 - Math.abs(deltaX) * 0.001);
                    ctx.fillStyle = `rgba(255, ${Math.floor(brightness * 150)}, 100, ${brightness})`;
                    ctx.fillRect(windowX, adjustedY, windowSize, windowSize);
                }
            }
        }
    }
}
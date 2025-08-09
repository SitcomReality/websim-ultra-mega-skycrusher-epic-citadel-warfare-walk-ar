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
        
        // Use the center of screen as perspective origin
        const perspectiveOriginX = camera.width / 2;
        const perspectiveOriginY = camera.height / 2;
        
        // Calculate distance from screen center to building
        const buildingScreenCenterX = screenX + this.width / 2;
        const buildingScreenCenterY = screenY + this.depth / 2;
        
        const deltaX = buildingScreenCenterX - perspectiveOriginX;
        const deltaY = buildingScreenCenterY - perspectiveOriginY;
        
        // Check if player is inside building footprint
        const isInside = camera.x >= this.x && 
                        camera.x <= this.x + this.width && 
                        camera.y >= this.y && 
                        camera.y <= this.y + this.depth;
        
        // Perspective intensity based on distance
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        const perspectiveScale = isInside ? 0 : Math.min(0.3, distance * 0.0008);
        
        // Calculate roof offset based on screen center
        const roofOffsetX = deltaX * perspectiveScale;
        const roofOffsetY = deltaY * perspectiveScale;
        
        // Calculate corner positions for the roof (use screen coordinates)
        const roofLeft = screenX + roofOffsetX;
        const roofTop = screenY - this.height + roofOffsetY;
        const roofRight = screenX + this.width + roofOffsetX;
        const roofBottom = screenY + this.depth - this.height + roofOffsetY;
        
        // Draw building base (floor)
        ctx.fillStyle = '#111';
        ctx.fillRect(screenX, screenY, this.width, this.depth);
        
        // Draw front wall - connects bottom-front to top-front corners
        const wallGradient = ctx.createLinearGradient(screenX, screenY - this.height, screenX, screenY);
        wallGradient.addColorStop(0, this.colors.walls);
        wallGradient.addColorStop(1, this.colors.accent);
        
        ctx.fillStyle = wallGradient;
        ctx.beginPath();
        ctx.moveTo(screenX, screenY); // Bottom-left front
        ctx.lineTo(screenX + this.width, screenY); // Bottom-right front
        ctx.lineTo(roofRight, roofTop); // Top-right front
        ctx.lineTo(roofLeft, roofTop); // Top-left front
        ctx.closePath();
        ctx.fill();
        
        // Draw side wall - connects bottom-right to top-right corners
        const sideGradient = ctx.createLinearGradient(
            screenX + this.width, screenY - this.height,
            screenX + this.width, screenY
        );
        sideGradient.addColorStop(0, this.colors.accent);
        sideGradient.addColorStop(1, this.colors.walls);
        
        ctx.fillStyle = sideGradient;
        ctx.beginPath();
        ctx.moveTo(screenX + this.width, screenY); // Bottom-right front
        ctx.lineTo(screenX + this.width, screenY + this.depth); // Bottom-right back
        ctx.lineTo(roofRight, roofBottom); // Top-right back
        ctx.lineTo(roofRight, roofTop); // Top-right front
        ctx.closePath();
        ctx.fill();
        
        // Draw back wall - connects bottom-back to top-back corners
        ctx.fillStyle = this.colors.walls;
        ctx.beginPath();
        ctx.moveTo(screenX, screenY + this.depth); // Bottom-left back
        ctx.lineTo(screenX + this.width, screenY + this.depth); // Bottom-right back
        ctx.lineTo(roofRight, roofBottom); // Top-right back
        ctx.lineTo(roofLeft, roofBottom); // Top-left back
        ctx.closePath();
        ctx.fill();
        
        // Draw remaining side wall - connects bottom-left to top-left corners
        ctx.fillStyle = this.colors.accent;
        ctx.beginPath();
        ctx.moveTo(screenX, screenY); // Bottom-left front
        ctx.lineTo(screenX, screenY + this.depth); // Bottom-left back
        ctx.lineTo(roofLeft, roofBottom); // Top-left back
        ctx.lineTo(roofLeft, roofTop); // Top-left front
        ctx.closePath();
        ctx.fill();
        
        // Draw roof - always rectangular
        ctx.fillStyle = this.colors.roof;
        ctx.beginPath();
        ctx.moveTo(roofLeft, roofTop);
        ctx.lineTo(roofRight, roofTop);
        ctx.lineTo(roofRight, roofBottom);
        ctx.lineTo(roofLeft, roofBottom);
        ctx.closePath();
        ctx.fill();
        
        // Add edge highlights
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(screenX, screenY);
        ctx.lineTo(screenX + this.width, screenY);
        ctx.lineTo(screenX + this.width, screenY + this.depth);
        ctx.lineTo(screenX, screenY + this.depth);
        ctx.closePath();
        ctx.stroke();
        
        // Windows
        this.renderWindows(ctx, screenX, screenY, roofOffsetX, roofOffsetY, deltaX, deltaY);
    }
    
    renderWindows(ctx, screenX, screenY, roofOffsetX, roofOffsetY, deltaX, deltaY) {
        const windowSize = 4;
        const windowGap = 12;
        const windowRows = Math.floor(this.height / windowGap);
        
        // Front windows
        for (let row = 0; row < windowRows; row++) {
            const wy = row * windowGap;
            const windowY = screenY - wy + roofOffsetY * (wy / this.height);
            
            // Calculate visible windows based on camera angle
            const visibleWindows = Math.floor(this.width / windowGap) - 1;
            
            for (let col = 0; col < visibleWindows; col++) {
                const wx = (col + 1) * windowGap;
                const windowX = screenX + wx + roofOffsetX * (wy / this.height);
                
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
            const windowY = screenY - wy + roofOffsetY * (wy / this.height);
            
            for (let col = 0; col < sideWindows; col++) {
                const wx = col * windowGap;
                const windowX = screenX + this.width + roofOffsetX * (wx / this.depth);
                const adjustedY = screenY + wx - wy + roofOffsetY * (wx / this.depth);
                
                if (Math.random() > 0.3) {
                    const brightness = Math.max(0.3, 1 - Math.abs(deltaX) * 0.001);
                    ctx.fillStyle = `rgba(255, ${Math.floor(brightness * 150)}, 100, ${brightness})`;
                    ctx.fillRect(windowX, adjustedY, windowSize, windowSize);
                }
            }
        }
    }
}
export class InputManager {
    constructor(canvas) {
        this.keys = {};
        this.canvas = canvas;
        
        this.setupKeyboardControls();
        this.setupMobileControls();
    }
    
    setupKeyboardControls() {
        window.addEventListener('keydown', (e) => {
            this.keys[e.key.toLowerCase()] = true;
        });
        
        window.addEventListener('keyup', (e) => {
            this.keys[e.key.toLowerCase()] = false;
        });
    }
    
    async setupMobileControls() {
        if ('ontouchstart' in window) {
            const { default: nipplejs } = await import('nipplejs');
            
            const zone = document.createElement('div');
            zone.style.position = 'fixed';
            zone.style.bottom = '100px';
            zone.style.left = '100px';
            zone.style.width = '120px';
            zone.style.height = '120px';
            zone.style.zIndex = '1000';
            document.body.appendChild(zone);
            
            const manager = nipplejs.create({
                zone: zone,
                mode: 'static',
                position: { left: '50%', top: '50%' },
                color: '#ff0040',
                size: 100
            });
            
            manager.on('move', (evt, data) => {
                const force = data.force || 0;
                const angle = data.angle.radian;
                
                this.keys.w = Math.cos(angle) * force > 0.5;
                this.keys.s = Math.cos(angle) * force < -0.5;
                this.keys.a = Math.sin(angle) * force < -0.5;
                this.keys.d = Math.sin(angle) * force > 0.5;
            });
            
            manager.on('end', () => {
                this.keys.w = this.keys.a = this.keys.s = this.keys.d = false;
            });
        }
    }
    
    update(deltaTime) {
        // Additional input handling can go here
    }
}


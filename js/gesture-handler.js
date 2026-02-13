export class GestureHandler {
    constructor(canvas, onSwipe) {
        this.canvas = canvas;
        this.onSwipe = onSwipe;

        this.touchStart = null;
        this.touchEnd = null;
        this.startTime = null;
        this.endTime = null;

        this.forceMultiplier = 0.0005;

        this.setupListeners();
    }

    setupListeners() {
        // Touch events para móvil
        this.canvas.addEventListener('touchstart', this.handleTouchStart.bind(this), { passive: false });
        this.canvas.addEventListener('touchmove', this.handleTouchMove.bind(this), { passive: false });
        this.canvas.addEventListener('touchend', this.handleTouchEnd.bind(this), { passive: false });

        // Mouse events para testing en desktop
        this.canvas.addEventListener('mousedown', this.handleMouseDown.bind(this));
        this.canvas.addEventListener('mousemove', this.handleMouseMove.bind(this));
        this.canvas.addEventListener('mouseup', this.handleMouseUp.bind(this));
    }

    // Touch events
    handleTouchStart(e) {
        e.preventDefault();
        const touch = e.touches[0];
        this.touchStart = { x: touch.clientX, y: touch.clientY };
        this.startTime = Date.now();
    }

    handleTouchMove(e) {
        e.preventDefault();
        if (!this.touchStart) return;

        const touch = e.touches[0];
        this.touchEnd = { x: touch.clientX, y: touch.clientY };
    }

    handleTouchEnd(e) {
        e.preventDefault();
        if (!this.touchStart) return;

        this.endTime = Date.now();

        if (!this.touchEnd) {
            this.touchEnd = this.touchStart;
        }

        this.calculateAndApplyForce();

        // Reset
        this.touchStart = null;
        this.touchEnd = null;
    }

    // Mouse events (para testing)
    handleMouseDown(e) {
        this.touchStart = { x: e.clientX, y: e.clientY };
        this.startTime = Date.now();
    }

    handleMouseMove(e) {
        if (!this.touchStart) return;
        this.touchEnd = { x: e.clientX, y: e.clientY };
    }

    handleMouseUp(e) {
        if (!this.touchStart) return;

        this.endTime = Date.now();

        if (!this.touchEnd) {
            this.touchEnd = { x: e.clientX, y: e.clientY };
        }

        this.calculateAndApplyForce();

        // Reset
        this.touchStart = null;
        this.touchEnd = null;
    }

    calculateAndApplyForce() {
        const dx = this.touchEnd.x - this.touchStart.x;
        const dy = this.touchEnd.y - this.touchStart.y;
        const dt = this.endTime - this.startTime;

        // Evitar división por cero
        if (dt === 0) return;

        // Calcular velocidad en píxeles/segundo
        const velocityX = (dx / dt) * 1000;
        const velocityY = (dy / dt) * 1000;

        // Convertir a fuerza para Matter.js
        const force = {
            x: velocityX * this.forceMultiplier,
            y: velocityY * this.forceMultiplier
        };

        // Llamar callback con la fuerza y posición inicial
        this.onSwipe(force, this.touchStart);
    }
}

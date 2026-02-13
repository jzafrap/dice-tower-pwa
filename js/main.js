import { PhysicsEngine } from './physics-engine.js';
import { Dice } from './dice.js';
import { DiceRenderer } from './renderer.js';
import { GestureHandler } from './gesture-handler.js';
import { RestDetector } from './utils.js';
import { SoundManager } from './sound-manager.js';

class GameManager {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.resultDiv = document.getElementById('result');
        this.resultValue = document.getElementById('resultValue');
        this.soundToggleBtn = document.getElementById('soundToggle');

        this.state = 'IDLE'; // IDLE, ROLLING, SHOWING_RESULT

        this.physicsEngine = null;
        this.dice1 = null;
        this.dice2 = null;
        this.renderer = null;
        this.gestureHandler = null;
        this.restDetector = null;
        this.soundManager = null;

        this.init();
    }

    init() {
        // Configurar canvas fullscreen
        this.resizeCanvas();

        // Crear sistema de sonido
        this.soundManager = new SoundManager();

        // Crear motor de física con callback de colisión
        this.physicsEngine = new PhysicsEngine(
            this.canvas.width,
            this.canvas.height,
            this.onCollision.bind(this)
        );

        // Crear dados en posiciones iniciales
        const centerY = this.canvas.height / 2;
        const dice1X = this.canvas.width / 3;
        const dice2X = (this.canvas.width / 3) * 2;

        this.dice1 = new Dice(dice1X, centerY);
        this.dice2 = new Dice(dice2X, centerY);

        // Añadir dados al mundo físico
        this.physicsEngine.addBody(this.dice1.body);
        this.physicsEngine.addBody(this.dice2.body);

        // Crear renderer
        this.renderer = new DiceRenderer(this.canvas);

        // Crear gesture handler
        this.gestureHandler = new GestureHandler(this.canvas, this.onSwipe.bind(this));

        // Crear rest detector
        this.restDetector = new RestDetector();

        // Setup resize handler
        window.addEventListener('resize', this.onResize.bind(this));

        // Setup sound toggle button
        this.soundToggleBtn.addEventListener('click', () => {
            const enabled = this.soundManager.toggle();
            this.soundToggleBtn.classList.toggle('muted', !enabled);
            console.log('Sound:', enabled ? 'ON' : 'OFF');
        });

        // Iniciar game loop
        this.gameLoop();

        console.log('Dice Tower initialized. Swipe to roll!');
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    onSwipe(force, startPos) {
        // Solo permitir swipe si está en estado IDLE
        if (this.state !== 'IDLE') return;

        console.log('Swipe detected!', force);

        // Inicializar sonido en primera interacción
        this.soundManager.init();

        // Reproducir sonido de lanzamiento
        this.soundManager.playThrowSound();

        // Aplicar fuerza a ambos dados
        this.dice1.applyForce(force);
        this.dice2.applyForce(force);

        // Cambiar estado
        this.state = 'ROLLING';

        // Reset rest detector
        this.restDetector.reset();
    }

    onCollision(velocity, isDiceCollision) {
        // Reproducir sonido de impacto
        this.soundManager.playImpact(velocity, isDiceCollision);
    }

    gameLoop() {
        // Update
        if (this.state === 'ROLLING') {
            // Actualizar física
            this.physicsEngine.update();

            // Verificar si los dados están en reposo
            if (this.restDetector.areDiceAtRest(this.dice1, this.dice2)) {
                const value1 = this.dice1.getValue();
                const value2 = this.dice2.getValue();
                this.showResult(value1, value2);
            }
        }

        // Render
        this.renderer.clear();
        this.renderer.drawDice(this.dice1);
        this.renderer.drawDice(this.dice2);

        // Continuar loop
        requestAnimationFrame(this.gameLoop.bind(this));
    }

    showResult(value1, value2) {
        const sum = value1 + value2;

        console.log(`Result: ${value1} + ${value2} = ${sum}`);

        // Mostrar resultado
        this.resultValue.textContent = sum;
        this.resultDiv.classList.add('show');
        this.resultDiv.classList.add('animate');

        // Vibración (si está disponible)
        if (navigator.vibrate) {
            navigator.vibrate([100, 50, 100]);
        }

        // Cambiar estado
        this.state = 'SHOWING_RESULT';

        // Ocultar resultado después de 3 segundos
        setTimeout(() => {
            this.resultDiv.classList.remove('show');
            this.resultDiv.classList.remove('animate');
            this.state = 'IDLE';
        }, 3000);
    }

    onResize() {
        // Actualizar dimensiones del canvas
        const oldWidth = this.canvas.width;
        const oldHeight = this.canvas.height;

        this.resizeCanvas();
        this.renderer.resize(this.canvas.width, this.canvas.height);

        // Recrear física con nuevas dimensiones
        const dice1Pos = this.dice1.body.position;
        const dice2Pos = this.dice2.body.position;

        // Escalar posiciones proporcionalmente
        const scaleX = this.canvas.width / oldWidth;
        const scaleY = this.canvas.height / oldHeight;

        Matter.Body.setPosition(this.dice1.body, {
            x: dice1Pos.x * scaleX,
            y: dice1Pos.y * scaleY
        });

        Matter.Body.setPosition(this.dice2.body, {
            x: dice2Pos.x * scaleX,
            y: dice2Pos.y * scaleY
        });

        // Recrear paredes
        this.physicsEngine.clear();
        this.physicsEngine = new PhysicsEngine(
            this.canvas.width,
            this.canvas.height,
            this.onCollision.bind(this)
        );
        this.physicsEngine.addBody(this.dice1.body);
        this.physicsEngine.addBody(this.dice2.body);
    }
}

// Iniciar aplicación cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => new GameManager());
} else {
    new GameManager();
}

// Registrar service worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then(reg => console.log('Service Worker registered:', reg.scope))
            .catch(err => console.log('Service Worker registration failed:', err));
    });
}

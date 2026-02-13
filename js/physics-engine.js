export class PhysicsEngine {
    constructor(width, height, onCollision = null) {
        this.width = width;
        this.height = height;
        this.onCollision = onCollision;

        // Crear motor de física
        this.engine = Matter.Engine.create();
        this.world = this.engine.world;

        // Configurar gravedad
        this.engine.gravity.x = 0;
        this.engine.gravity.y = 1;

        // Crear paredes
        this.createWalls();

        // Configurar detección de colisiones
        this.setupCollisionDetection();
    }

    setupCollisionDetection() {
        if (!this.onCollision) return;

        // Escuchar eventos de colisión
        Matter.Events.on(this.engine, 'collisionStart', (event) => {
            event.pairs.forEach((pair) => {
                const { bodyA, bodyB } = pair;

                // Calcular velocidad del impacto
                const velocityA = Math.sqrt(
                    bodyA.velocity.x ** 2 + bodyA.velocity.y ** 2
                );
                const velocityB = Math.sqrt(
                    bodyB.velocity.x ** 2 + bodyB.velocity.y ** 2
                );
                const impactVelocity = Math.max(velocityA, velocityB);

                // Determinar tipo de colisión
                const isWall = bodyA.isStatic || bodyB.isStatic;
                const isDiceCollision = !isWall;

                // Notificar colisión
                this.onCollision(impactVelocity, isDiceCollision);
            });
        });
    }

    createWalls() {
        const wallThickness = 50;
        const wallOptions = {
            isStatic: true,
            restitution: 0.8,
            friction: 0.01
        };

        // Pared superior
        this.topWall = Matter.Bodies.rectangle(
            this.width / 2,
            -wallThickness / 2,
            this.width,
            wallThickness,
            wallOptions
        );

        // Pared inferior
        this.bottomWall = Matter.Bodies.rectangle(
            this.width / 2,
            this.height + wallThickness / 2,
            this.width,
            wallThickness,
            wallOptions
        );

        // Pared izquierda
        this.leftWall = Matter.Bodies.rectangle(
            -wallThickness / 2,
            this.height / 2,
            wallThickness,
            this.height,
            wallOptions
        );

        // Pared derecha
        this.rightWall = Matter.Bodies.rectangle(
            this.width + wallThickness / 2,
            this.height / 2,
            wallThickness,
            this.height,
            wallOptions
        );

        // Añadir paredes al mundo
        Matter.World.add(this.world, [
            this.topWall,
            this.bottomWall,
            this.leftWall,
            this.rightWall
        ]);
    }

    update(delta = 16.67) {
        // Actualizar física (60 FPS)
        Matter.Engine.update(this.engine, delta);
    }

    addBody(body) {
        Matter.World.add(this.world, body);
    }

    removeBody(body) {
        Matter.World.remove(this.world, body);
    }

    clear() {
        Matter.World.clear(this.world);
        Matter.Engine.clear(this.engine);
    }
}

export class Dice {
    constructor(x, y, size = 60) {
        this.size = size;

        // Configuración del dado
        const diceOptions = {
            restitution: 0.6,
            friction: 0.1,
            frictionAir: 0.02,
            density: 0.04,
            angle: Math.random() * Math.PI * 2 // Ángulo inicial aleatorio
        };

        // Crear cuerpo físico rectangular
        this.body = Matter.Bodies.rectangle(x, y, size, size, diceOptions);
    }

    getValue() {
        // Calcular valor del dado (1-6) basado en el ángulo de rotación
        let angle = this.body.angle % (Math.PI * 2);
        if (angle < 0) angle += Math.PI * 2;

        // Dividir en 6 sectores
        const sectorSize = (Math.PI * 2) / 6;
        const sector = Math.floor(angle / sectorSize);

        // Mapear sector a valor 1-6
        return (sector % 6) + 1;
    }

    applyForce(force) {
        // Añadir variación aleatoria para que los dados no vayan juntos
        const randomnessX = 0.2;
        const randomnessY = 0.2;

        const variedForce = {
            x: force.x * (1 + (Math.random() - 0.5) * randomnessX),
            y: force.y * (1 + (Math.random() - 0.5) * randomnessY)
        };

        // Aplicar fuerza en el centro del dado
        Matter.Body.applyForce(
            this.body,
            { x: this.body.position.x, y: this.body.position.y },
            variedForce
        );

        // Añadir torque aleatorio para rotación
        const torque = (Math.random() - 0.5) * 0.1;
        Matter.Body.setAngularVelocity(this.body, torque);
    }

    getVelocity() {
        const vx = this.body.velocity.x;
        const vy = this.body.velocity.y;
        return Math.sqrt(vx * vx + vy * vy);
    }

    getAngularVelocity() {
        return Math.abs(this.body.angularVelocity);
    }
}

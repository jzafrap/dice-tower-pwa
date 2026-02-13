export class RestDetector {
    constructor() {
        this.velocityThreshold = 0.5;
        this.angularThreshold = 0.05;
        this.stableFramesRequired = 30; // 0.5 segundos a 60fps
        this.stableFrameCount = 0;
    }

    areDiceAtRest(dice1, dice2) {
        const dice1Velocity = dice1.getVelocity();
        const dice2Velocity = dice2.getVelocity();
        const dice1Angular = dice1.getAngularVelocity();
        const dice2Angular = dice2.getAngularVelocity();

        // Verificar si ambos dados están bajo los umbrales
        const dice1Stable = dice1Velocity < this.velocityThreshold &&
                           dice1Angular < this.angularThreshold;
        const dice2Stable = dice2Velocity < this.velocityThreshold &&
                           dice2Angular < this.angularThreshold;

        if (dice1Stable && dice2Stable) {
            this.stableFrameCount++;

            if (this.stableFrameCount >= this.stableFramesRequired) {
                this.reset();
                return true;
            }
        } else {
            this.stableFrameCount = 0;
        }

        return false;
    }

    reset() {
        this.stableFrameCount = 0;
    }
}

export function getDiceValue(angle) {
    // Normalizar ángulo a 0-2π
    let normalizedAngle = angle % (Math.PI * 2);
    if (normalizedAngle < 0) normalizedAngle += Math.PI * 2;

    // Dividir en 6 sectores
    const sectorSize = (Math.PI * 2) / 6;
    const sector = Math.floor(normalizedAngle / sectorSize);

    // Retornar valor 1-6
    return (sector % 6) + 1;
}

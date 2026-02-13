export class DiceRenderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
    }

    clear() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    drawDice(dice) {
        const ctx = this.ctx;
        const pos = dice.body.position;
        const angle = dice.body.angle;
        const size = dice.size;
        const value = dice.getValue();

        ctx.save();

        // Trasladar y rotar
        ctx.translate(pos.x, pos.y);
        ctx.rotate(angle);

        // Dibujar cuadrado rojo
        ctx.fillStyle = '#D32F2F';
        ctx.fillRect(-size / 2, -size / 2, size, size);

        // Dibujar borde
        ctx.strokeStyle = '#B71C1C';
        ctx.lineWidth = 2;
        ctx.strokeRect(-size / 2, -size / 2, size, size);

        // Dibujar puntos blancos
        this.drawDots(ctx, value, size);

        ctx.restore();
    }

    drawDots(ctx, value, size) {
        ctx.fillStyle = '#FFFFFF';
        const dotRadius = size * 0.08;
        const offset = size * 0.25;

        // Posiciones de los puntos según el valor
        const positions = this.getDotPositions(value, offset);

        positions.forEach(pos => {
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, dotRadius, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    getDotPositions(value, offset) {
        const positions = [];

        switch (value) {
            case 1:
                // Centro
                positions.push({ x: 0, y: 0 });
                break;

            case 2:
                // Diagonal superior-izq a inferior-der
                positions.push({ x: -offset, y: -offset });
                positions.push({ x: offset, y: offset });
                break;

            case 3:
                // Diagonal + centro
                positions.push({ x: -offset, y: -offset });
                positions.push({ x: 0, y: 0 });
                positions.push({ x: offset, y: offset });
                break;

            case 4:
                // 4 esquinas
                positions.push({ x: -offset, y: -offset });
                positions.push({ x: offset, y: -offset });
                positions.push({ x: -offset, y: offset });
                positions.push({ x: offset, y: offset });
                break;

            case 5:
                // 4 esquinas + centro
                positions.push({ x: -offset, y: -offset });
                positions.push({ x: offset, y: -offset });
                positions.push({ x: 0, y: 0 });
                positions.push({ x: -offset, y: offset });
                positions.push({ x: offset, y: offset });
                break;

            case 6:
                // 2 columnas de 3 puntos
                positions.push({ x: -offset, y: -offset });
                positions.push({ x: -offset, y: 0 });
                positions.push({ x: -offset, y: offset });
                positions.push({ x: offset, y: -offset });
                positions.push({ x: offset, y: 0 });
                positions.push({ x: offset, y: offset });
                break;
        }

        return positions;
    }

    resize(width, height) {
        this.canvas.width = width;
        this.canvas.height = height;
    }
}

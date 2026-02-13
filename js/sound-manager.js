export class SoundManager {
    constructor() {
        // Crear contexto de audio
        this.audioContext = null;
        this.initialized = false;
        this.enabled = true;

        // Configuración de sonidos
        this.minVelocity = 0.5; // Velocidad mínima para reproducir sonido
        this.maxVolume = 0.3; // Volumen máximo (0-1)
    }

    // Inicializar audio context (requiere interacción del usuario)
    init() {
        if (this.initialized) return;

        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.initialized = true;
            console.log('Sound system initialized');
        } catch (e) {
            console.warn('Web Audio API not supported:', e);
            this.enabled = false;
        }
    }

    // Reproducir sonido de impacto
    playImpact(velocity, isDiceCollision = false) {
        if (!this.enabled || !this.initialized || !this.audioContext) {
            return;
        }

        // Ignorar impactos muy suaves
        if (velocity < this.minVelocity) return;

        // Calcular volumen basado en velocidad (0-1)
        const normalizedVelocity = Math.min(velocity / 10, 1);
        const volume = normalizedVelocity * this.maxVolume;

        // Diferentes sonidos para dado-pared vs dado-dado
        if (isDiceCollision) {
            this.playDiceDiceSound(volume, velocity);
        } else {
            this.playDiceWallSound(volume, velocity);
        }
    }

    // Sonido de dado contra pared (más agudo)
    playDiceWallSound(volume, velocity) {
        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // Crear oscilador (generador de tono)
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        // Conectar nodos
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        // Configurar sonido de impacto agudo
        const baseFrequency = 800 + Math.random() * 400; // 800-1200 Hz
        oscillator.frequency.setValueAtTime(baseFrequency, now);
        oscillator.frequency.exponentialRampToValueAtTime(baseFrequency * 0.3, now + 0.1);

        // Tipo de onda (square para sonido más duro)
        oscillator.type = 'square';

        // Envelope (volumen a lo largo del tiempo)
        gainNode.gain.setValueAtTime(volume, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

        // Reproducir
        oscillator.start(now);
        oscillator.stop(now + 0.15);
    }

    // Sonido de dado contra dado (más grave y complejo)
    playDiceDiceSound(volume, velocity) {
        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // Crear múltiples osciladores para sonido más rico
        const frequencies = [
            400 + Math.random() * 200,  // Fundamental
            800 + Math.random() * 300,  // Armónico
            1200 + Math.random() * 400  // Brillo
        ];

        frequencies.forEach((freq, index) => {
            const oscillator = ctx.createOscillator();
            const gainNode = ctx.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(ctx.destination);

            // Frecuencia descendente para simular impacto
            oscillator.frequency.setValueAtTime(freq, now);
            oscillator.frequency.exponentialRampToValueAtTime(freq * 0.4, now + 0.12);

            // Tipo de onda mezclada
            oscillator.type = index === 0 ? 'square' : 'sine';

            // Volumen decreciente según el armónico
            const adjustedVolume = volume / (index + 1);
            gainNode.gain.setValueAtTime(adjustedVolume, now);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

            oscillator.start(now);
            oscillator.stop(now + 0.12);
        });

        // Añadir ruido blanco para textura
        this.addNoiseTexture(volume * 0.3, 0.08);
    }

    // Añadir ruido blanco para textura realista
    addNoiseTexture(volume, duration) {
        const ctx = this.audioContext;
        const now = ctx.currentTime;

        // Crear buffer de ruido
        const bufferSize = ctx.sampleRate * duration;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);

        // Generar ruido blanco
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * volume;
        }

        // Crear fuente y filtro
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.value = 1000;

        const gainNode = ctx.createGain();

        // Conectar
        noise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        // Envelope para el ruido
        gainNode.gain.setValueAtTime(volume, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + duration);

        // Reproducir
        noise.start(now);
        noise.stop(now + duration);
    }

    // Sonido de lanzamiento (cuando se hace swipe)
    playThrowSound() {
        if (!this.enabled || !this.initialized || !this.audioContext) {
            return;
        }

        const ctx = this.audioContext;
        const now = ctx.currentTime;

        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);

        // Sonido ascendente tipo "whoosh"
        oscillator.frequency.setValueAtTime(100, now);
        oscillator.frequency.exponentialRampToValueAtTime(800, now + 0.2);

        oscillator.type = 'sawtooth';

        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

        oscillator.start(now);
        oscillator.stop(now + 0.2);
    }

    // Habilitar/deshabilitar sonidos
    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }

    // Ajustar volumen general
    setVolume(volume) {
        this.maxVolume = Math.max(0, Math.min(1, volume));
    }
}

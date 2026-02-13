# Sistema de Sonido - Dice Tower PWA

## Características Implementadas

El sistema de sonido añade efectos de audio realistas usando **Web Audio API** (sonidos sintéticos generados en tiempo real).

### ✅ Sonidos Implementados

1. **Sonido de lanzamiento** ("whoosh")
   - Se reproduce al hacer swipe
   - Frecuencia ascendente para simular movimiento

2. **Sonido dado contra pared**
   - Tono agudo (800-1200 Hz)
   - Duración corta (0.15s)
   - Intensidad basada en velocidad del impacto

3. **Sonido dado contra dado**
   - Tono más grave y complejo (400-1200 Hz)
   - Múltiples armónicos para riqueza sonora
   - Textura de ruido blanco añadida
   - Duración media (0.12s)

## Arquitectura

### Archivos Modificados/Creados

1. **`js/sound-manager.js`** (NUEVO)
   - Clase `SoundManager`
   - Generación de sonidos sintéticos
   - Control de volumen dinámico
   - Gestión del AudioContext

2. **`js/physics-engine.js`** (MODIFICADO)
   - Añadida detección de colisiones con `Matter.Events`
   - Callback `onCollision` para notificar impactos
   - Cálculo de velocidad de impacto

3. **`js/main.js`** (MODIFICADO)
   - Integración de `SoundManager`
   - Conexión de eventos de colisión
   - Botón toggle para silenciar/activar

4. **`index.html`** (MODIFICADO)
   - Botón de control de sonido (🔊/🔇)

5. **`css/styles.css`** (MODIFICADO)
   - Estilos para botón de sonido

## Cómo Funciona

### Flujo de Eventos

```
1. Usuario hace SWIPE
   ↓
2. soundManager.playThrowSound()
   ↓
3. Dados se mueven y colisionan
   ↓
4. Matter.js detecta colisión (collisionStart)
   ↓
5. physicsEngine.onCollision() calcula velocidad
   ↓
6. soundManager.playImpact(velocity, isDiceCollision)
   ↓
7. Se genera sonido según tipo e intensidad
```

### Detección de Colisiones

```javascript
// En physics-engine.js
Matter.Events.on(this.engine, 'collisionStart', (event) => {
    event.pairs.forEach((pair) => {
        const { bodyA, bodyB } = pair;

        // Calcular velocidad del impacto
        const velocityA = sqrt(vx² + vy²);
        const velocityB = sqrt(vx² + vy²);
        const impactVelocity = max(velocityA, velocityB);

        // Determinar tipo
        const isWall = bodyA.isStatic || bodyB.isStatic;
        const isDiceCollision = !isWall;

        // Notificar
        this.onCollision(impactVelocity, isDiceCollision);
    });
});
```

### Generación de Sonidos

**Dado contra pared (agudo):**
```javascript
- Oscilador: tipo 'square'
- Frecuencia: 800-1200 Hz → 30% en 0.1s
- Volumen: proporcional a velocidad
- Duración: 0.15s
```

**Dado contra dado (complejo):**
```javascript
- 3 osciladores simultáneos:
  * Fundamental: 400-600 Hz (square)
  * Armónico: 800-1100 Hz (sine)
  * Brillo: 1200-1600 Hz (sine)
- Ruido blanco filtrado (highpass 1000Hz)
- Duración: 0.12s
- Envelope decreciente
```

## Parámetros Configurables

### En `sound-manager.js`:

```javascript
// Umbral mínimo de velocidad para reproducir sonido
this.minVelocity = 0.5;

// Volumen máximo (0-1)
this.maxVolume = 0.3;
```

### Métodos Públicos:

```javascript
// Inicializar (requiere interacción del usuario)
soundManager.init();

// Reproducir impacto
soundManager.playImpact(velocity, isDiceCollision);

// Reproducir lanzamiento
soundManager.playThrowSound();

// Activar/desactivar sonidos
const enabled = soundManager.toggle();

// Ajustar volumen general
soundManager.setVolume(0.5); // 0-1
```

## Control de Usuario

### Botón de Sonido

- **Posición**: Esquina superior derecha
- **Estados**:
  - 🔊 = Sonido activado
  - 🔇 = Sonido silenciado
- **Funcionalidad**: Click para toggle

### Código del Toggle:

```javascript
soundToggleBtn.addEventListener('click', () => {
    const enabled = soundManager.toggle();
    soundToggleBtn.classList.toggle('muted', !enabled);
});
```

## Ventajas de Web Audio API

✅ **Sin archivos externos**: No necesita descargar MP3/WAV
✅ **Generación en tiempo real**: Sonidos únicos en cada impacto
✅ **Bajo peso**: Solo código JavaScript
✅ **Dinámico**: Volumen adaptado a intensidad del impacto
✅ **Cross-browser**: Funciona en todos los navegadores modernos
✅ **Offline**: Funciona sin conexión

## Compatibilidad

- ✅ Chrome/Edge (Desktop y móvil)
- ✅ Firefox (Desktop y móvil)
- ✅ Safari (iOS/macOS)
- ⚠️ Requiere interacción del usuario para iniciar (política de navegadores)

## Notas Técnicas

### Inicialización del AudioContext

Los navegadores requieren **interacción del usuario** antes de reproducir audio. Por eso:

```javascript
onSwipe(force, startPos) {
    // Inicializar en primera interacción
    this.soundManager.init();
    // ...
}
```

### Volumen Dinámico

El volumen se calcula proporcionalmente a la velocidad:

```javascript
const normalizedVelocity = Math.min(velocity / 10, 1);
const volume = normalizedVelocity * this.maxVolume;
```

- Velocidad 0-10 → Volumen 0-maxVolume
- Impactos suaves = volumen bajo
- Impactos fuertes = volumen alto

### Prevención de Spam

```javascript
if (velocity < this.minVelocity) return;
```

Solo reproduce sonidos para impactos significativos, evitando ruido constante de micro-colisiones.

## Ajustes Recomendados

### Hacer sonidos más fuertes:
```javascript
this.maxVolume = 0.5; // En sound-manager.js
```

### Hacer sonidos más frecuentes:
```javascript
this.minVelocity = 0.2; // En sound-manager.js
```

### Cambiar tono de impactos:
```javascript
// Para sonido más agudo (pared)
const baseFrequency = 1000 + Math.random() * 500; // Más alto

// Para sonido más grave (dado-dado)
const baseFrequency = 200 + Math.random() * 200; // Más bajo
```

### Sonidos más largos:
```javascript
// En playDiceWallSound
oscillator.stop(now + 0.3); // En lugar de 0.15
```

## Troubleshooting

### No se escucha ningún sonido

1. **Verificar que el botón no esté en modo muted** (🔇)
2. **Asegurarse de hacer swipe primero** (para inicializar AudioContext)
3. **Revisar volumen del dispositivo**
4. **Abrir consola** y buscar errores

### Sonidos demasiado frecuentes

Aumentar `minVelocity`:
```javascript
this.minVelocity = 1.0; // En sound-manager.js
```

### Sonidos demasiado fuertes/suaves

Ajustar `maxVolume`:
```javascript
this.maxVolume = 0.2; // Más suave
this.maxVolume = 0.5; // Más fuerte
```

## Futuras Mejoras (Opcionales)

- [ ] Sonido especial al mostrar resultado
- [ ] Sonido de "victoria" para números altos (10, 11, 12)
- [ ] Variación de tono según valor del dado
- [ ] Reverb/echo para ambientación
- [ ] Opción de usar archivos de audio reales
- [ ] Slider de volumen (en lugar de solo on/off)

---

**Sistema de sonido completamente funcional y listo para usar.**

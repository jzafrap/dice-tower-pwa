# Dice Tower PWA

Una aplicación web progresiva (PWA) de torre de dados con física realista para dispositivos móviles.

## Características

- 🎲 Lanza 2 dados arrastrando el dedo por la pantalla
- ⚡ Física realista con rebotes y rotaciones
- 🔊 **Sonidos realistas de impacto** (dados contra paredes y entre sí)
- 📱 Optimizado para móviles (PWA instalable)
- 🔴 Dados rojos con puntos blancos
- ➕ Muestra la suma automáticamente cuando los dados se detienen
- 📴 Funciona offline

## Tecnologías

- HTML5 Canvas
- JavaScript ES6+ (módulos)
- Matter.js (motor de física 2D)
- Service Worker (funcionalidad PWA)
- Touch Events API

## Cómo usar

### Desarrollo local

1. Necesitas un servidor web local para que los módulos ES6 funcionen correctamente:

```bash
# Opción 1: Python (si lo tienes instalado)
python -m http.server 8000

# Opción 2: Node.js con npx
npx http-server -p 8000

# Opción 3: PHP
php -S localhost:8000
```

2. Abre tu navegador en `http://localhost:8000`

3. Para probar en móvil en la misma red:
   - Encuentra tu IP local (Windows: `ipconfig`, Mac/Linux: `ifconfig`)
   - Abre `http://[TU_IP]:8000` en el navegador móvil

### Instalación como PWA

1. Abre la aplicación en tu navegador móvil
2. Busca la opción "Añadir a pantalla de inicio" o "Instalar aplicación"
3. La app se instalará y podrás abrirla como una app nativa

### Controles

- **Móvil**: Desliza el dedo en cualquier dirección para lanzar los dados
- **Desktop**: Haz clic y arrastra con el ratón para probar
- **Sonido**: Click en el botón 🔊/🔇 (esquina superior derecha) para silenciar/activar

## Estructura del proyecto

```
├── index.html              # Punto de entrada
├── manifest.json           # Configuración PWA
├── service-worker.js       # Cache y funcionalidad offline
├── css/
│   └── styles.css         # Estilos fullscreen
├── js/
│   ├── main.js            # Game manager y loop principal
│   ├── physics-engine.js  # Motor de física (Matter.js)
│   ├── dice.js            # Clase Dice
│   ├── renderer.js        # Renderizado Canvas
│   ├── gesture-handler.js # Captura de gestos táctiles
│   ├── sound-manager.js   # Sistema de sonido (Web Audio API)
│   └── utils.js           # Utilidades (detección de reposo)
└── assets/
    └── icons/             # Iconos PWA (crear manualmente)
```

## Crear los iconos

Los iconos no están incluidos. Necesitas crear 2 imágenes PNG:

### Icono 192x192:
1. Crea una imagen de 192x192 píxeles
2. Fondo transparente o #1a1a1a (negro oscuro)
3. Dibuja un dado rojo (#D32F2F) con puntos blancos
4. Guarda como `assets/icons/icon-192.png`

### Icono 512x512:
1. Igual que el anterior pero 512x512 píxeles
2. Guarda como `assets/icons/icon-512.png`

**Herramientas sugeridas:**
- Photoshop, GIMP, Figma, Canva
- O usa generadores online de iconos PWA

**Alternativa rápida:**
Puedes usar emojis temporalmente modificando el manifest:
```json
"icons": []
```
Y la app funcionará sin iconos (pero no se verá profesional).

## Ajustes y configuración

### Modificar el sonido

En `js/sound-manager.js`:

```javascript
// Volumen general (0-1)
this.maxVolume = 0.3;

// Velocidad mínima para reproducir sonido
this.minVelocity = 0.5;
```

Ver **SOUND_SYSTEM.md** para documentación completa del sistema de audio.

### Modificar la física

Edita los valores en `js/dice.js` y `js/physics-engine.js`:

```javascript
// Rebote de las paredes
restitution: 0.8  // 0 = sin rebote, 1 = rebote perfecto

// Rebote de los dados
restitution: 0.6

// Fricción del aire (cuánto se frenan)
frictionAir: 0.02 // Mayor = se frenan más rápido
```

### Modificar sensibilidad del gesto

En `js/gesture-handler.js`:

```javascript
this.forceMultiplier = 0.0005; // Aumentar = más fuerza
```

### Modificar detección de reposo

En `js/utils.js`:

```javascript
this.velocityThreshold = 0.5;        // Velocidad mínima
this.stableFramesRequired = 30;      // Frames estables (60fps)
```

### Cambiar colores

En `css/styles.css`:

```css
/* Fondo */
background-color: #1a1a1a;

/* Resultado */
color: #FFD700; /* Dorado */
```

En `js/renderer.js`:

```javascript
ctx.fillStyle = '#D32F2F';    // Color del dado
ctx.strokeStyle = '#B71C1C';  // Borde del dado
ctx.fillStyle = '#FFFFFF';    // Puntos
```

## Troubleshooting

### Los módulos no cargan
- Asegúrate de usar un servidor web, no abrir el archivo directamente
- Verifica que los paths de los imports sean correctos

### La física no funciona
- Verifica que Matter.js se cargó correctamente (mira la consola)
- Comprueba que el CDN esté accesible

### Los gestos no responden
- Asegúrate de que `touch-action: none` está en el CSS
- Verifica que no haya errores en la consola
- Prueba con mouse events en desktop primero

### El Service Worker no se registra
- Necesitas HTTPS o localhost para Service Workers
- Verifica la ruta del service-worker.js
- Mira la consola para errores

## Mejoras futuras

- [x] ✅ Efectos de sonido realistas (implementado)
- [ ] Animación de partículas al lanzar
- [ ] Historial de últimas tiradas
- [ ] Configuración de número de dados
- [ ] Modo oscuro/claro
- [ ] Estadísticas de tiradas
- [ ] Sonido especial para resultados altos

## Licencia

MIT License - Úsalo libremente

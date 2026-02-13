# 🎲 Inicio Rápido - Dice Tower PWA

## Pasos para ejecutar la aplicación

### 1. Generar los iconos PWA

Primero, necesitamos crear los iconos para que la aplicación sea instalable:

1. Abre el archivo `generate-icons.html` en tu navegador
2. Descarga ambos iconos (192x192 y 512x512)
3. Crea la carpeta `assets/icons/` si no existe:
   ```bash
   mkdir -p assets/icons
   ```
4. Mueve los iconos descargados a `assets/icons/`

### 2. Iniciar un servidor web local

**La aplicación NO funcionará abriendo index.html directamente** debido a los módulos ES6 y CORS.

Elige UNA de estas opciones:

#### Opción A: Python (si lo tienes instalado)
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

#### Opción B: Node.js con npx
```bash
npx http-server -p 8000
```

#### Opción C: PHP
```bash
php -S localhost:8000
```

#### Opción D: VS Code (si usas Visual Studio Code)
1. Instala la extensión "Live Server"
2. Click derecho en `index.html`
3. Selecciona "Open with Live Server"

### 3. Abrir en el navegador

Abre tu navegador en: `http://localhost:8000`

### 4. Probar en móvil (misma red WiFi)

1. Encuentra tu IP local:
   - **Windows**: Abre CMD y ejecuta `ipconfig` (busca "Dirección IPv4")
   - **Mac/Linux**: Abre terminal y ejecuta `ifconfig` o `ip addr`

2. En tu móvil, abre el navegador y ve a:
   ```
   http://[TU_IP]:8000
   ```
   Por ejemplo: `http://192.168.1.100:8000`

3. Desliza el dedo para lanzar los dados

### 5. Instalar como PWA en móvil

Una vez que la aplicación funcione en tu móvil:

**En Android (Chrome):**
1. Toca el menú (⋮) en la esquina superior derecha
2. Selecciona "Añadir a pantalla de inicio" o "Instalar aplicación"
3. Confirma

**En iOS (Safari):**
1. Toca el botón de compartir (□↑)
2. Desplázate y toca "Añadir a la pantalla de inicio"
3. Confirma

**En Desktop (Chrome/Edge):**
1. Verás un icono de instalación en la barra de direcciones
2. Haz clic para instalar
3. La app se abrirá en su propia ventana

## Verificación rápida

✅ **Checklist de funcionalidad:**

- [ ] El servidor web está corriendo
- [ ] Abres `http://localhost:8000` sin errores
- [ ] Ves un fondo negro oscuro con 2 dados rojos
- [ ] Al arrastrar el mouse/dedo, los dados se mueven
- [ ] Los dados rebotan en los bordes
- [ ] Cuando los dados se detienen, aparece un número dorado (la suma)
- [ ] El resultado desaparece después de ~3 segundos
- [ ] Puedes volver a lanzar los dados

## Problemas comunes

### Los módulos no cargan (error en consola)
**Solución:** Asegúrate de usar un servidor web, NO abrir el archivo directamente.

### Los dados no se ven
**Solución:** Abre la consola del navegador (F12) y busca errores. Verifica que Matter.js se cargó correctamente.

### Los gestos no funcionan en móvil
**Solución:**
- Asegúrate de estar accediendo vía HTTP (no file://)
- Verifica que tu móvil y PC están en la misma red WiFi
- Intenta recargar la página

### El Service Worker falla
**Solución:** Los Service Workers requieren HTTPS o localhost. Si estás accediendo desde tu IP local, el SW puede fallar (pero la app funcionará igual).

### Los iconos no aparecen
**Solución:**
- Verifica que los iconos estén en `assets/icons/icon-192.png` y `icon-512.png`
- Recarga la página
- Si es para desarrollo, los iconos no son críticos

## Siguiente paso: Desarrollo

Una vez que funcione, puedes:
- Ajustar la física en `js/dice.js` y `js/physics-engine.js`
- Cambiar colores en `css/styles.css` y `js/renderer.js`
- Modificar la sensibilidad del gesto en `js/gesture-handler.js`
- Ver el README.md para más detalles

## Deploy a producción

Para compartir tu app públicamente:

1. **GitHub Pages** (gratis):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin [TU_REPO]
   git push -u origin main
   ```
   Luego activa GitHub Pages en Settings → Pages

2. **Netlify/Vercel** (gratis):
   - Arrastra la carpeta del proyecto a netlify.com o vercel.com
   - Se desplegará automáticamente

3. **Tu propio servidor**:
   - Sube los archivos a tu hosting
   - Asegúrate de tener HTTPS para PWA completa

¡Disfruta tu Dice Tower! 🎲

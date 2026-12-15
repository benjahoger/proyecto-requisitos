# MaquiTrack

Gestión y monitoreo de maquinaria mediante códigos QR.
Un solo código que funciona como **sitio web**, **app instalable (PWA)**, **APK de Android** y **app de iOS**.

```
www/                  ← el sitio web completo (esto es lo que se publica)
  index.html
  css/styles.css
  js/app.js, js/pwa.js
  sw.js               ← funciona sin conexión
  manifest.webmanifest
  icons/
capacitor.config.json ← empaquetado nativo Android / iOS
resources/            ← ícono y splash para las apps nativas
```

## 0. Camino rápido: todo con GitHub (sin instalar nada)
1. Crea una cuenta en github.com y un repositorio **público** nuevo.
2. Sube el contenido de esta carpeta (incluida `.github`) al repositorio.
3. En el repositorio: **Settings → Pages → Source: GitHub Actions**.
4. Espera unos minutos (pestaña **Actions**). Resultado:
   - Sitio web: `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`
   - APK: pestaña **Releases → MaquiTrack para Android (APK) → MaquiTrack.apk**

## 1. Probar en tu computador
```bash
npm install        # descarga librerías y las copia a www/vendor
npm run dev        # abre http://localhost:3000
```
(La cámara para escanear QR solo funciona en `https://` o en `localhost`.)

## 2. Publicar como sitio web (gratis)
Sube la carpeta **`www/`** a cualquiera de estos servicios (todos dan HTTPS):
- **Netlify**: arrastra la carpeta `www` a https://app.netlify.com/drop
- **Cloudflare Pages / Vercel / GitHub Pages**: directorio de salida = `www`

Con eso ya es instalable:
- **Android (Chrome):** aparece el aviso "Instalar" (o menú ⋮ → *Instalar app*).
- **iPhone (Safari):** Compartir → *Añadir a pantalla de inicio*.

## 3. APK de Android
Necesitas Node 20+ y [Android Studio](https://developer.android.com/studio).
```bash
npm run add:android      # crea la carpeta android/ e íconos
npm run sync
npm run open:android     # abre Android Studio
```
En Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
Para Play Store: *Build → Generate Signed Bundle (AAB)*.

Agrega el permiso de cámara en `android/app/src/main/AndroidManifest.xml`:
```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-feature android:name="android.hardware.camera" android:required="false" />
```

## 4. App de iOS
Requiere un **Mac con Xcode**. Para publicar en App Store/TestFlight, cuenta de Apple Developer (US$99/año).
```bash
npm run add:ios
npm run sync
npm run open:ios
```
En `ios/App/App/Info.plist` agrega:
```xml
<key>NSCameraUsageDescription</key>
<string>MaquiTrack usa la cámara para escanear códigos QR de las máquinas.</string>
```
Luego en Xcode: elige tu *Team*, conecta el iPhone y presiona ▶ (o *Product → Archive* para subir).

### Alternativa sin Android Studio / Xcode
Con el sitio ya publicado, entra a https://www.pwabuilder.com, pega la URL y descarga el paquete de Android (APK/AAB) y el proyecto iOS.

## Después de cambiar el código
```bash
npm run sync      # copia www/ a las apps nativas
```
Si cambias archivos de `www/`, sube la versión en `sw.js` (`VERSION`) para que los usuarios reciban la actualización.

## Importante: datos
Hoy los datos se guardan **en cada dispositivo** (localStorage), igual que en la versión HTML. Cada celular ve su propia copia.
Para que todos los usuarios compartan la misma información hay que conectar un backend (Firebase, Supabase, etc.) y un login real; las contraseñas de demostración (`1234`) no son seguras para uso real.

<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Que Pena Veci

Este proyecto queda preparado para empaquetarse como app Android e iOS usando Capacitor.

## Estado actual

- Web app en React + Vite.
- Empaquetado móvil vía Capacitor.
- Login de Google ajustado para popup en web y redirect en entorno nativo.
- Flujo Android utilizable desde Windows.
- Flujo iOS preparado, pero su compilación y publicación requieren Mac con Xcode.

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Empaquetar como app móvil

1. Instala dependencias:
   `npm install`
2. Genera el build web y sincroniza Capacitor:
   `npm run build:mobile`
3. Abre Android Studio:
   `npm run android`
4. Abre Xcode desde un Mac:
   `npm run ios`

## Publicación en Play Store

1. En Android Studio, genera un Signed Bundle / APK.
2. Sube el archivo `.aab` a Google Play Console.
3. Configura icono, splash, permisos, capturas y ficha de tienda.

## Publicación en App Store

1. Copia el proyecto a un Mac.
2. Ejecuta `npm install` y `npm run ios`.
3. Configura firma, bundle identifier y capacidades en Xcode.
4. Publica con Archive > Distribute App hacia App Store Connect.

## Pendientes antes de tienda

- Reemplazar iconos y splash screens por assets finales.
- Registrar el redirect/autorización de Firebase Auth para el flujo móvil.
- Probar el login con Google en dispositivo real.
- Añadir política de privacidad, soporte y metadata de tienda.

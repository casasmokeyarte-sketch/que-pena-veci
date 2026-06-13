# Guía de firma para Play Store

## 1. Generar el keystore de producción

Ejecuta este comando **una sola vez** y guarda el archivo en un lugar seguro (NO lo subas a Git):

```powershell
keytool -genkey -v `
  -keystore android/app/keystore/release.keystore `
  -alias quepenaveci `
  -keyalg RSA `
  -keysize 2048 `
  -validity 10000
```

Te pedirá:
- Contraseña del keystore (guárdala, la necesitas siempre)
- Nombre, organización, ciudad, país
- Contraseña del alias (puede ser la misma)

## 2. Obtener el SHA-1 para Firebase

```powershell
# SHA-1 de debug (para desarrollo)
keytool -list -v `
  -keystore $env:USERPROFILE\.android\debug.keystore `
  -alias androiddebugkey `
  -storepass android -keypass android

# SHA-1 de release (para producción)
keytool -list -v `
  -keystore android/app/keystore/release.keystore `
  -alias quepenaveci
```

Registra el SHA-1 en Firebase Console:
https://console.firebase.google.com/project/gen-lang-client-0836397632/settings/general

## 3. Configurar el keystore en build.gradle

En `android/app/build.gradle`, dentro de `signingConfigs.release`, descomenta y rellena:

```groovy
storeFile file("keystore/release.keystore")
storePassword "TU_STORE_PASSWORD"
keyAlias "quepenaveci"
keyPassword "TU_KEY_PASSWORD"
```

También descomenta en `buildTypes.release`:
```groovy
signingConfig signingConfigs.release
```

## 4. Generar el AAB para Play Store

Desde Android Studio:
**Build → Generate Signed Bundle / APK → Android App Bundle → release**

O desde terminal en la carpeta `android/`:
```powershell
./gradlew bundleRelease
```

El archivo `.aab` quedará en:
`android/app/build/outputs/bundle/release/app-release.aab`

## 5. Subir a Google Play Console

1. Ve a https://play.google.com/console
2. Crea una nueva app
3. Completa información, capturas, política de privacidad
4. Sube el `.aab` en "Versiones de producción"

## ⚠️ Seguridad

- Nunca subas `release.keystore` a Git
- El `google-services.json` tampoco debe ir al repo si el proyecto es público
- Agrega ambos a `.gitignore`

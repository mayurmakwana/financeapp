# Release Build Guide

## Version
- **versionName:** 1.1.0
- **versionCode:** 2

## Build APK (Release)

```bash
cd FinancialFreedomTracker
npm install
cd android
./gradlew assembleRelease
```

APK output: `android/app/build/outputs/apk/release/app-release.apk`

On Windows:
```powershell
cd android; .\gradlew.bat assembleRelease
```

Or from project root:
```bash
npm run android:release
```

## Build AAB (Play Store)

```bash
npm run android:bundle
```

AAB output: `android/app/build/outputs/bundle/release/app-release.aab`

## Signing (Production)

1. Generate keystore:
```bash
keytool -genkeypair -v -storetype PKCS12 -keystore fft-release.keystore -alias fft-key -keyalg RSA -keysize 2048 -validity 10000
```

2. Create `android/gradle.properties` entries (do NOT commit secrets):
```properties
FFT_UPLOAD_STORE_FILE=fft-release.keystore
FFT_UPLOAD_KEY_ALIAS=fft-key
FFT_UPLOAD_STORE_PASSWORD=your_password
FFT_UPLOAD_KEY_PASSWORD=your_password
```

3. Add signing config to `android/app/build.gradle` release block.

## Google Drive Setup

1. Create project in [Google Cloud Console](https://console.cloud.google.com)
2. Enable Google Drive API
3. Create OAuth 2.0 Web Client ID
4. Replace `YOUR_WEB_CLIENT_ID` in `src/services/googleDriveService.ts`
5. Add SHA-1 fingerprint to Firebase/Google Console for Android

## App Icon & Splash

Replace launcher icons in:
- `android/app/src/main/res/mipmap-*`

For splash, update `android/app/src/main/res/values/styles.xml` `AppTheme` background color to `#1E3A5F`.

## Permissions

Configured in `AndroidManifest.xml`:
- INTERNET, POST_NOTIFICATIONS, VIBRATE
- USE_BIOMETRIC, USE_FINGERPRINT
- Storage (legacy SDK)

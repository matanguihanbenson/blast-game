# Build an Android APK (Blast!)

This project is a vanilla web game (HTML/CSS/JS). We wrap it into an Android app using **Capacitor**.

## Prereqs (one-time)

Install these on your PC:

1. **Node.js** (already installed if `npm -v` works)
2. **Android Studio** (includes Android SDK)
3. **JDK 17** (Android Studio usually bundles one, but system JDK also works)

## 1) Install dependencies

From the project folder:

```bash
npm install
```

## 2) Copy web files into `www/`

```bash
npm run web:sync
```

## 3) Create the Android project (first time only)

If `android/` does not exist yet:

```bash
npx cap add android
```

## 4) Sync changes into Android

Run this whenever you change your web code:

```bash
npm run cap:sync
```

## 5A) Build a debug APK from the command line

```bash
npm run android:apk:debug
```

Your APK will be here:

- `android/app/build/outputs/apk/debug/app-debug.apk`

## 5B) Build from Android Studio (recommended)

```bash
npm run android:open
```

Then in Android Studio:

- **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**

## Installing on your phone

- Enable Developer Options → **USB debugging**
- Or just copy the APK to your phone and install it (you may need to allow “Install unknown apps”).

## Change package name / app id

Edit `capacitor.config.json`:

- `appId`: Java package id (currently `com.blastgame.app`)
- `appName`: display name

If you already ran `npx cap add android` before changing `appId`, the Android project package might not rename automatically.
Fastest fix is usually:

1. Delete the `android/` folder
2. Re-run `npx cap add android`
3. Run `npm run cap:sync`

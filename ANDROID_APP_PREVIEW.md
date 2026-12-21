# Pacific AI Music — Android app preview

This isolated `android-native-preview` branch adds an Android application shell for PAM.

- Package ID: `com.pacificaimusic.app`
- Display name: Pacific AI Music
- Minimum Android version: Android 6.0 (API 23)
- Web content: the existing PAM website at `https://moembarracks.github.io/pacific-ai-music/`
- The website and its Supabase services remain on their existing hosting.
- No account, payment, creator, or database data is copied into this Android project.

## Build

GitHub Actions builds a debug APK when this branch is updated or when the workflow is manually run. Download the `PAM-Android-Preview-APK` artifact from the completed Actions run.

This is a testing build, not a Play Store release. A production release needs a protected signing key, release signing configuration, device testing, and privacy/security review.

## Important limitations of this first preview

The Android shell loads PAM from the internet, so a network connection is required. It is a native Android package containing a WebView, not a full rewrite of every PAM screen into native Android UI. File upload, download, payments, authentication redirects, external links, and media playback need device testing and may need native bridge handling before public release.

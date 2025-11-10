# Darkside — Android (Java) scaffold with Google Maps

This repository contains a minimal Java-based Android app scaffold for "Darkside" with Google Maps integrated.

Quick summary:
- Java (no Kotlin)
- Gradle (Groovy) build system
- Uses AndroidX and SupportMapFragment (Google Maps SDK)
- Runtime location permission handling
- Placeholder for Google Maps API key in `app/src/main/res/values/google_maps_api.xml`

How to run
1. Open the project in Android Studio (Arctic Fox / Bumblebee / Chipmunk / Electric Eel or newer recommended).
2. Add a Google Maps API key:
   - Replace the value of `google_maps_key` in `app/src/main/res/values/google_maps_api.xml` with your API key.
   - Or set the meta-data in `AndroidManifest.xml` to point to the string resource.
3. Build & run on a device or emulator with Google Play services.
4. Grant location permission when prompted.

What I need from you
- Figma project link so I can implement exact UI, fonts, and flows.
- Google Maps API key (or permission to push with placeholder).
- Confirm minSdk (I used 23 by default) and if you want a different package name (currently com.traveltrace.darkside).
- If you want, I can create a branch and push these files into traveltraceapp2025-tech/darkside.

Next steps once I have the Figma file:
- Implement screens (Java activities / fragments) to match Figma.
- Add icons, custom fonts, color tokens and animations.
- Wire navigation and any API/backend stubs.
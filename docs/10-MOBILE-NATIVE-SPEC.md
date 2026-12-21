# 10 - Native mobile apps spec (Phase 5)

Both apps are thin clients of the same REST API (09). Build Android first. iOS needs macOS + Xcode (the owner has a Windows laptop): use a Mac, a rented Mac, or cloud Mac CI. Developer accounts: Google Play (one-time fee) and Apple Developer Program (yearly fee); verify current prices.

## Shared decisions
- Languages: Arabic default (RTL), English. All strings localized. Dark mode.
- API client generated from OpenAPI. Design tokens exported from one source (e.g. Style Dictionary) to both apps.
- Same analytics event names as 09. Same screen names and navigation structure.
- Deep links: Android App Links, iOS Universal Links, mapped to web URLs.
- Offline: cache last feed and saved articles; show offline banner; never block reading cached content.
- Privacy: no personal data collected in MVP apps; prepare Play Data safety form and App Privacy details.
- 3D viewer in apps: v1 embeds the web viewer in a WebView (fast to ship, same assets). Native renderers (Filament/SceneView on Android, RealityKit/SceneKit on iOS) only if WebView performance is not acceptable.

## Screens
Splash, Onboarding (language, topics, notifications opt-in), Home, Category list, Article, Search, Device list, Device detail (+3D), Compare, Saved, Settings (language, theme, notifications, font size), About/Privacy.
Navigation: bottom tabs: Home, Browse, Devices, Saved, More.

## Android (Kotlin)
- Kotlin, Jetpack Compose, Material 3 customized with our tokens, single-activity, Navigation Compose.
- Architecture: MVVM + unidirectional data flow, repository pattern, modules by feature.
- Libraries (verify latest): Hilt (DI), Retrofit or Ktor + kotlinx.serialization, Room (cache), Paging 3, Coil (images), DataStore (settings), WorkManager (sync), Firebase Cloud Messaging, Media3 (audio, Phase 6).
- Quality: ktlint/detekt, unit tests (JUnit, Turbine), Compose UI tests, baseline profiles, R8 minification, Play Pre-launch report.
- Release: signed App Bundle, internal testing track -> closed -> staged rollout. minSdk about 26 (decide by audience analytics), targetSdk per Play policy.

## iOS (Swift)
- Swift, SwiftUI, async/await, Swift Package Manager. Minimum iOS about 17 (decide later).
- Architecture: MVVM, repository pattern, feature modules.
- Libraries (verify): URLSession + Codable (or generated client), SwiftData or GRDB (cache), Nuke or Kingfisher (images), APNs, WidgetKit (Phase 6).
- Quality: SwiftLint, XCTest, UI tests, Instruments profiling.
- Release: TestFlight internal -> external -> phased release. If other social login is added, Sign in with Apple is required.
- Store rules to remember: comments/UGC need report/block/moderation; account deletion in-app; privacy labels.

## Definition of done (each app MVP)
Feed, article, search, categories, device pages, dark mode, RTL correct, push notifications, offline cache, crash-free > 99.5% in testing, store assets ready.

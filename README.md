<div align="center">

# 🥭 MangoMitra

**AI-powered regional mango farming assistant for the growers of Nashik, Maharashtra**

English · मराठी · हिन्दी

![Expo SDK 58](https://img.shields.io/badge/Expo_SDK-58-000020?logo=expo&logoColor=white)
![React Native 0.88](https://img.shields.io/badge/React_Native-0.88-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Platforms](https://img.shields.io/badge/platforms-Android%20%7C%20iOS%20%7C%20Web-0F5B2E)
![Status](https://img.shields.io/badge/status-frontend_prototype-F4A825)

</div>

---

## Overview

Mango farmers in the Nashik region face crop losses from leaf and fruit diseases, unpredictable pre-monsoon weather and the incorrect use of fertilizers and pesticides. Expert agronomic advice is often unavailable at the moment it is needed, and rarely in the farmer's own language.

**MangoMitra** puts that guidance in the farmer's pocket. It combines:
- photo-based disease diagnosis;
- fertilizer and spray-dose calculators;
- weather-aware crop advisories;
- a conversational assistant;
- a complete cultivation guide.

All of it works in English, Marathi and Hindi, and it keeps working offline in the orchard.

> **Project status: frontend prototype.**
> This repository contains the complete mobile user interface and app logic. The backend and ML model are still in development, so:
> - all content is bundled demo data;
> - AI features are simulated with deterministic mocks behind clean integration points ([see below](#integrating-the-backend-and-ml-model)).

---

## Key features

| | Feature | Description |
|---|---|---|
| 🔬 | **AI disease detection** | Capture a leaf with the camera or choose one from the gallery. The app then shows:<br>• an animated analysis;<br>• a diagnosis report with confidence score, severity and alternative possibilities;<br>• symptoms, causes and prevention;<br>• chemical and organic control, plus recommended sprays.<br>Covers 8 classes: Anthracnose, Powdery Mildew, Bacterial Canker, Sooty Mould, Die Back, Gall Midge, Cutting Weevil and Healthy. Reports are saved automatically. |
| 🌱 | **Fertilizer recommendation** | Takes tree age, number of trees, growth stage, soil type and irrigation method. It gives:<br>• N-P-K requirements per tree and for the whole orchard;<br>• the equivalent amounts of Urea, SSP, MOP and farmyard manure;<br>• a split-application schedule, stage-specific sprays and soil-health tips. |
| 🧪 | **Pesticide dosage calculator** | Covers 11 products, filtered by target problem. From sprayer and tank size, tree count and canopy size it calculates:<br>• total spray solution, product quantity, dose per tank and number of tanks;<br>• step-by-step mixing instructions;<br>• pre-harvest interval, toxicity class and safety precautions. |
| 🌦️ | **Weather and advisories** | Current conditions plus hourly and 7-day forecasts. Each day is rated for spraying. Mango-specific advisories flag spray windows, powdery mildew risk, hopper activity, irrigation timing and rain days to avoid spraying. A notebook holds orchard observations. |
| 🤖 | **Mitra AI assistant** | A chat assistant that answers farming questions in the user's language. It offers suggested questions, shows a typing indicator and keeps chat history. |
| 📖 | **Cultivation guide** | 5 major varieties (Kesar, Alphonso, Totapuri, Langra, Dasheri) and 8 in-depth guides: soil and climate, planting and spacing, irrigation, fertilizer and nutrition, pruning and canopy, flowering and fruit set, pest and disease control, and harvest and post-harvest. Searchable in all three languages, with bookmarks. |
| 🌐 | **Multilingual** | Full English, Marathi and Hindi support for every screen and every piece of content. The language can be switched instantly from onboarding or the profile. Devanagari text uses a dedicated typeface. |
| 📴 | **Offline-first** | Saved on the device: reports, notes, chat history, bookmarks, profile and settings. All content and imagery is bundled, so the app works without connectivity and shows a clear offline indicator. |
| 📱 | **Responsive design** | Adaptive layouts scale from compact 320 dp phones to tablets. On tablets, content is centred with wider grids, and layouts adjust to longer Devanagari labels. |

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | [Expo SDK 58](https://docs.expo.dev/) · React Native 0.88 · React 19.3 |
| Language | TypeScript 6 (strict mode) |
| Navigation | Expo Router (file-based routing, typed routes) with a custom tab bar |
| State & persistence | React Context + AsyncStorage |
| Connectivity | `@react-native-community/netinfo` |
| Media | `expo-image-picker`, `expo-image` |
| UI | `expo-linear-gradient`, `expo-haptics`, `@expo/vector-icons` (Ionicons) |
| Typography | Outfit (Latin) and Mukta (Devanagari) via `@expo-google-fonts` |
| Build & distribution | EAS Build (cloud builds, managed signing) |
| Quality | ESLint (`eslint-config-expo`, React Compiler rules) · `tsc` · `expo-doctor` |

---

## Getting started

### Prerequisites

- **Node.js** 20 LTS or newer
- **Expo Go** (latest version, SDK 58 support) on an Android or iOS device
- An **Expo account** (free). It is required for tunnel connections and cloud builds.

### Installation

```bash
git clone https://github.com/janhvijagtap9421-hash/MangoMitra.git
cd MangoMitra
npm install
```

### Run on a device with Expo Go

```bash
npx expo start
```

Then scan the QR code shown in the terminal:

- **Android:** open Expo Go → *Scan QR code*.
- **iOS:** use the Camera app and tap the banner.

The phone and computer must be on the same Wi-Fi network. For devices on another network, or anywhere else, use a tunnel:

```bash
npx expo login           # one-time
npx expo start --tunnel
```

### Available scripts

| Command | Description |
|---|---|
| `npm start` | Start the Expo development server |
| `npm run android` / `npm run ios` | Start and open on a connected device or emulator |
| `npm run web` | Run in the browser (useful for quick UI previews) |
| `npm run typecheck` | TypeScript type checking |
| `npm run lint` | ESLint |
| `npx expo-doctor` | Validate dependencies and project configuration |

---

## Building and distribution

Builds are produced in the cloud with **EAS Build**. Android signing credentials are managed by EAS and stored securely on Expo's servers.

```bash
npm install --global eas-cli
eas login
```

| Profile | Output | Use it for |
|---|---|---|
| `preview` | APK (internal distribution) | Quick test builds for the team |
| `production-apk` | Signed release APK | Direct sharing (WhatsApp, Drive, email) without the Play Store |
| `production` | Android App Bundle (AAB) | Google Play Store submission |

```bash
eas build -p android --profile production-apk   # installable release APK
eas build -p android --profile production       # Play Store bundle
eas submit -p android                           # upload to Google Play
```

**Before each release:**
- Increment `expo.version` and `android.versionCode` in `app.json` so devices accept the update.
- Always reuse the existing EAS-managed keystore. An app signed with a different key cannot update an installed version.

**Release APK details:**
- Requires Android 7.0 (API 24) or newer.
- Targets API 36.
- Universal (all CPU architectures), about 104 MB.

**iOS distribution** requires an Apple Developer Program membership and is delivered through TestFlight or the App Store.

> **Note:** if the project folder path contains an apostrophe, EAS cannot create its git snapshot. Either rename the folder or prefix the build with `EAS_NO_VCS=1`.

---

## Project structure

```
MangoMitra/
├── app.json                  Expo configuration (identifiers, icons, splash, permissions, EAS project)
├── eas.json                  EAS Build profiles
├── assets/
│   ├── icon.png, splash-icon.png, android-icon-*.png
│   └── images/               Bundled photography (see CREDITS.md)
└── src/
    ├── app/                  Screens. Every file is a route (Expo Router)
    │   ├── _layout.tsx       Root layout: fonts, splash screen, providers, navigation stack
    │   ├── index.tsx         Entry redirect (onboarding on first launch, otherwise home)
    │   ├── onboarding.tsx    Welcome and language selection
    │   ├── (tabs)/           Home · Guide · Scan · Mitra AI · Profile
    │   ├── scan-result.tsx   Analysis and diagnosis report
    │   ├── disease/[id].tsx  Disease details
    │   ├── variety/[id].tsx  Variety profile
    │   ├── article/[id].tsx  Cultivation guide article
    │   ├── weather.tsx       Forecast, advisories and orchard notes
    │   ├── fertilizer.tsx    Fertilizer recommendation
    │   ├── pesticide.tsx     Dosage calculator
    │   ├── reports.tsx       Saved diagnosis reports
    │   ├── notifications.tsx Alerts
    │   └── offline.tsx       Offline library and sync status
    ├── components/           Reusable UI components (Screen, Header, Card, Button, TabBar, …)
    ├── context/              App state (persisted) and language context
    ├── data/                 Demo content: diseases, pesticides, varieties, guides, assistant, weather
    ├── i18n/                 Translations: en (source), mr, hi, and the useI18n() hook
    ├── theme/                Design tokens, typography and responsive utilities
    ├── utils/                Mock AI services and formatting helpers
    └── types/                Shared TypeScript types
```

---

## Architecture

### State and offline storage
- A single `AppContext` owns all user data and persists it to AsyncStorage with debounced writes.
- Connectivity is monitored through NetInfo. When the device is offline, every screen shows a non-intrusive banner.
- Because all reference content ships with the app, every feature except a future live sync works without a network.

### Localization
- UI strings live in `src/i18n/`. English (`en.ts`) defines the keys, and TypeScript guarantees that Marathi and Hindi provide every one of them.
- Content in `src/data/` stores each text field as `{ en, mr, hi }`, so diseases, guides and advice are translated in full rather than only the interface.
- Typography switches automatically: Outfit for English, Mukta for Devanagari scripts, with line heights tuned for each.

### Design system and responsiveness
- Colours, spacing, radii, shadows and type scale are defined once in `src/theme/`.
- Dimensions scale moderately with screen width (`ms()`), clamped so text stays readable on small phones and doesn't grow too large on tablets.
- `useResponsive()` provides the content width, gutters and grid column counts. Content is capped at 760 dp and centred on large screens.

### Simulated AI services
- **Disease detection:** returns consistent, repeatable results for the same image, which makes demos and UI testing predictable.
- **Assistant:** matches questions against a trilingual knowledge base of 15 topics.

---

## Integrating the backend and ML model

The UI is separated from its data sources by a small set of functions. Replace their implementations and keep the return types, and no screen code needs to change.

| Capability | Replace | Contract |
|---|---|---|
| Disease detection | `predictLeaf()` in `src/utils/mockAi.ts` | Return `{ diseaseId, confidence, severity, alternatives }`. `diseaseId` must be one of the 8 ids in `src/types/index.ts`. |
| AI assistant | `getAnswer()` in `src/utils/chatEngine.ts` | Return the answer text for a question in the given language (call an LLM or API). |
| Weather | Generators in `src/data/weather.ts` | Return current, hourly and daily forecast data in the existing shapes. |
| Cloud sync / accounts | `sync()` in `src/context/AppContext.tsx` | Push and pull reports, notes and profile; update `lastSync`. |

---

## Adding or editing content

- **UI text:** add the key to `src/i18n/en.ts`, then add the translated value to `mr.ts` and `hi.ts`. The type checker reports any missing translation.
- **Agronomic content:** edit the files in `src/data/`. Provide every text field in all three languages.
- **Images:** add the file to `assets/images/`, register it in `src/constants/images.ts`, and record its source and license in `assets/images/CREDITS.md`.

---

## Troubleshooting

| Issue | Resolution |
|---|---|
| Expo Go cannot connect / stuck on "Opening project…" | Make sure the phone and computer share a Wi-Fi network, or use `npx expo start --tunnel`. Allow Node.js through Windows Firewall when prompted. |
| "Project is incompatible with this version of Expo Go" | Update Expo Go from the Play Store or App Store. |
| Stale screens or unexpected errors after changes | Restart with `npx expo start --clear`. |
| Reset to first-launch state | Profile → **Reset demo data**, or clear Expo Go's storage. |
| "App not installed" when installing the APK | 1. Uninstall any existing MangoMitra.<br>2. Make sure the file downloaded completely (about 104 MB).<br>3. Install from the Files app rather than from inside a messaging app.<br>4. Temporarily allow the install in Play Protect or Samsung Auto Blocker.<br>5. Free up at least 500 MB of storage. |

---

## Roadmap

- [ ] Integrate the trained leaf-disease classification model (on-device or API)
- [ ] Connect the assistant to a language model with retrieval over verified agronomy content
- [ ] Live weather data and push notifications for spray windows and weather alerts
- [ ] Farmer accounts with cloud sync of reports and notes
- [ ] Agronomist review of all dosage and fertilizer recommendations
- [ ] Play Store release

---

## Disclaimer

MangoMitra is a prototype. The doses, pre-harvest intervals, toxicity classifications and fertilizer quantities in this build reflect typical Indian recommendations and are provided for demonstration only. They have **not** been validated against official product registrations, and they must be reviewed by a qualified agronomist before farmers use the app. Always follow the product label and local agricultural department guidance.

Streptocycline is intentionally excluded from all recommendations because it is banned for agricultural use in India.

---

## Credits and license

- Photography is sourced from Wikimedia Commons under Creative Commons licenses. Full attribution is in [`assets/images/CREDITS.md`](assets/images/CREDITS.md).
- Typefaces: [Outfit](https://fonts.google.com/specimen/Outfit) and [Mukta](https://fonts.google.com/specimen/Mukta), both under the SIL Open Font License.
- Icons: [Ionicons](https://ionic.io/ionicons) (MIT).

The source code is released under the [MIT License](LICENSE), © 2026 Janhvi Jagtap. The photographs and typefaces listed above keep their own licenses.

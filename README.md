# 🚗 weels - Car Ownership Revolutionized

[![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Azure](https://img.shields.io/badge/Azure-0089D6?style=for-the-badge&logo=microsoft-azure&logoColor=white)](https://azure.microsoft.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

weels is a cross-platform mobile and web application designed to revolutionize car ownership by providing a comprehensive platform for finding, maintaining, and managing vehicles. Built with React Native and Expo, it offers a seamless experience across web, iOS, and Android platforms.

## ✨ Key Features

### 🚀 Core Features

- **Cross-platform** - Single codebase for Web, iOS, and Android
- **Car Search & Discovery** - Find your perfect vehicle with advanced filters
- **Maintenance Tracking** - Keep your car in top condition with service reminders
- **Expert Support** - 24/7 access to certified technicians
- **Mechanic Portal** - Dedicated platform for certified technicians to manage repair requests and customer communications

### 🔒 Security & Integration

- **Secure Authentication** - Microsoft Graph API integration
- **Real-time Chat** - Web-based Microsoft Teams integration
- **Email Support** - Direct communication with support team
- **Data Encryption** - End-to-end data protection

### 🌐 Web-Specific Features

- **Progressive Web App (PWA)** - Installable on any device
- **Offline Support** - Access key features without internet
- **Responsive Design** - Optimized for all screen sizes

### 📱 Mobile-Specific Features

- **Push Notifications** - Stay updated on maintenance and offers
- **Camera Integration** - Upload photos of your vehicle
- **Offline Mode** - Access important information without internet

## 🛠 Tech Stack

### Frontend

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **UI Components**: React Native Elements, NativeWind
- **State Management**: React Context API
- **Navigation**: React Navigation

### Backend

- **Authentication**: Microsoft Graph API
- **Database**: Supabase
- **Email Service**: Azure Functions
- **Real-time Chat**: Microsoft Teams

### DevOps

- **CI/CD**: GitHub Actions
- **Hosting**: Vercel (Web), Expo Application Services (Mobile)
- **Monitoring**: Application Insights

## 📱 Supported Platforms

- **Web**: Chrome, Firefox, Safari, Edge (latest versions)
- **Android**: 10.0 (API 29) and above
- **iOS**: 13.0 and above (when available)

## 📊 Performance Metrics

- **App Size**: < 30MB (Android APK)
- **Load Time**: < 2s (Web, 4G)
- **Time to Interactive**: < 3s
- **Lighthouse Score**: > 90/100

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- Expo CLI (`npm install -g expo-cli`)
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)
- Git for version control

### 🛠 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/weels.git
   cd weels
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory with the following variables:

   ```env
   # API Configuration
   EXPO_PUBLIC_API_ENDPOINT=https://weels-app-email.azurewebsites.net/api/app_email

   # Azure AD Configuration
   AZURE_CLIENT_ID=your-client-id
   AZURE_TENANT_ID=your-tenant-id
   AZURE_CLIENT_SECRET=your-client-secret

   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-key

   # Email Configuration
   SUPPORT_EMAIL=support@weels.ai

   # Optional: Enable debug mode
   DEBUG=true
   ```

4. **Install Android SDK**
   - Open Android Studio
   - Go to Tools > SDK Manager
   - Install Android SDK Platform 33 (or latest)
   - Install Android SDK Build-Tools
   - Set up Android Emulator if needed

5. **iOS Setup (macOS only)**
   - Install Xcode from the Mac App Store
   - Install Xcode Command Line Tools:
     ```bash
     xcode-select --install
     ```
   - Install CocoaPods:
     ```bash
     sudo gem install cocoapods
     ```

## 🏗 Project Structure

```
weels/
├── app/                    # Main application code
│   ├── (tabs)/            # Tab navigation screens
│   ├── components/        # Reusable UI components
│   ├── constants/         # App constants and config
│   ├── context/           # React Context providers
│   ├── hooks/             # Custom React hooks
│   └── utils/             # Utility functions
├── android/               # Android native code
├── ios/                   # iOS native code
├── assets/                # Images, fonts, and other static assets
├── public/                # Publicly accessible files
├── scripts/               # Build and utility scripts
├── .expo/                 # Expo configuration
└── .github/               # GitHub workflows and templates
```

## 📂 Folder-by-Folder Code Guide

### app/

- **Purpose**: Main application source (Expo Router). Screens map to routes, and subfolders group related screens.
- **Key files**:
  - `app/_layout.tsx`: Top-level layout and navigation shell.
  - `app/index.tsx` and `app/index.web.tsx`: Landing route for native/web.
  - `app/WebLayout.tsx`: Web layout wrapper.

#### app/(tabs)/

- **Purpose**: Bottom tab navigation screens.
- **Important screens**:
  - `home.tsx`: Home tab UI.
  - `mycar.tsx`: Entry to personal car management.
  - `cars.tsx`: Shows saved cars in a horizontally scrolling carousel using `react-native-snap-carousel`. It:
    - Loads cars from `utils/carStorage.ts` on focus and mount.
    - Renders each car slide with title and main image.
    - Provides pagination dots that call `snapToItem(index)`.
    - Navigates to `savedCarDetails` on slide press and to `repair` for the selected car via the bottom button.
  - `carsearch.tsx`, `search/`: Search flows for cars.
  - `deals.tsx` and `deals/`: Deals discovery and details.
  - `help.tsx`, `profile.tsx`, `paymentMethods.tsx`, `subscriptionspage.tsx`: Account and support related views.
  - `repair.tsx`: Repair-related tab entry.
  - `_layout.tsx`: Tabs layout configuration.

#### app/mechanic/

- **Purpose**: Technician/mechanic portal for managing repair requests and jobs.
- **Key screens**:
 - `index.tsx`: Main dashboard showing pending invites, active jobs, and assigned repair requests. Features a "DASHBOARD" title, stats cards, and job listings with status indicators.
 - `login.tsx`: Authentication screen for mechanics with email/password login.
 - `signup.tsx`: Registration form for new mechanics including shop details, contact info, and services offered.
 - `profile.tsx`: Profile management for mechanics to update shop information, contact details, and service offerings.
 - `requests.tsx`: Browse and accept pending repair requests from customers. Shows customer details, vehicle info, issue descriptions, and mileage data.
 - `jobs/[id].tsx`: Detailed job management screen for active repairs. Includes job status tracking, media upload capabilities, phase management, and customer communication tools.
 - `_layout.tsx`: Mechanic-specific navigation layout.
- **Features**:
  - Light mode design with consistent white backgrounds and green (#0f9336) accent colors
  - Single-word buttons with icons (Save, Accept, Start, Complete, Logout)
  - Half-width centered buttons for consistent UI
  - BackButton navigation component for secondary screens
  - Real-time job status updates and customer notifications
  - Media upload support for job documentation
  - Mechanic onboarding and profile management

### 🎨 UI Design Guidelines

- **Screen Layout**: All screens are balanced with equal vertical spacing between elements and utilize the full screen width
- **Typography Alignment**:
  - **TITLE** and **Text Title**: Always centered
  - **Body Text**: Left-aligned for optimal readability
  - **Buttons**: Always centered on screen
- **Consistent Spacing**: Equal vertical margins between TITLE, text content, and buttons across all screens
- **Full-Screen Utilization**: Elements are positioned to make effective use of the entire screen real estate

#### app/components/

- **Purpose**: Reusable UI components used across screens.
- **Notable components**:
  - `BackButton.tsx`: Consistent back navigation button.
  - `customBottomNavigation.tsx`: Bottom navigation actions used on multiple screens.
  - `custombutton.tsx` / `subbutton.tsx` / `paymentbutton.tsx`: Button variants.
  - `priceInput.tsx`: Price input with formatting/validation helpers.
  - `EmbeddedChatbox.tsx`: Embedded support/chat widget.
  - `LogoWithText.tsx`, `splashScreen.tsx`, `SectionNavigator.tsx`: Branding and navigation helpers.

#### app/ (top-level screens)

- `about.tsx`, `aboutweels.tsx`: About pages (with `about.web.tsx` for web)
- `blog.tsx`, `blog.web.tsx`, `(tabs)/blogs/*`: Blog list/details/search for web and native
- `carDetails.tsx`, `savedCarDetails.tsx`: Car detail views (selected car info and history)
- `carsSwipers.tsx`, `carSwipe.tsx`: Alternative swipe UIs for cars
- `contactInformation.tsx`, `support.tsx`, `support.web.tsx`: Support/contact pages
- `filters.tsx`: Filter UI for searches
- `forgotpass.tsx`, `join.tsx`, `join.web.tsx`: Auth-related flows
- `newcars.tsx`, `newCarDetails.tsx`: Add new car flows
- `premiumPlan.tsx`, `subscriptions.tsx`: Subscription purchase/management
- `questionaire.tsx`, `questions.tsx`: Questionnaires for user/car profiling
- `RecommendedShops.tsx`, `RepairServices.tsx`, `repairDetails.tsx`: Repair recommendations and details
- `search.tsx`, `search.web.tsx`: Entry points to search

### components/

- **Purpose**: Shared UI primitives and layout used by both app and web routes.
- **Highlights**:
  - `ClientLayout.tsx`, `layout.tsx`: Layout containers
  - `Header.tsx`, `FooterNavigation.tsx`, `footer.tsx`: Site chrome
  - `ParallaxScrollView.tsx`, `Collapsible.tsx`: Advanced UI effects
  - `ThemedText.tsx`, `ThemedView.tsx`: Theme-aware primitives
  - `ServiceStats.tsx`, `SubscriptionCard.tsx`: Feature-specific widgets
  - `ui/`: Smaller UI building blocks
  - `web/`: Web-only components

### hooks/

- `useTheme.tsx`, `useThemeColor.ts`, `useColorScheme(.web).ts`, `useFonts.ts`: Theme, color, and font loading hooks consumed by screens and components.

### utils/

- `carStorage.ts`: Async storage helpers for saving/reading cars. Consumed by `app/(tabs)/cars.tsx` and related detail screens.
- `serviceStorage.ts`: Storage for services/repairs selection.
- `carFilterUtils.ts`: Utility functions for car filtering.
- `send-email.ts`: Client-side email send helper to backend endpoint.
- `socialIntents.ts`: Social/chat integration helpers.
- `fontHelper.ts`: Font-related helpers.
- `route.js`: Route utilities.

### constants/

- `Cars.ts`, `Colors.ts`, `theme.ts`: Static data, color palette, and theme tokens shared across the app.

### context/

- `preferencesContext.tsx`: React Context for user/app preferences (e.g., theme, settings), used by UI to persist choices.

### config/

- `supabase.ts`: Supabase client configuration used wherever backend reads/writes are performed.

### assets/

- `fonts/`: Custom fonts loaded via `hooks/useFonts.ts`.
- `images/`: Static images and SVGs consumed by UI components and screens.

### android/ (and iOS if present)

- Native project scaffolding for building Android (and iOS). Adjust permissions, Gradle settings, and native modules here when needed.

### dist/, web/, dist.zip

- Static export/build outputs for the web distribution.

### scripts/

- `reset-project.js`: Utility script to reset local project state.

### types/

- Global TypeScript declarations for external libs and ambient types.

### Root configuration

- `app.json`, `babel.config.js`, `tailwind.config.ts`, `tsconfig.json`, `vercel.json`, `netlify.toml`: Tooling and platform configs.

## 🔍 Notable Flows

- **Car carousel (app/(tabs)/cars.tsx)**: Loads cars from storage, displays with `react-native-snap-carousel`, keeps index state in `currentCarIndex`, and navigates to details/repair based on the selected slide.
- **Support email**: UI screens (`support.tsx`/web) invoke `utils/send-email.ts` → Azure Function endpoint (see environment variables) → Microsoft Graph to send email.

## 🌐 Web-specific Code and Behavior

### Platform-specific routes and components

- `app/index.web.tsx`: Web landing route override (web-specific layout/SEO friendly content).
- `app/about.web.tsx`, `app/blog.web.tsx`, `app/support.web.tsx`: Web-optimized versions of screens (e.g., larger layouts, different navigation blocks).
- `components/web/*`: Components used only on web (e.g., social links, web-only wrappers).
- `components/ClientLayout.tsx`, `components/layout.tsx`, `app/WebLayout.tsx`: Layout primitives used to compose web pages with header/footer and main content areas.
- `global.css`: Global styles applied on web build for base typography/resets.

### How web selection works

- React Native + Expo Router prefers files with `.web.tsx` when running on web. If a `.web.tsx` file exists next to a platform-neutral file, the web version is used automatically.
- Shared logic stays in platform-neutral modules (e.g., hooks, utils), while view/layout differences are implemented in `.web.tsx` siblings.

### Web assets and build output

- `web/`: Static HTML entry points used for serverless/static hosting.
- `dist/`: Production web build output (static export). Deployed to Netlify/Vercel or any static host.
- `webpack.config.js`: Customizations for the web bundling pipeline.

### Deployment configuration

- `vercel.json`: Vercel routing/headers/static config for web deploys.
- `netlify.toml`: Netlify redirects and headers for SPA/static export.

### Notable web-only UX and features

- Larger page layouts with persistent header/footer (`Header.tsx`, `FooterNavigation.tsx`, `footer.tsx`).
- Parallax/scroll behaviors via `ParallaxScrollView.tsx` and `Collapsible.tsx` adapted for desktop.
- Blog pages under `app/(tabs)/blogs/*` are linkable as traditional web pages with search (`SearchBlog.tsx`).

## 📘 Folder-by-Folder File Reference (Detailed)

### app/(tabs)/

- `_layout.tsx`: Tab navigator layout.
- `home.tsx`: Home tab content.
- `mycar.tsx`: Entry to user’s cars hub.
- `cars.tsx`: Horizontal car slider with pagination and actions.
- `carsearch.tsx`: Car search inside tabs.
- `deals.tsx`: Deals hub index.
- `deals/dealmenu.tsx`: Deals categories.
- `deals/resultdeals.tsx`: Deal results.
- `deals/searchdeal.tsx`: Deal search.
- `deals/weelsdeal.tsx`: Featured weels deals.
- `deals/yourdeals.tsx`: User’s saved deals.
- `help.tsx`: Help center.
- `paymentMethods.tsx`: Payment methods.
- `profile.tsx`: Profile/settings.
- `repair.tsx`: Repairs entry.
- `subscriptionspage.tsx`: Subscriptions summary.
- `search/ existing.tsx | filter.tsx | search.tsx | searchmenu.tsx`: In-tab search flow.
- `blogs/blog.tsx | blogs/SearchBlog.tsx`: Blogs list and search.

### app/ (top-level screens)

- `_layout.tsx`: Root layout.
- `index.tsx`, `index.web.tsx`: Root route (native/web).
- `about.tsx`, `about.web.tsx`, `aboutweels.tsx`: About pages.
- `blog.tsx`, `blog.web.tsx`, `blogpage.tsx`: Blog pages.
- `carDetails.tsx`, `savedCarDetails.tsx`: Car details.
- `carsSwipers.tsx`, `carSwipe.tsx`: Alternate swipe UIs.
- `contactInformation.tsx`: Contact form.
- `filters.tsx`: Filters UI.
- `forgotpass.tsx`: Password recovery.
- `help.tsx`: Help (top-level).
- `join.tsx`, `join.web.tsx`: Join/Sign-up.
- `mschat.tsx`: Microsoft chat embed.
- `newcars.tsx`, `newCarDetails.tsx`: Add car flow.
- `mechanic/index.tsx`, `mechanic/login.tsx`, `mechanic/signup.tsx`, `mechanic/profile.tsx`, `mechanic/requests.tsx`, `mechanic/jobs/[id].tsx`: Mechanic portal screens for technician management.
- `premiumPlan.tsx`: Premium plan.
- `questionaire.tsx`, `questions.tsx`: Questionnaires.
- `RecommendedShops.tsx`: Shop recommendations.
- `RepairServices.tsx`, `repair.tsx`, `repairDetails.tsx`: Repair flows.
- `search.tsx`, `search.web.tsx`: Search entry (native/web).
- `subscriptions.tsx`: Subscription management.
- `support.tsx`, `support.web.tsx`: Support pages (native/web).
- `WebLayout.tsx`: Web layout wrapper.

### app/components/

- `BackButton.tsx`: Back navigation.
- `customBottomNavigation.tsx`: Bottom actions.
- `custombutton.tsx`, `subbutton.tsx`, `paymentbutton.tsx`: Button variants.
- `EmbeddedChatbox.tsx`: Chat widget.
- `LogoWithText.tsx`: Brand logo + text.
- `priceInput.tsx`: Price input helpers.
- `SectionNavigator.tsx`: Section navigation.
- `splashScreen.tsx`: Splash/loader UI.
- `CreditCardBrand.tsx`: Card brand detection.

### components/ (shared)

- `ClientLayout.tsx`, `layout.tsx`: Layout shells.
- `Header.tsx`, `footer.tsx`, `FooterNavigation.tsx`: Header/footer.
- `ParallaxScrollView.tsx`, `Collapsible.tsx`: UI effects.
- `ThemedText.tsx`, `ThemedView.tsx`: Theme primitives.
- `ServiceStats.tsx`, `SubscriptionCard.tsx`: Feature widgets.
- `HapticTab.tsx`, `HelloWave.tsx`, `ExternalLink.tsx`: Utilities & UX.
- `ui/*`: Small primitives.
- `web/*`: Web-only components.
- `__tests__/*`: Tests & snapshots.

### hooks/

- `useTheme.tsx`, `useThemeColor.ts`: Theme helpers.
- `useColorScheme.ts`, `useColorScheme.web.ts`: Color scheme detection.
- `useFonts.ts`: Font loader.

### utils/

- `carStorage.ts`: Car storage (CRUD) helpers.
- `serviceStorage.ts`: Service/repair storage.
- `carFilterUtils.ts`: List filtering helpers.
- `send-email.ts`: Calls email backend.
- `socialIntents.ts`: Social/chat integration.
- `fontHelper.ts`: Font helpers.
- `route.js`: Route utilities.

### constants/

- `cars.ts`: Sample car data.
- `Colors.ts`: Color palette.
- `theme.ts`: Theme tokens.

### context/

- `preferencesContext.tsx`: Preferences provider.

### config/

- `supabase.ts`: Supabase client config.

### assets/

- `fonts/*`: Custom fonts.
- `images/*`: App images & SVGs.

### scripts/

- `reset-project.js`: Reset caches and state.

### types/

- `global.d.ts`, `social-intents.d.ts`: Ambient types.

### Root

- `app.json`, `babel.config.js`, `tailwind.config.ts`, `tsconfig.json`: App/tooling configs.
- `vercel.json`, `netlify.toml`: Web deployment config.
- `webpack.config.js`: Web bundler overrides.

## 🧭 Architecture Overview

- Routing: Expo Router (`app/` maps to routes; `_layout.tsx` defines nested layouts/tabs)
- State: Local state + Context (`context/preferencesContext.tsx`)
- Theming: `hooks/useTheme.tsx`, `constants/Colors.ts`, `constants/theme.ts`
- Storage: Async storage helpers in `utils/*Storage.ts`
- Networking: `config/supabase.ts` for DB; `utils/send-email.ts` for Azure email
- Platform-specific: `.web.tsx` files override UI for web where needed

## 🔄 Navigation & Data Flow

- Enter app via `app/index(.web).tsx` → tabs (`app/(tabs)/_layout.tsx`) → screens like `cars.tsx`
- `cars.tsx` loads cars (`utils/carStorage.ts`) on mount/focus, tracks `currentCarIndex`, and routes to details/repairs using route params
- Support flows call `utils/send-email.ts` → Azure Function → Microsoft Graph

## 🧱 Data Models (Core)

- Car:
  - `id: string`
  - `make?: string`, `model?: string`, `year?: string | number`, `vin?: string`
  - `images?: { uri: string }[]` (first image displayed on slide)

## 💾 Storage Keys

- Cars: managed in `utils/carStorage.ts` (internal key, normalized I/O)
- Services: `utils/serviceStorage.ts` stores user-selected services/repairs

## 🖼 Screen Details (Key Files)

### app/(tabs)/cars.tsx

- Purpose: Show saved cars as slides with actions and pagination
- Loads cars on mount/focus; uses ScrollView on web and FlatList on native for horizontal paging
- Maintains `currentCarIndex`; updates on scroll end; dots call `scrollTo`/`scrollToIndex`
- Press slide → `savedCarDetails` with `carId`; Press Repairs → `repair` with `carId` and computed name
- Title centering: spacer equals instruction height ensures “Tracking Repairs” is vertically centered between page header and instruction

### app/savedCarDetails.tsx

- Display full car info by `carId`, including specs and images

### app/(tabs)/repair.tsx, app/repairDetails.tsx

- Repair index and detail; read params from navigation; show recommendations/history

### app/newcars.tsx, app/newCarDetails.tsx

- Add car flow; persist via `carStorage.ts` then navigate back

### app/(tabs)/deals/\*

- Deal discovery/search/result screens grouped by function

### app/(tabs)/search/\* and app/search(.web).tsx

- Search flows and result UIs; filters in `filter.tsx`

### app/support(.web).tsx + utils/send-email.ts

- Support form → POST to Azure Function (`EXPO_PUBLIC_API_ENDPOINT`); basic error handling in util

## 🧩 Component Details (Selected)

- app/components/customBottomNavigation.tsx: bottom action bar used across screens
- app/components/custombutton.tsx, subbutton.tsx, paymentbutton.tsx: styled button variants
- app/components/BackButton.tsx: consistent back navigation
- components/Header.tsx, footer.tsx, FooterNavigation.tsx: site chrome
- components/ParallaxScrollView.tsx, Collapsible.tsx: advanced scroll/UX wrappers

## 🎨 Theming

- Use `useTheme()` and tokens from `constants/Colors.ts`, `constants/theme.ts`; avoid hard-coded colors where feasible

## ⚙️ Utilities (Contracts)

- utils/carStorage.ts: `getCars(): Promise<Car[]>` and CRUD; returns normalized arrays
- utils/serviceStorage.ts: persist user-selected services/repairs
- utils/send-email.ts: `sendSupportEmail(payload) → Promise<{ success: boolean }>`

## 🌍 Web Differences

- `.web.tsx` overrides for screens; shared logic in hooks/utils
- `global.css` applies base web styles

## 🚦 Running the Application

### Web Development

```bash
# Start the development server
npm run web
# or
yarn web
```

### Android Development

```bash
# Start the development server
npm run android
# or
yarn android
```

### iOS Development (macOS only)

```bash
# Install iOS dependencies
cd ios && pod install && cd ..

# Start the development server
npm run ios
# or
yarn ios
```

## 🔧 Configuration

### Environment Variables

| Variable                        | Description                | Required |
| ------------------------------- | -------------------------- | -------- |
| `EXPO_PUBLIC_API_ENDPOINT`      | Base URL for API endpoints | Yes      |
| `AZURE_CLIENT_ID`               | Azure AD Application ID    | Yes      |
| `AZURE_TENANT_ID`               | Azure AD Tenant ID         | Yes      |
| `AZURE_CLIENT_SECRET`           | Azure AD Client Secret     | Yes      |
| `NEXT_PUBLIC_SUPABASE_URL`      | Supabase Project URL       | Yes      |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Anon Key          | Yes      |
| `SUPPORT_EMAIL`                 | Support email address      | No       |
| `DEBUG`                         | Enable debug mode          | No       |

### App Configuration

Edit `app.json` to configure:

- App name and display name
- Version and build numbers
- Icons and splash screen
- Permissions
- Deep linking

## 📦 Building for Production

### Android APK

```bash
# Build the Android APK
expo build:android -t apk

# Or build an Android App Bundle (AAB)
expo build:android -t app-bundle
```

### Web Build

```bash
# Create a production build for web
npm run build
# or
yarn build

# The built files will be in the 'dist' directory
```

## 🔒 Authentication Setup

1. Register an application in Azure AD
2. Configure the required permissions:
   - `Mail.Send` (Application)
   - `User.Read` (Delegated)
3. Set up redirect URIs for your platforms
4. Add client ID and secret to your environment variables

## 📧 Email Configuration

The app uses Azure Functions with Microsoft Graph API for sending emails. See the [Azure Functions Setup](#azure-functions-setup) section for detailed instructions.

## 🚀 Deployment

### Web Deployment (Vercel)

1. Push your code to a GitHub repository
2. Import the repository to Vercel
3. Configure environment variables in Vercel dashboard
4. Deploy!

### Android Deployment (Google Play Store)

1. Generate a signed APK or AAB:
   ```bash
   expo build:android -t app-bundle --release-channel production
   ```
2. Create a new release in Google Play Console
3. Upload the AAB file
4. Fill in release details and publish

## 🐛 Troubleshooting

### Common Issues

#### App Stuck on Splash Screen

If the app gets stuck on the splash screen after building the APK:

1. Check the device logs:
   ```bash
   adb logcat *:E
   ```
2. Common causes:
   - Missing or incorrect environment variables
   - Network issues when loading the JavaScript bundle
   - Native module initialization errors
3. Try these solutions:
   - Clear app data and cache
   - Rebuild the app with `--clear` flag
   - Check for native module compatibility

#### Android Build Issues

```bash
# Clean build
cd android && ./gradlew clean && cd ..

# Reset Metro bundler cache
expo start -c
```

#### iOS Build Issues

```bash
# Clean build
cd ios && pod deintegrate && pod install && cd ..

# Reset pods cache
pod cache clean --all
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style

- Follow the [React Native Style Guide](https://github.com/airbnb/javascript/tree/master/react)
- Use TypeScript types and interfaces
- Write meaningful commit messages
- Add tests for new features

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Expo](https://expo.dev/) for the amazing development experience
- [React Native Elements](https://reactnativeelements.com/) for UI components
- [Microsoft Graph API](https://docs.microsoft.com/en-us/graph/) for authentication
- [Supabase](https://supabase.com/) for backend services

## 📞 Support

For support, email support@weels.ai or open an issue on GitHub.

---

## 📱 Platform-Specific Setup

### Android Setup

1. Install Android Studio
2. Install Android SDK Platform 33 or later
3. Set up Android Emulator or connect a physical device
4. Enable USB debugging on your device

### iOS Setup (macOS only)

1. Install Xcode from the Mac App Store
2. Install Xcode Command Line Tools
3. Install CocoaPods
4. Set up an iOS Simulator or connect a physical device

## Project Structure

```
weels/
├── app/                    # Main application code
│   ├── (tabs)/             # Tab navigation screens
│   ├── components/         # Reusable components
│   ├── constants/          # App constants and configuration
│   ├── context/            # React context providers
│   ├── hooks/              # Custom React hooks
│   └── utils/              # Utility functions
├── assets/                 # Static assets (images, fonts, etc.)
├── android/                # Android native code
├── ios/                    # iOS native code
├── public/                 # Publicly accessible files
└── scripts/                # Build and utility scripts
```

## Building for Production

### Android APK

```bash
# Build the Android APK
expo build:android -t apk

# Or build an Android App Bundle (AAB)
expo build:android -t app-bundle
```

### Web Build

```bash
# Create a production build for web
npm run build
# or
yarn build

# The built files will be in the 'dist' directory
```

## Authentication

We use Microsoft Graph API for authentication. To set up:

1. Register an application in Azure AD
2. Configure the required permissions (Mail.Send, User.Read)
3. Set up redirect URIs
4. Add client ID and secret to your environment variables

## Email Support

The app integrates with Azure Functions for email support. See the [Email Configuration](#email-configuration) section for setup instructions.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Expo](https://expo.dev/) for the amazing cross-platform development experience
- [React Native Elements](https://reactnativeelements.com/) for the UI components
- [Microsoft Graph API](https://docs.microsoft.com/en-us/graph/overview) for authentication and email services
- [Supabase](https://supabase.com/) for backend services

---

## Graph API Email Configuration

This section documents how to set up and configure the Graph API for sending emails from your application.

### Prerequisites for Graph API Email

- Azure AD application with the following API permissions:
  - `Mail.Send` (Application permission)
  - `User.Read` (Delegated permission)
- Valid Office 365 mailbox
- Admin consent for the required permissions

### Step 1: Configure Azure AD Application

1. Navigate to [Azure Portal](https://portal.azure.com)
2. Go to **Azure Active Directory** → **App registrations**
3. Select your application or create a new one
4. Under **API Permissions**, ensure you have:
   - `Microsoft Graph` > `Mail.Send` (Application)
   - `Microsoft Graph` > `User.Read` (Delegated)
5. Click **Grant admin consent** for your organization

### Step 2: Configure Authentication

1. In your application registration, go to **Certificates & secrets**
2. Create a new client secret if you don't have one
3. In **Authentication** > **Platform configurations**:
   - Add a new **Single-page application** platform
   - Set redirect URIs for your application (e.g., `http://localhost:3000` for development)
   - Enable **Access tokens** and **ID tokens**

### Step 3: Environment Variables

Add these to your `.env.local` file:

```env
# Azure AD App Configuration
AZURE_CLIENT_ID=your-client-id
AZURE_TENANT_ID=your-tenant-id
AZURE_CLIENT_SECRET=your-client-secret
AZURE_AUTHORITY=https://login.microsoftonline.com/${AZURE_TENANT_ID}

# Graph API Configuration
GRAPH_API_ENDPOINT=https://graph.microsoft.com/v1.0
GRAPH_API_SCOPE=https://graph.microsoft.com/.default

# Sender Email
SUPPORT_EMAIL=your-support@domain.com
```

### Step 4: Code Implementation

The application uses the Microsoft Authentication Library (MSAL) to authenticate and acquire tokens for the Graph API. The main components are:

1. **Authentication Context** - Handles token acquisition and management
2. **Email Service** - Contains methods for sending emails using the Graph API
3. **API Routes** - Expose endpoints for the frontend to trigger email sending

### Troubleshooting

- **403 Forbidden**: Ensure admin consent is granted for all required permissions
- **401 Unauthorized**: Verify your client secret hasn't expired
- **400 Bad Request**: Check that all required permissions are correctly configured
- **Mailbox not found**: Verify the sender email exists in your Office 365 tenant

### Security Considerations

- Store secrets in environment variables, never in source code
- Use Key Vault for production environments
- Implement proper error handling and logging
- Regularly rotate client secrets
- Follow the principle of least privilege when assigning permissions

## Azure Backend Setup

The support email feature uses Azure Functions with Microsoft Graph API to send emails from your company's Office 365 account.

### Prerequisites

- Azure subscription
- Office 365 account with valid mailbox (e.g., `hello@weels.ai`)
- Admin access to Azure AD

### Part 1: Azure AD App Registration

#### Step 1: Register Application

1. Go to [Azure Portal](https://portal.azure.com)
2. Navigate to **Azure Active Directory** → **App registrations**
3. Click **+ New registration**
4. Fill in:
   - **Name**: `weels Support Email Service`
   - **Supported account types**: `Accounts in this organizational directory only`
   - **Redirect URI**: Leave blank
5. Click **Register**

#### Step 2: Copy Credentials

From the **Overview** page, copy:

- **Application (client) ID** → Your `AZURE_CLIENT_ID`
- **Directory (tenant) ID** → Your `AZURE_TENANT_ID`

#### Step 3: Create Client Secret

1. Go to **Certificates & secrets**
2. Click **+ New client secret**
3. Description: `Support Email Secret`
4. Expiration: 24 months
5. Click **Add**
6. **IMMEDIATELY COPY THE VALUE** → Your `AZURE_CLIENT_SECRET`
   - ⚠️ You can only see this once!

#### Step 4: Grant API Permissions

1. Go to **API permissions**
2. Click **+ Add a permission**
3. Choose **Microsoft Graph**
4. Choose **Application permissions** (NOT Delegated)
5. Search and add: `Mail.Send`
6. Click **Add permissions**
7. Click **✓ Grant admin consent for [Your Organization]**
8. Confirm

### Part 2: Azure Function Setup

#### Step 1: Create Function App

1. In Azure Portal, click **+ Create a resource**
2. Search for **Function App**
3. Fill in:
   - **Function App name**: `weels-app-email` (must be globally unique)
   - **Runtime stack**: Node.js
   - **Version**: 20 LTS
   - **Region**: Choose nearest to your users
   - **Plan type**: Consumption (Serverless)
4. Click **Review + create** → **Create**

#### Step 2: Configure Environment Variables

1. Go to your Function App
2. Navigate to **Configuration** (under Settings)
3. Click **+ New application setting** for each:

| Name                  | Value                          |
| --------------------- | ------------------------------ |
| `AZURE_CLIENT_ID`     | Your app client ID from Step 2 |
| `AZURE_CLIENT_SECRET` | Your client secret from Step 3 |
| `AZURE_TENANT_ID`     | Your tenant ID from Step 2     |
| `SENDER_EMAIL`        | `hello@weels.ai`               |
| `RECIPIENT_EMAIL`     | `hello@weels.ai`               |

4. Click **Save** at the top
5. Click **Continue** when prompted about restart

#### Step 3: Deploy Function Code

1. In Function App, go to **Functions**
2. Click **+ Create**
3. Choose **Develop in portal**
4. Template: **HTTP trigger**
5. Name: `app_email`
6. Authorization level: **Anonymous**
7. Click **Create**
8. Go to **Code + Test**
9. Replace content with the backend code (see `azure-function/index.js`)
10. Click **Save**

#### Step 4: Add Dependencies

Create a new file `package.json` in the function:

```json
{
  "name": "support-function",
  "version": "1.0.0",
  "dependencies": {
    "@microsoft/microsoft-graph-client": "^3.0.7",
    "isomorphic-fetch": "^3.0.0"
  }
}
```

Azure will automatically install dependencies.

#### Step 5: Enable CORS

1. Go to **CORS** (under API section)
2. Add allowed origins:
   - For local dev: `http://localhost:8081`
   - For production: Your production URL
3. Click **Save**

### Part 3: Testing

#### Test with Azure Portal

1. Go to **Functions** → **app_email**
2. Click **Code + Test**
3. Click **Test/Run**
4. Body:

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "message": "This is a test"
}
```

5. Click **Run**

#### Test with cURL

```bash
curl -X POST https://weels-app-email.azurewebsites.net/api/app_email \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","message":"Testing"}'
```

Expected response:

```json
{
  "success": true,
  "message": "Support request sent successfully"
}
```

---

## Project Structure

```
.
├── app/                    # Main application code
│   ├── support.tsx        # Support page with form
│   └── components/        # Reusable components
├── azure-function/        # Backend code (deploy to Azure)
│   ├── index.js          # Main function handler
│   └── package.json      # Dependencies
├── .env.local            # Environment variables (create this)
└── README.md             # This file
```

---

## Troubleshooting

### Error: "Failed to get access token"

- Verify `AZURE_CLIENT_ID`, `AZURE_CLIENT_SECRET`, `AZURE_TENANT_ID` in Function App Configuration
- Check client secret hasn't expired

### Error: "Insufficient privileges"

- Ensure `Mail.Send` permission has admin consent granted
- Wait 5-10 minutes for permissions to propagate

### Error: "Invalid recipient"

- Verify `SENDER_EMAIL` is a valid mailbox in your Office 365 organization
- Account must have Exchange Online license

### CORS errors

- Add your frontend URL to CORS settings in Function App
- For local dev, add `http://localhost:8081`

### Emails not arriving

- Check spam/junk folder
- Verify `RECIPIENT_EMAIL` is correct
- Check Azure Function logs: **Functions** → **app_email** → **Monitor**

---

## Learn More

### Expo Resources

- [Expo documentation](https://docs.expo.dev/)
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/)

### Azure Resources

- [Azure Functions documentation](https://docs.microsoft.com/azure/azure-functions/)
- [Microsoft Graph API](https://docs.microsoft.com/graph/)

---

## Community

- [Expo on GitHub](https://github.com/expo/expo)
- [Discord community](https://chat.expo.dev)

---

## Security Notes

- Never commit `.env.local` to version control
- Store Azure credentials securely
- Use separate email for sending (e.g., `noreply@weels.ai`)
- Monitor function logs regularly
- Set calendar reminder for client secret expiration

---

## Cost Estimate

**Azure Function (Consumption Plan):**

- First 1 million executions/month: FREE
- Estimated cost for 1,000 support emails/month: ~$0.00

**Microsoft 365:** Included in existing subscription

---

## Support

For issues or questions:

1. Check Azure Function logs in Azure Portal
2. Verify all environment variables are set correctly
3. Ensure API permissions are granted with admin consent
4. Check that sender email has a valid mailbox

---

## License

This project is part of weels.

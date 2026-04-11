# SchoolApp

SchoolApp is an Expo-based productivity application designed to support students with task management, revision tracking, and focused study sessions. It uses Expo Router and React Native components to deliver a clean mobile experience on Android, iOS, and web.

## Key features

- Tab-based navigation for core workflow areas: Home, Tasks, Timer, and Profile.
- Task management with add/delete/complete controls and persistent storage.
- Revision timer with break settings, custom presets, and streak tracking.
- Profile dashboard with XP progress, achievement status, and subject tracking.
- Data persistence using AsyncStorage to retain user progress across sessions.

## Project structure

- `app/`: Main application routes and screens.
- `app/(tabs)/`: Tabbed interface screens for the app.
- `components/`: Reusable UI components such as tasks and XP progress bars.
- `assets/`: Fonts, icons, and image assets for the app.
- `scripts/reset-project.js`: Reset utility for restoring starter structure.

## Installation

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the Expo development server:

   ```bash
   npx expo start
   ```

3. Open the app on a device or simulator via the Expo CLI options.

## Available scripts

- `npm start`: Launch the Expo development server.
- `npm run android`: Run the app on an Android device or emulator.
- `npm run ios`: Run the app on an iOS simulator.
- `npm run web`: Run the app in a browser.
- `npm test`: Run Jest tests.
- `npm run lint`: Run Expo lint checks.
- `npm run reset-project`: Reset the starter project structure.

## Notes

- The app is built with Expo SDK 52 and React Native 0.76.
- Persistent application state is managed with `@react-native-async-storage/async-storage`.
- The current implementation focuses on student productivity workflows and can be extended with additional subject analytics or calendar integration.

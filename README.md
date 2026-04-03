# Ansh Bookings 📅
### "Bharat to the World" – Professional Scheduling, Simplified.

Ansh Bookings is a high-performance, minimalist scheduling application built for the modern Indian professional. It provides a clean, monochromatic interface for managing availability and booking appointments without the complexity of traditional tools.

---

## ✨ Features

- **Monochromatic UI**: A premium "Ansh Apps" aesthetic with full support for System Dark Mode.
- **Smart Availability**: Define custom time ranges, buffer times, and recurring schedules.
- **Instant Booking Links**: Generate and share professional booking links instantly.
- **Smart Address Lookup**: Integrated Indian Post Pincode API for automatic city and state population.
- **Mobile-First Design**: Optimized for high-speed touch interactions and haptic feedback.
- **Themed Components**: Consistent design language across all screens via a unified `ThemeContext`.

---

## 🎨 Design System

This project follows the **Ansh Apps Style Guide**:
- **High Contrast**: Pure Blacks (`#000000`) and Whites (`#FFFFFF`).
- **Modern Geometry**: 12px corner radius for inputs, 28px/full rounding for primary buttons.
- **Architectural Spacing**: Strict 24px horizontal gutters for a spacious, professional feel.

---

## 🛠️ Technology Stack

- **Framework**: [Expo](https://expo.dev) / React Native
- **Language**: TypeScript
- **Navigation**: Expo Router (File-based routing)
- **State Management**: React Context API
- **Icons**: Ionicons (Vector Icons)
- **Feedback**: Expo Haptics

---

## 🚀 Getting Started

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### 2. Installation
Clone the repository and install dependencies:
```bash
npm install
```

### 3. Running the App
Start the development server:
```bash
npx expo start
```
- Press `a` for Android Emulator.
- Prees `i` for iOS Simulator.
- Scan the QR code with the **Expo Go** app to run on a physical device.

---

## 📁 Project Structure

- **`/app`**: Component-based routing and main screens.
- **`/components`**: Reusable themed UI elements and shared layouts.
- **`/context`**: Global application states (Theme, Auth, Preferences).
- **`/constants`**: Design tokens, colors, and static configuration.
- **`/hooks`**: Custom React hooks for theme and hardware interactions.
- **`/assets`**: Project-wide images, fonts, and branding assets.

---

## 🏗️ Building for Production

To create a production build, use [EAS Build](https://docs.expo.dev/build/introduction/):
```bash
npx eas build --platform android
# or
npx eas build --platform ios
```

---

## 🤝 Contributing
For internal development, please follow the **Bharat to the World** design philosophy: keep it clean, keep it fast, and keep it monochromatic.

---

© 2026 Ansh Apps. All rights reserved.

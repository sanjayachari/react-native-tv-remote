# React Native TV Remote

An open-source React Native TV remote control application for Android and iOS. Control Android TV devices from your smartphone with wireless navigation, volume, and playback controls.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React Native](https://img.shields.io/badge/React%20Native-0.89.1-blue.svg)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-blue.svg)](https://www.typescriptlang.org/)

## Table of Contents

- [Project Description](#project-description)
- [Key Features](#key-features)
- [Screenshots](#screenshots)
- [Supported Platforms](#supported-platforms)
- [Supported TV Devices](#supported-tv-devices)
- [How It Works](#how-it-works)
- [TV Connectivity and Pairing](#tv-connectivity-and-pairing)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Development Environment Setup](#development-environment-setup)
- [Running on Android](#running-on-android)
- [Running on iOS](#running-on-ios)
- [Permissions](#permissions)
- [Troubleshooting](#troubleshooting)
- [Frequently Asked Questions](#frequently-asked-questions)
- [Project Roadmap](#project-roadmap)
- [How to Contribute](#how-to-contribute)
- [License](#license)
- [Acknowledgements](#acknowledgements)

## Project Description

React Native TV Remote is a simple, ad-free open-source TV remote app that connects to Android TV devices using the Android TV Remote Protocol v2. The app provides a modern dark theme with iOS-style design and haptic feedback for button presses.

This React Native Android TV remote control app enables you to control your Android TV from your smartphone via a local Wi-Fi connection. The app supports one-time pairing with certificate persistence, so you don't need to pair again after the initial setup.

## Key Features

- **IP-based Connection**: Connect to Android TV devices using the device's local IP address
- **One-time Pairing**: Certificate-based pairing with persistent storage - no need to pair again
- **Remote Control Buttons**: Power, D-Pad (Up/Down/Left/Right), OK, Back, Home
- **Volume Controls**: Volume up and down buttons
- **Keyboard Input**: On-screen keyboard for text entry on your TV
- **Modern UI**: Dark theme with iOS-style design and intuitive layout
- **Haptic Feedback**: Tactile feedback on button presses
- **Connection Status**: Real-time connection status indicator
- **Error Handling**: Clear error messages for troubleshooting
- **Certificate Management**: Automatic saving and retrieval of pairing certificates

## Screenshots

*Screenshots coming soon*

## Supported Platforms

- **Android**: Android 5.0 (API 21) and higher
- **iOS**: iOS 13.0 and higher

## Supported TV Devices

This React Native TV remote is compatible with Android TV devices that support the Android TV Remote Protocol v2, including:

- Android TV devices (various manufacturers)
- MarQ Android TV
- Other Android TV-compatible devices

**Note**: This app is designed specifically for Android TV. It does not support Samsung Tizen, LG webOS, Roku, Fire TV, or other non-Android TV platforms.

## How It Works

The React Native TV Remote app uses the Android TV Remote Protocol v2 to communicate with your TV:

1. **Discovery**: You enter your TV's local IP address (e.g., 192.168.1.100)
2. **Pairing**: The app initiates a pairing process on port 6467
3. **Certificate Exchange**: Your TV displays a 4-digit pairing code, which you enter in the app
4. **Certificate Storage**: The app saves the pairing certificate locally using AsyncStorage
5. **Control**: Once paired, the app sends remote control commands on port 6466

The app uses the [react-native-androidtv-remote](https://github.com/vricosti/react-native-androidtv-remote) library for the TV connection implementation.

## TV Connectivity and Pairing

### Pairing Process

1. Ensure your phone and TV are on the same Wi-Fi network
2. Find your TV's IP address in TV Settings > Network > Network Status
3. Open the app and tap the gear icon (⚙️) to open settings
4. Enter your TV's IP address
5. Tap "Connect"
6. Your TV will display a 4-digit pairing code
7. Enter the code in the app
8. Once paired, the app saves the certificate automatically

### Reconnecting

After the initial pairing, the app automatically reconnects when you open it, as long as:
- Your phone and TV are on the same network
- The TV's IP address hasn't changed
- The TV hasn't been reset or unpaired

### Network Requirements

- Both devices must be on the same local Wi-Fi network
- Ports 6467 (pairing) and 6466 (control) must be accessible
- No internet connection required after pairing

## Technology Stack

- **React Native**: 0.89.1
- **TypeScript**: 6.0.3
- **react-native-androidtv-remote**: 1.0.1 - Android TV Remote Protocol implementation
- **react-native-tcp-socket**: 6.2.0 (patched) - TCP socket communication
- **@react-native-async-storage/async-storage**: 3.2.1 - Certificate and IP persistence
- **react-native-haptic-feedback**: 3.0.0 - Haptic feedback
- **react-native-paper**: 5.15.5 - UI components
- **react-native-vector-icons**: 10.3.0 - Icons
- **react-native-safe-area-context**: 5.5.2 - Safe area handling

## Prerequisites

### For Android Development

- **Node.js**: >= 22.11.0
- **Java JDK**: 17 or higher
- **Android SDK**: Android 13 (API 33) or higher
- **Android Studio**: Recommended for SDK setup and emulator management

### For iOS Development

- **macOS**: Latest version recommended
- **Xcode**: 15 or higher
- **CocoaPods**: For iOS dependency management
- **Node.js**: >= 22.11.0

## Installation

1. Clone the repository:

```bash
git clone https://github.com/sanjayachari/react-native-tv-remote.git
cd react-native-tv-remote
```

2. Install dependencies:

```bash
npm install
```

3. Apply patches for react-native-tcp-socket:

```bash
npx patch-package
```

Note: The patch is automatically applied via the `postinstall` script in package.json.

## Development Environment Setup

### Android Setup

1. Install Android SDK via Android Studio
2. Set up environment variables:

```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

3. Create `android/local.properties` file with your SDK path:

```properties
sdk.dir=/path/to/your/Android/Sdk
```

### iOS Setup

1. Install CocoaPods:

```bash
sudo gem install cocoapods
```

2. Install iOS dependencies:

```bash
cd ios
pod install
cd ..
```

## Running on Android

### Debug Build

To run the app in debug mode on an Android device or emulator:

```bash
npm run android
```

### Release APK

To build a release APK for distribution:

```bash
cd android
./gradlew assembleRelease
```

The APK will be located at:
```
android/app/build/outputs/apk/release/app-release.apk
```

### Install on Android Device

1. Enable "Install from Unknown Sources" in your phone's settings
2. Transfer the APK to your phone
3. Open the APK file to install

### Debug APK (for testing)

```bash
cd android
./gradlew assembleDebug
```

The debug APK will be at:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

## Running on iOS

### Development Build

To run the app on an iOS simulator or device:

```bash
npm run ios
```

### Using Xcode

1. Open `ios/AndroidTVRemote.xcworkspace` in Xcode
2. Select your development team in "Signing & Capabilities"
3. Connect your iPhone via USB
4. Select your device as the target
5. Click Run (Cmd+R)

### Release IPA

1. In Xcode, select "Any iOS Device" as the target
2. Product > Archive
3. Follow the prompts to distribute the app

## Permissions

### Android Permissions

The app requires the following permissions (defined in `android/app/src/main/AndroidManifest.xml`):

- `INTERNET`: Required for network communication with the TV
- `CHANGE_WIFI_MULTICAST_STATE`: Required for network discovery and communication

### iOS Permissions

The app uses local network communication. iOS may prompt for local network access when the app first attempts to connect to your TV.

## Troubleshooting

### Pairing Fails

If pairing fails, try the following:

1. **Check Network**: Ensure your phone and TV are on the same Wi-Fi network
2. **Verify IP Address**: Confirm the TV's IP address is correct
3. **Enable Remote Control**: Check that your TV's "Remote Control" or "Android TV Remote" feature is enabled in settings
4. **Restart Devices**: Restart both your TV and phone
5. **Check Firewall**: Ensure ports 6467 and 6466 are not blocked by your router's firewall
6. **TV Firewall**: Some TVs have firewall settings that may block incoming connections

### Common Error Messages

- **"Connection failed"**: TV is unreachable (wrong IP, different network, or TV is off)
- **"Pairing failed"**: Wrong pairing code or TV pairing timeout
- **"Device unpaired"**: TV has been reset or pairing was revoked; pair again
- **"WiFi IP may have changed"**: Your TV's IP address changed; update it in settings

### Debug Logging

To enable debug logging:

**Android:**
```bash
npx react-native log-android
```

**iOS:**
```bash
npx react-native log-ios
```

### Clearing Saved Pairing Data

If you need to clear saved pairing data:

**Android:**
```bash
adb shell pm clear com.androidtvremote
```

**iOS:**
Delete and reinstall the app

## Frequently Asked Questions

### Does this app work with Samsung/LG/Roku/Fire TV?

No, this app is designed specifically for Android TV devices. It uses the Android TV Remote Protocol v2, which is not compatible with other TV platforms.

### Do I need an internet connection?

No, the app only requires a local Wi-Fi connection between your phone and TV. No internet connection is needed after pairing.

### Can I control multiple TVs?

Currently, the app stores one TV IP address and certificate. To control multiple TVs, you would need to clear the saved data and pair with a different TV.

### Is my data secure?

The app uses certificate-based authentication for pairing. Your pairing certificate is stored locally on your device using AsyncStorage. No data is sent to external servers.

### Why does the app need WiFi multicast permission?

The CHANGE_WIFI_MULTICAST_STATE permission is required for proper network communication with the TV over the local network.

## Project Roadmap

Future enhancements planned for this React Native TV remote:

- [ ] TV discovery via mDNS/Bonjour
- [ ] Support for multiple TV profiles
- [ ] Touchpad/gesture support
- [ ] Voice search integration
- [ ] Channel list and favorites
- [ ] Input source switching
- [ ] Media playback controls (play/pause, seek)
- [ ] Improved error messages and troubleshooting guide

## How to Contribute

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to contribute to this React Native TV remote project.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgements

- Built with [React Native](https://reactnative.dev/)
- Uses [react-native-androidtv-remote](https://github.com/vricosti/react-native-androidtv-remote) by [vricosti](https://github.com/vricosti)
- Originally based on [Android TV Remote](https://github.com/louis49/androidtv-remote) by [louis49](https://github.com/louis49)

---

**GitHub Repository**: [https://github.com/sanjayachari/react-native-tv-remote](https://github.com/sanjayachari/react-native-tv-remote)

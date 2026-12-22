# Changelog

All notable changes to the React Native TV Remote project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned
- TV discovery via mDNS/Bonjour
- Support for multiple TV profiles
- Touchpad/gesture support
- Voice search integration
- Channel list and favorites
- Input source switching
- Media playback controls (play/pause, seek)

## [1.0.0] - 2025-12-22

### Added
- Initial release of React Native TV Remote
- IP-based connection to Android TV devices
- One-time pairing with certificate persistence
- Remote control buttons: Power, D-Pad, OK, Back, Home
- Volume up and down controls
- On-screen keyboard for text entry
- Modern dark theme with iOS-style design
- Haptic feedback on button presses
- Connection status indicator
- Error handling with clear messages
- Automatic certificate storage using AsyncStorage
- TypeScript implementation
- Android and iOS support
- Comprehensive documentation

### Technical Details
- React Native 0.89.1
- TypeScript 6.0.3
- react-native-androidtv-remote 1.0.1
- react-native-tcp-socket 6.2.0 (with patch)
- Android TV Remote Protocol v2 (ports 6467 for pairing, 6466 for control)

### Documentation
- README with installation and usage instructions
- CONTRIBUTING.md with contribution guidelines
- CODE_OF_CONDUCT.md
- SECURITY.md
- LICENSE (MIT)

[Unreleased]: https://github.com/sanjayachari/react-native-tv-remote/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/sanjayachari/react-native-tv-remote/releases/tag/v1.0.0

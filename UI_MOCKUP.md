# UI Mockup Description

Since I cannot take a screenshot without the Android SDK/emulator, here is a detailed description of the UI:

## Overall Layout

- **Background**: True black (#000000)
- **Theme**: Modern iOS-style dark theme
- **One-screen design** with no navigation between multiple screens

## Top Status Bar

- **Left**: Small colored status dot
  - Gray = Disconnected
  - Orange = Connecting
  - Blue = Pairing
  - Green = Connected
  - Red = Error
- **Center**: Status text (e.g., "Connected", "Disconnected")
- **Right**: Gear icon (⚙️) to toggle settings panel

## Settings Panel (when gear icon tapped)

- Dark gray rounded card (#1A1A1A background)
- **Label**: "TV IP Address"
- **Input field**: Dark gray (#2A2A2A) with white text, placeholder "192.168.1.xxx"
- **Button**: Blue "Connect" button (or red "Disconnect" when connected)

The panel collapses once connected, hiding the IP input until you tap the gear again.

## Remote Controls

### Power Button
- Large circular red button at the top
- White power icon (⏻)
- Size: 64x64

### D-Pad
- Circular layout with 5 buttons
- **Up**: Top - Arrow up (▲)
- **Down**: Bottom - Arrow down (▼)
- **Left**: Left side - Arrow left (◀)
- **Right**: Right side - Arrow right (▶)
- **Center (OK)**: Larger circular button in the middle with "OK" text
- All buttons: Dark gray (#2A2A2A) with white icons/text
- Soft rounded corners (rounded-28)

### Action Buttons (below D-Pad)
- Two smaller buttons side by side
- **Left**: Back button with left arrow (◀)
- **Right**: Home button with home icon (⌂)
- Both: Dark gray (#333) with white icons
- Size: 56x56

## Pairing Modal

When first connecting (no saved certificate):

- Semi-transparent black overlay
- Dark gray card centered
- **Title**: "Enter Pairing Code"
- **Subtitle**: "Enter the code shown on your TV"
- **Input**: Large text field for 4-digit code (centered, letter-spaced)
- **Buttons**: "Cancel" (gray) and "Submit" (blue)

## Error Display

When an error occurs:

- Light red background card (semi-transparent)
- Red text with error message
- Dismiss (X) button on the right

## Visual Characteristics

- **Typography**: Clean, sans-serif, white text
- **Spacing**: Generous padding and margins
- **Buttons**: Soft press animation (opacity change)
- **Haptics**: Light feedback on every button press (iOS)
- **Safe Areas**: Proper padding for notches/status bars

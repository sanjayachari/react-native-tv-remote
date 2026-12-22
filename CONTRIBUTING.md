# Contributing to React Native TV Remote

Thank you for your interest in contributing to the React Native TV Remote project! This document provides guidelines and instructions for contributing.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Environment Setup](#development-environment-setup)
- [Making Changes](#making-changes)
- [Commit Message Conventions](#commit-message-conventions)
- [Pull Request Guidelines](#pull-request-guidelines)
- [Reporting Bugs](#reporting-bugs)
- [Feature Requests](#feature-requests)
- [Code Quality Expectations](#code-quality-expectations)

## Code of Conduct

This project adheres to a Code of Conduct. By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

## Getting Started

### Prerequisites

Before contributing, ensure you have:

- Node.js >= 22.11.0
- Git installed and configured
- For Android development: Java JDK 17+, Android SDK, Android Studio
- For iOS development: macOS, Xcode 15+, CocoaPods

### Fork and Clone

1. Fork the repository on GitHub
2. Clone your fork locally:

```bash
git clone https://github.com/YOUR_USERNAME/react-native-tv-remote.git
cd react-native-tv-remote
```

3. Add the upstream remote:

```bash
git remote add upstream https://github.com/sanjayachari/react-native-tv-remote.git
```

## Development Environment Setup

1. Install dependencies:

```bash
npm install
```

2. Apply patches:

```bash
npx patch-package
```

3. For iOS, install pods:

```bash
cd ios
pod install
cd ..
```

4. Create a local branch for your changes:

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

## Making Changes

### Code Style

- Follow the existing code style in the project
- Use TypeScript for type safety
- Follow React Native best practices
- Use meaningful variable and function names
- Add comments for complex logic

### Testing

- Test your changes on both Android and iOS when applicable
- Ensure the app builds successfully
- Test on real devices when possible
- Verify that existing functionality is not broken

### Documentation

- Update the README if your change affects user-facing functionality
- Add inline comments for complex code
- Update relevant documentation files

## Commit Message Conventions

Use clear and descriptive commit messages. Follow this format:

```
type: subject

body (optional)

footer (optional)
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Examples

```
feat: add touchpad gesture support for TV navigation

Implement swipe gestures for d-pad navigation and add
configuration options for sensitivity.

Closes #123
```

```
fix: resolve pairing timeout on slower networks

Increase the pairing timeout from 30s to 60s to accommodate
slower network connections.
```

## Pull Request Guidelines

### Before Submitting

1. Ensure your code follows the project's style guidelines
2. Update documentation if needed
3. Add tests if applicable
4. Rebase your branch on the latest upstream main:

```bash
git fetch upstream
git rebase upstream/main
```

5. Ensure your branch builds successfully:

```bash
npm run android
# or
npm run ios
```

### Submitting a Pull Request

1. Push your branch to your fork:

```bash
git push origin feature/your-feature-name
```

2. Open a pull request on GitHub
3. Fill out the PR template
4. Link related issues using `#issue-number`
5. Wait for code review

### PR Review Process

- Maintainers will review your PR
- Address feedback and make requested changes
- Once approved, your PR will be merged

## Reporting Bugs

### Before Reporting

1. Check existing issues to avoid duplicates
2. Verify the bug still exists on the latest version
3. Gather necessary information

### Bug Report Template

When reporting a bug, include:

- **Description**: Clear description of the bug
- **Steps to Reproduce**: Detailed steps to reproduce the issue
- **Expected Behavior**: What you expected to happen
- **Actual Behavior**: What actually happened
- **Environment**:
  - OS version (Android/iOS)
  - React Native version
  - Device model
  - TV model (if applicable)
- **Screenshots/Logs**: Screenshots or relevant logs

### How to Report

1. Go to the [Issues](https://github.com/sanjayachari/react-native-tv-remote/issues) page
2. Click "New Issue"
3. Select "Bug Report"
4. Fill out the template
5. Submit

## Feature Requests

### Before Requesting

1. Check existing feature requests
2. Consider if the feature aligns with the project's goals
3. Think about implementation complexity

### Feature Request Template

When requesting a feature, include:

- **Description**: Clear description of the feature
- **Problem**: What problem does this solve?
- **Proposed Solution**: How should this be implemented?
- **Alternatives**: Any alternative solutions considered
- **Additional Context**: Any other relevant information

### How to Request

1. Go to the [Issues](https://github.com/sanjayachari/react-native-tv-remote/issues) page
2. Click "New Issue"
3. Select "Feature Request"
4. Fill out the template
5. Submit

## Code Quality Expectations

### TypeScript

- Use TypeScript for all new code
- Avoid `any` types when possible
- Define proper interfaces and types
- Enable strict type checking

### React Native

- Follow React Native best practices
- Use functional components with hooks
- Avoid class components unless necessary
- Properly clean up effects and event listeners

### Performance

- Optimize re-renders where appropriate
- Use memoization for expensive computations
- Avoid unnecessary state updates
- Test on lower-end devices

### Security

- Never commit API keys or sensitive data
- Use environment variables for configuration
- Follow security best practices for network communication

## Questions?

If you have questions about contributing, feel free to:

- Open a discussion on GitHub
- Ask in an existing issue
- Contact the maintainers

Thank you for contributing to React Native TV Remote!

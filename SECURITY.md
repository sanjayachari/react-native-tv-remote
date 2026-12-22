# Security Policy

## Supported Versions

Currently, only the latest version of React Native TV Remote is supported with security updates.

## Reporting a Vulnerability

If you discover a security vulnerability in this project, please report it responsibly.

### How to Report

Please report security vulnerabilities through GitHub's private vulnerability reporting feature:

1. Go to the [Security](https://github.com/sanjayachari/react-native-tv-remote/security) tab
2. Click "Report a vulnerability"
3. Fill out the form with details about the vulnerability

This will create a private report that only the project maintainers can see.

### What to Include

When reporting a vulnerability, please include:

- A description of the vulnerability
- Steps to reproduce the issue
- Potential impact of the vulnerability
- Any suggested mitigations or fixes (if known)
- Your name/handle for credit (optional)

### Responsible Disclosure

- Please do not publicly disclose security vulnerabilities before they have been fixed
- Allow the maintainers reasonable time to investigate and address the issue
- The maintainers will acknowledge receipt of your report and provide an estimated timeline for resolution
- Once a fix is available, a security advisory will be published

### What Not to Do

- Do not open a public issue for security vulnerabilities
- Do not discuss security vulnerabilities in public channels (Discussions, social media, etc.)
- Do not attempt to exploit the vulnerability on production systems

## Security Best Practices

This project follows security best practices:

- No API keys or secrets are committed to the repository
- Network communication uses local Wi-Fi only (no external servers)
- Pairing certificates are stored locally on the device using AsyncStorage
- The app requests only necessary permissions

## Security Updates

Security updates will be released as:

- Patch releases for critical vulnerabilities
- Minor releases for non-critical security improvements

Users are encouraged to keep their app updated to the latest version.

## Acknowledgments

We thank all researchers who responsibly report security vulnerabilities to help improve the security of React Native TV Remote.

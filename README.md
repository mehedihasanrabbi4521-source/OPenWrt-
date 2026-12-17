OpenWrt Control Center v6.2.0

Your OpenWrt Network. Clearly in Control.

A powerful, free and open-source Android application for managing OpenWrt routers, monitoring network performance, controlling Wi-Fi, managing hotspot businesses, and administering network infrastructure from one place.

Developer: Mehedi Hasan
Current Source Version: 6.2.0
Platform: Android
Technology: Capacitor 6, JavaScript, Java, Node.js, SQLite
License: See repository license information.

"Official Website" (https://mehedihasanrabbi4521-source.github.io/OPenWrt-/)

"GitHub Repository" (https://github.com/mehedihasanrabbi4521-source/OPenWrt-)

"Download Latest Release" (https://github.com/mehedihasanrabbi4521-source/OPenWrt-/releases/latest)

---

What's New in v6.2.0

Version 6.2.0 introduces major improvements to router compatibility, network reliability, speed testing, dashboard personalization and hotspot payments.

1. Compatibility Center

- Automatic router model and hardware detection.
- OpenWrt firmware and kernel identification.
- CPU architecture, RAM and storage analysis.
- opkg and apk package manager detection.
- Firewall and kernel module detection.
- Feature-specific compatibility assessment.
- Pre-installation dependency checks.
- Safe package installation with verification.
- Automatic rollback of packages installed during a failed operation.
- Offline IPK/APK package installation.
- Compatibility report export.
- Light and Full performance profiles.

2. Wi-Fi Client Internet Failover

- Automatic primary and backup internet switching.
- Multiple ping health checks.
- DNS and HTTP connectivity verification.
- Failure and recovery thresholds.
- Route metric management.
- Backup connection verification.
- Switching loop protection.
- Automatic rollback on failure.
- Manual failover controls.
- Event history.
- AP+STA hardware compatibility warnings.

3. Improved Speed Test

- Verified download and upload measurements.
- Adaptive download chunks.
- Ping, jitter and packet loss.
- Interface selection.
- Server latency ranking.
- BDIX server identification.
- Fast.com token discovery with fallback.
- Cloudflare upload measurement.
- Test cancellation.
- Historical results with status information.
- Partial-result detection when other traffic affects measurements.

4. Smart Router Dashboard

- Automatic router manufacturer and model identification.
- Verified manufacturer-hosted product images.
- Custom router photo support.
- Permanent image caching.
- Offline image availability.
- Live internet status indicator.
- Per-radio Wi-Fi signal indicators.
- Failover status monitoring.

5. Additional Improvements

- Just Breathe and Aspire fonts.
- Import custom font files.
- Nagad manual payment verification.
- Upay manual payment verification.
- Rocket manual payment verification.

---

Main Features

Router Management

- Router dashboard and system monitoring.
- CPU, RAM and storage monitoring.
- Network traffic monitoring.
- Connected device management.
- DHCP and static IP management.
- DNS and firewall configuration.
- Network interfaces and routing.
- Wi-Fi and guest network management.
- Router services and package management.
- Configuration backup and restore.
- Firmware management and installation guidance.

Network Intelligence

- Network topology.
- Latency monitoring and heatmaps.
- Internet quality monitoring.
- Wi-Fi environment analysis.
- Per-device usage analytics.
- Router health monitoring.
- Security auditing.
- Network diagnostics.
- Network Toolkit with 43 tools.
- Router Compatibility Engine.

VPN & Remote Access

- WireGuard configuration import.
- VPN Kill Switch.
- DNS over TLS.
- IPv6 management.
- WAN MAC cloning.
- MTU configuration.
- Cloudflare relay.
- ZeroTier integration.
- Remote connectivity management.
- Telegram integration.

Smart Automation

- Scheduled reboot.
- Automatic backups.
- Custom automation rules.
- Webhook and MQTT integration.
- Router Assistant.
- Configuration verification.
- Rollback and restore.
- Signed declarative plugin system.
- Read-only mode.
- Multi-router Fleet Management.
- Audit logs and support bundles.

Hotspot Management

- Separate guest hotspot network.
- Captive portal integration.
- Custom voucher packages.
- Voucher generation and management.
- Multi-device vouchers.
- Free trials.
- Customer blocking.
- Voucher pause and resume.
- Online session management.
- Quick Sell.
- Printable voucher cards.
- Sales reports and analytics.
- Customer management.
- CSV exports.

Payment Gateway

- Separate Node.js payment backend.
- Multi-tenant architecture.
- Hosted payment storefront.
- Sandbox and Live credentials.
- Gateway configuration wizard.
- Online package pricing.
- Reserved voucher inventory.
- Order management.
- Server-side payment verification.
- Webhook validation.
- Refund workflows.
- Revenue reports.
- Audit trails.

Supported automated payment adapters include Stripe, PayPal, Paystack, Flutterwave, Razorpay, Mollie, SSLCommerz, aamarPay, bKash, ShurjoPay, Mercado Pago and Square, along with a Custom REST/JSON/XML adapter.

Nagad, Upay and Rocket are available through owner-verified manual payment workflows, not automated merchant APIs.

User Experience

- Light and Dark themes.
- Nothing OS theme.
- Liquid Glass 2.0.
- Orbit theme.
- Custom fonts.
- Bengali typography support.
- Multilingual interface.
- Tablet and foldable layouts.
- PIN and biometric application security.
- Improved Android Back navigation.
- Instructions Center with searchable guides.

---

Compatibility

OpenWrt Control Center uses capability-based compatibility detection.

Actual feature availability depends on:

- Router hardware.
- Firmware version.
- Installed packages.
- Available storage and memory.
- Kernel modules.
- Firewall backend.
- Router permissions.

Compatibility reports are guidance, not certification. Untested hardware should not be considered fully supported.

---

Installation

1. Visit the GitHub Releases page.
2. Download the latest APK.
3. Install it on your Android device.
4. Connect your phone to the router or use a supported remote connection.
5. Enter your router address and login credentials.
6. Explore the available management features.

Important: The v6.2.0 source package must first pass the Android build workflow before its APK can be published.

---

Payment Backend Deployment

The payment backend requires Node.js 22.13 or newer.

Docker deployment is supported.

Refer to:

"backend/README.md"

Configure the required environment variables, HTTPS domain and master encryption key before enabling live payments.

---

Testing & Verification

The v6.2.0 source includes automated unit and browser tests.

- 23 unit test suites reported passing.
- 22/22 new v6.2.0 browser checks passed.
- Router-side scripts tested against mock router environments.
- Payment backend tested using mock providers.
- JavaScript syntax validation completed.

Testing Limitations

The following have not been verified:

- Physical OpenWrt router operation.
- Real Android device testing.
- Android APK compilation for this release.
- Live payment processing.
- Real provider sandbox transactions.
- Real hardware failover behaviour.
- Live manufacturer image discovery.

Two pre-existing browser regression failures are documented in "docs/TEST_REPORT_6.2.0.md".

---

Security & Privacy

- Router credentials are protected using Android Keystore integration.
- Payment gateway credentials use AES-256-GCM encryption on the backend.
- Payment verification is performed server-side.
- Read-only mode restricts app-side write operations.
- Plugin manifests require signature verification.
- Support bundles include sensitive-data redaction.

Read "docs/SECURITY.md" for further information.

---

Project Documentation

File| Description
RELEASE_NOTES.md| Version history
BUILD_INSTRUCTIONS.md| Android build instructions
docs/ARCHITECTURE.md| Application architecture
docs/ROUTER_COMPATIBILITY.md| Compatibility engine
docs/TEST_REPORT_6.2.0.md| Test results
docs/SECURITY.md| Security documentation
docs/API_REFERENCE.md| API reference
backend/README.md| Payment backend deployment

---

Disclaimer

OpenWrt Control Center is an independent third-party application.

It is not affiliated with, endorsed by, or officially supported by the OpenWrt project.

Router configuration changes can affect connectivity. Always maintain a backup before performing important operations.

---

Developer

Mehedi Hasan

GitHub: https://github.com/mehedihasanrabbi4521-source

Website: https://mehedihasanrabbi4521-source.github.io/OPenWrt-/

Feedback, bug reports, feature requests and contributions are welcome.

OpenWrt Control Center — One App. Complete Router Control.

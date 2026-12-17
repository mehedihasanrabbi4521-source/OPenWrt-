
￼
OpenWrt Control Center v6.2.0
Your OpenWrt Network. Clearly in Control.
A powerful Android application for OpenWrt router management, network monitoring, automation and hotspot business administration.
� � �
￼ ￼ ￼ ￼

📦 App Store Listing
￼ 
OpenWrt Control Center
Mehedi Hasan · Network & Router Management
Android application
Version v6.2.0
Application ID: com.openwrt.controlcenter
Capacitor 6

📥 Get the App
Build
Download
ARM64 APK
Open v6.2.0 Release Assets
Universal APK
Open v6.2.0 Release Assets
Open the release page and choose the APK asset appropriate for your device. The release page is the source of truth for the currently published files.
Download Latest Release · View All Releases
🌟 About the App
OpenWrt Control Center brings a wide range of OpenWrt router administration tools into one Android application. It combines everyday router controls with network diagnostics, compatibility checks, internet failover, VPN tools, automation, hotspot voucher management and a separate payment backend for hotspot operators.
The goal is to make router management more accessible while keeping advanced controls and their requirements visible. Actual feature availability depends on the router hardware, firmware, installed packages, permissions and network configuration.
One App. Complete Router Control.
🆕 What's New in v6.2.0
Version 6.2.0 is a major update after the v5.2.2 generation, building on the v6.1.1 payment gateway and Instructions Center release.
1. 🧩 Compatibility Center
Detects router model and board, firmware, kernel and CPU architecture.
Checks CPU cores, RAM and free flash storage.
Detects opkg, apk or no package manager, along with configured package feeds.
Checks firewall backend, root access, kernel modules, TUN, Wi-Fi radios and required tools.
Reports feature-level support status for selected networking features.
Generates a pre-installation report with dependencies, resource estimates, blockers and reboot requirements.
Verifies package installation and rolls back packages installed by a failed operation.
Uninstall removes only packages recorded as installed by that feature operation.
Validates supplied offline .ipk and .apk package files, including filename, size, magic bytes and optional SHA-256.
Exports a compatibility report.
2. ⚡ Light & Full Performance Profiles
Automatic or manual profile selection.
Automatic Light recommendation based on low RAM, low free flash or a single low-capacity CPU core.
Light and Full keep the same feature availability.
Profiles tune polling intervals, log/history size, failover check intervals and parallel transfers.
3. 🔁 Wi-Fi Client Internet Failover
Router-side owcc-failover daemon using procd integration.
Multiple ping targets, DNS checks and HTTP 204 checks.
Configurable failure and recovery thresholds.
Minimum hold time and maximum switches per hour.
Backoff and flap protection.
STA association wait and backup connection verification before switching.
Route-metric override and subnet-overlap/routing-loop protection.
Rollback when a switching step fails.
Manual modes: Auto, Force Backup, Force Primary, Pause and Unlock.
Capped persistent event history.
AP+STA hardware/channel limitation detection and warnings.
4. 🚀 More Reliable Router-Based Speed Test
Download speed calculated from verified transferred bytes and measured time.
Upload speed calculated from verified uploaded bytes and measured time.
Adaptive download chunk sizes.
WAN counters used as a cross-check; unrelated traffic can mark a result Partial.
Success, Partial, Timeout, Failed and Cancelled result states.
Ping, jitter and packet-loss measurements.
Interface selection and latency-based server ranking.
BDIX server flag.
Fast.com token auto-discovery with built-in fallback.
Cloudflare upload endpoint used for the upload portion of the Fast.com mode; it is labelled separately because Fast.com itself does not provide an upload test.
One test at a time, router lock and cancellation.
History includes result status, jitter and packet loss.
5. 🖼 Smart Router Photo on Dashboard
Identifies router vendor and model.
Looks for the manufacturer's own product page and verifies the exact model in the page title.
Accepts validated JPEG, PNG or WebP images hosted by the manufacturer.
Checks image size, dimensions and file signature.
Caches verified images in IndexedDB with source and hash information.
Supports a custom user-provided router photo.
Uses a labelled generic silhouette when a matching image cannot be verified.
Dashboard also includes internet-status glow, per-radio signal bars and failover status indicator.
6. 💳 Nagad, Upay & Rocket Manual Payment Workflows
Customers submit a transaction ID (TrxID) after paying the hotspot owner's number.
The owner checks their own payment statement and approves or rejects the request.
Duplicate transaction IDs are blocked.
Amount and currency are validated by the payment backend.
The workflow never asks customers for a PIN or OTP.
Important: These three methods are owner-verified manual workflows, not automated Nagad, Upay or Rocket merchant API integrations.
7. 🔤 New Fonts
Just Breathe and Aspire fonts are bundled.
Additional font choices can be imported by the user where licensing permits.
🚀 Main Features
📡 Router Management
Router dashboard and system information.
CPU, RAM and storage monitoring.
WAN and internet connection status.
Live network traffic information.
Connected-device management.
DHCP and static IP configuration.
DNS and firewall management.
Network interfaces and routing.
Wi-Fi and guest network management.
Router service and package management.
Configuration backup and restore tools.
Firmware information and installation guidance.
📊 Network Monitoring & Intelligence
Latency monitoring.
Ping, jitter and packet loss.
Internet quality checks.
Network topology.
Wi-Fi environment and channel analysis.
Per-device usage analytics.
Router health monitoring.
Security audit.
Network diagnostics and event history.
Latency heatmaps.
🧩 Compatibility & Package Management
Hardware and firmware detection.
Package manager and feed detection.
Dependency and resource checks.
Package installation and removal.
Offline package-file validation.
Installation verification and rollback.
Compatibility report export.
🔁 Internet Failover
Primary and backup internet selection.
Automatic connectivity monitoring.
Multi-target ping, DNS and HTTP health checks.
Backup verification before switching.
Route metric management.
Loop protection and rollback.
Manual failover controls and event history.
⚡ Speed Test
Download and upload measurement.
Ping, jitter and packet loss.
Server latency ranking.
BDIX server identification.
Fast.com token discovery and fallback.
Cloudflare upload measurement for the Fast.com mode.
Interface selection and test history.
🔐 VPN & Remote Connectivity
WireGuard .conf import with validation.
VPN Kill Switch with restore support.
DNS over TLS using Stubby.
VPN configuration management.
IPv6 configuration.
WAN MAC cloning and MTU configuration.
Cloudflare relay integration.
ZeroTier integration.
Remote router connectivity.
Telegram integration and notifications.
🛠 Network Toolkit
A collection of 43 networking utilities, including:
IP and subnet calculator.
DNS lookup.
Port checking.
WHOIS lookup.
MTU testing.
Network diagnostics.
Connection inspection.
MTR and TCP dump utilities.
Additional troubleshooting tools.
Availability of individual tools depends on router packages and permissions.
🏪 Hotspot Management
Guest hotspot network and captive portal integration.
Custom hotspot packages.
Voucher generation and management.
Single-device and multi-device vouchers.
Voucher expiry management.
Customer blocking.
Pause and resume.
Free trial configuration.
Online session monitoring.
Voucher sharing and printable cards.
Hotspot sales tracking.
💰 Sales Desk & Business Management
Quick Sell.
Cash, mobile money, bank transfer, card and other payment records.
Customer management.
Sales ledger.
Revenue analytics.
Package-wise reports.
Date-based filtering.
CSV export.
Separation of verified online payments from manual sales records.
💳 Payment Gateway
The project includes a separate Node.js payment backend for hotspot owners.
Features:
Guided Simple and Advanced gateway setup.
Country, currency and provider selection.
Separate Sandbox and Live credentials.
Gateway connection test.
Package-specific online prices.
Reserved voucher inventory.
Public storefront and QR code.
Store link sharing through supported messaging/social apps.
Orders dashboard and order audit trail.
Revenue reporting by gateway, currency and package.
CSV export, payment re-verification and refund workflows.
Implemented adapter list (mock-tested; not live-provider verified):
Stripe, PayPal, Paystack, Flutterwave, Razorpay, Mollie, SSLCommerz, aamarPay, bKash, ShurjoPay, Mercado Pago, Square and a Custom REST/JSON/XML adapter.
Refund support differs by provider. Some provider refunds are recorded manually; check the backend documentation and provider support level before enabling a production workflow.
Manual providers: Nagad, Upay and Rocket use owner-verified TrxID workflows. Automated merchant APIs are not implemented for these providers.
🤖 Automation & Router Assistant
Scheduled router reboot.
Scheduled backups.
Custom automation rules.
Webhook and MQTT integrations.
Router Assistant recommendations.
Change verification.
Restore points and rollback support.
Automation history.
🛡 Security & Privacy
PIN-based application lock.
Biometric authentication integration.
Android Keystore-based protection for saved router credentials.
App-side read-only mode and command restrictions.
Command validation.
Signed declarative plugin manifests with ECDSA P-256 verification.
Payment credential encryption using AES-256-GCM on the backend.
Server-side payment verification.
Webhook signature checks and replay protection.
Rate limiting and SSRF protection.
Sensitive-data redaction in support bundles.
Read the security documentation before exposing router or payment services to the internet.
🌐 Multi-Router Fleet Management
Multiple router profiles.
Router inventory and groups.
Fleet overview.
Bulk configuration operations.
Router-specific history.
Audit logs and support bundles.
🎨 Themes, Fonts & Personalization
Light and Dark modes.
Nothing OS theme.
Liquid Glass 2.0.
Orbit theme.
Additional built-in themes.
Bundled fonts and custom font import.
Text scaling and high-contrast options.
Reduced-motion support.
🌍 Language & Accessibility
English and Bengali interface support.
Expanded 58-language vocabulary framework.
Language search and fallback.
RTL layout support.
Tablet and foldable responsive layouts.
Translation coverage varies: some advanced screens and router-generated output may remain in English.
📖 Instructions Center
38 searchable help topics.
English and Bengali instructions.
Hotspot and payment guides.
Provider-specific help.
Backend hosting, HTTPS and deployment guidance.
Backup and troubleshooting instructions.
Copy-to-clipboard support.
🖼 Screenshots
Explore selected screens from the v6.2.0 source package.
￼ 
System Management ￼ 
Wi-Fi Management ￼ 
Speed Test ￼ 
Network Toolkit ￼ 
Dashboard ￼ 
Device Management ￼ 
IPv6 Management ￼ 
Router Services 
📋 Router Compatibility
OpenWrt Control Center uses a capability-based compatibility system. It inspects the router and reports which capabilities appear available, limited, missing or untested.
Feature availability depends on:
Router model, board, chipset and radio hardware.
OpenWrt or vendor firmware version.
Kernel version and available modules.
CPU architecture, RAM and free flash.
Installed packages and configured package feeds.
Firewall backend and router permissions.
Compatibility detection is not a certification that a feature works on every physical router. Untested models must remain labelled untested until verified on the actual device.
Known Limitations
Data Usage Monitor currently requires nftables. iptables-only firmware is reported as unsupported; there is no iptables fallback yet.
AP+STA operation depends on the radio and driver. On some single-radio devices, the AP must use the STA channel.
Some advanced features require additional router packages, kernel modules or root permissions.
Rain 101 5G (Globe) has no verified physical-device result and remains untested.
Router photo discovery relies on live search and manufacturer product-page markup. If discovery fails, the app uses a generic router image. Fixture tests do not guarantee all live manufacturer sites will work.
📲 Installation
Open the v6.2.0 GitHub Release.
Download the APK asset suitable for your Android device.
Install the APK. Android may ask you to allow installation from the selected source.
Connect your phone to the OpenWrt router, or configure a supported remote connection.
Enter the router address and the required login credentials.
Open the available management tools.
Use a router account with only the permissions required for the operations you intend to perform. Create a router backup before major configuration changes.
🖥 Payment Backend Deployment
The payment backend is located in backend/ and requires Node.js 22.13 or newer. It uses the built-in node:sqlite module and has no npm runtime dependencies.
Docker Quick Start
cd backend
cp .env.example .env
Configure the required values, including a strong MASTER_KEY, PUBLIC_URL and registration settings. Configure the Caddy domain and DNS as described in backend/README.md, then run:
docker compose up -d
Check the health endpoint:
curl https://your-domain/health
Production note: Use HTTPS, protect the master encryption key, back up the SQLite database and verify each payment provider's current requirements before accepting real payments.
Full guide: backend/README.md inside the source archive.
🧪 Testing & Verification
The v6.2.0 source package includes automated unit tests and browser tests using mock routers, local test servers and fixture data.
Test Area
Reported Result
Unit test suites
23 suites passed
New v6.2.0 browser checks
22/22 passed
Compatibility engine and install/rollback tests
Passed in mock environment
Failover daemon logic
Tested against fake router commands and local test services
Speed test engine
Tested against a local throttled test server
Router photo discovery
Fixture tests only
Payment backend
Mock-provider tests
Verification Boundaries
The v6.2.0 APK is published in the GitHub Release.
The supplied test report does not document physical-router testing or real Android-device runtime testing.
The report does not document live payment processing or real provider sandbox transactions.
Real procd service startup, real iw behaviour, actual AP+STA behaviour and live external speed-test endpoints were not verified by the mock test report.
Two older browser regression failures (run_relay.py and run_step4.py) are documented as pre-existing in the report.
See docs/TEST_REPORT_6.2.0.md inside the source archive for the detailed test environment and results.
🔒 Security
The project includes application-side safeguards and a separate payment-backend security model. These do not replace securing the router itself.
Android Keystore-based protection for saved router credentials.
Application PIN and biometric unlock integration.
App-side read-only command and file-write restrictions.
Signed declarative plugin manifests.
AES-256-GCM encryption for payment gateway credentials.
Server-side payment verification and webhook protections.
Rate limiting, SSRF guard and sensitive-data redaction.
Important: App-side read-only mode does not prevent a user who knows the router credentials from changing the router through another client. Do not expose router administration or the payment backend publicly without appropriate access controls and HTTPS.
See docs/SECURITY.md inside the source archive.
📚 Project Documentation
The complete source archive contains the project's detailed documentation, including:
RELEASE_NOTES.md — version history and changes.
BUILD_INSTRUCTIONS.md — Android build workflow.
docs/ARCHITECTURE.md — application architecture.
docs/ROUTER_COMPATIBILITY.md — compatibility engine and limitations.
docs/SECURITY.md — security notes.
docs/API_REFERENCE.md — API reference.
docs/TEST_REPORT_6.2.0.md — v6.2.0 test report.
backend/README.md — payment backend deployment.
relay/README.md — relay setup.
These files are inside the source ZIP and are not separate repository-root files unless the archive is extracted.
Download the v6.2.0 source and documentation
🛠 Technology Stack
Technology
Purpose
HTML5 / CSS3
Application interface and themes
JavaScript
Application logic
Capacitor 6
Android integration
Java
Native Android components
OpenWrt ubus / JSON-RPC
Router communication
SSH
Supported router-management fallback
Shell scripts
Router-side operations
Node.js
Payment backend
SQLite
Backend database
Docker / Caddy
Backend deployment options
⚠️ Disclaimer
OpenWrt Control Center is an independent third-party application. It is not affiliated with, endorsed by, or officially supported by the OpenWrt project. OpenWrt is a trademark of its respective owners.
Some functions require compatible router hardware, firmware, packages, permissions and additional configuration. Compatibility indicators are informative and do not guarantee operation on untested devices.
Payment provider integrations require valid merchant accounts, credentials and compliance with each provider's requirements. Verify payment status before issuing vouchers or providing services.
Always keep a backup before making important router configuration changes. The developer is not responsible for connectivity loss, firmware failures, service interruptions or data loss resulting from use of the application.
👨‍💻 Developer

￼
Mehedi Hasan
Creator & Developer — OpenWrt Control Center
� � �
Feedback · Bug Reports · Feature Requests · Contributions
OpenWrt Control Center
One App. Complete Router Control.
Built with passion by Mehedi Hasan.
⭐ If you find this project useful, consider starring the repository!

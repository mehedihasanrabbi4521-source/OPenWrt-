# OpenWrt Android App on GitHub: OpenWrt Control Center

![OpenWrt Control Center: Android app to manage compatible OpenWrt routers](assets/social-preview.png)

**OpenWrt Control Center** is an independent **OpenWrt Android app on GitHub** for managing compatible routers from an Android phone or tablet. This repository is the source-code home for an **OpenWrt router management app**, with documentation for Wi-Fi administration, connected-device monitoring, network diagnostics, and supported VPN, remote-access, and hotspot workflows.

If you are searching GitHub for an **OpenWrt Android app**, **OpenWrt router management app**, **OpenWrt Wi-Fi management tool**, or **Android app to manage an OpenWrt router**, this is the repository for OpenWrt Control Center. It is a router-management application—not an OpenWrt firmware distribution—and it does not install or flash OpenWrt. Available features depend on router hardware, OpenWrt version, installed packages, network access, and permissions.

Use this repository to explore the app project and documentation, or visit GitHub Releases to download the published Android APK.

> 💻 **Need to install OpenWrt first?** Use **[OpenWrt Universal Flasher](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher)**, our OpenWrt firmware installer for Windows, then manage the router with this Android app.

- **Download the latest Android APK:** [GitHub Releases](https://github.com/mehedihasanrabbi4521-source/OPenWrt-/releases/latest)
- **Official project website:** [OpenWrt Control Center](https://mehedihasanrabbi4521-source.github.io/OPenWrt-/)
- **Android app information:** [Features, setup and APK details](https://mehedihasanrabbi4521-source.github.io/OPenWrt-/android-app.html)
- **Source code and documentation:** browse this repository below.
- **OpenWrt Android app source code on GitHub:** [OpenWrt Control Center repository](https://github.com/mehedihasanrabbi4521-source/OPenWrt-).


## 💻 Install OpenWrt from Windows: OpenWrt Universal Flasher

[![OpenWrt Universal Flasher: OpenWrt firmware installer for Windows 10 and 11](https://raw.githubusercontent.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/main/assets/banner.svg)](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher)

**[OpenWrt Universal Flasher](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher)** is a Windows 10/11 app that helps you **identify your router, download official OpenWrt firmware and install it**, with safety checks, backup and recovery guidance.

| Step | App | Platform | What it does |
|---|---|---|---|
| 1. Install OpenWrt | **[OpenWrt Universal Flasher](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher)** | Windows | Flash, upgrade, back up and recover your router |
| 2. Manage the router | **OpenWrt Control Center** (this repository) | Android | Wi-Fi, devices, hotspot, VPN and speed tests |

- ⬇️ **[Download OpenWrt Universal Flasher v7.9.7 for Windows](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/releases/tag/v7.9.7)** (pre-release)
- 📚 **[Router install guides: 532 models, English and বাংলা](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/blob/main/guides/README.md)**
- 🔍 **[Check if your router is listed](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/blob/main/guides/ALL_ROUTERS.md)**
- 🧯 **Flashing errors and fixes:** [English](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/blob/main/guides/troubleshooting-en.md) · [বাংলা](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/blob/main/guides/troubleshooting-bn.md)

> ⚠️ OpenWrt Universal Flasher has not been tested on real router hardware. Being listed is not a guarantee, and a wrong flash can permanently brick a router. Match the exact model and hardware revision first.

## Low-RAM OpenWrt Hotspot and Router Optimization (v6.5.3)

Set up a voucher hotspot with a captive portal and reduce router load from your Android phone, including on small routers such as the Xiaomi Mi Router 4C.

- **Low-RAM OpenWrt hotspot setup:** one button on the Hotspot page for routers with little memory. It checks free storage, frees RAM, installs nodogsplash and uses a lighter client limit. Routers with 64 MB RAM or less get these settings automatically.
- **Reduce router load:** frees memory cache and temporary files without removing packages; enables software flow offloading when no hotspot or SQM is installed.
- **OpenWrt speed test fix:** works on routers whose BusyBox has no `timeout` command.
- **Cleaner Android UI:** fixes vertically broken text in Assistant cards and mixed English/Bangla labels.
- **Hotspot reliability:** setup turns flow offloading off so clients cannot skip the captive portal.

Results depend on the router, free storage, firmware and internet connection.

## OpenWrt Android Router Management: Quick Answers

**What is this GitHub repository for?**  
This is the GitHub repository for OpenWrt Control Center, an Android application for administering and monitoring compatible OpenWrt routers. It contains project files, documentation, and links to published APK releases.

**Can I use it with any router or every OpenWrt feature?**  
Not necessarily. Compatibility and available controls depend on the router model, hardware capabilities, OpenWrt and kernel versions, installed packages, permissions, and network configuration. Check the compatibility information before relying on a specific feature.

**Can I manage an OpenWrt router from an Android phone?**  
Yes. OpenWrt Control Center is an Android app for managing compatible routers that are already running OpenWrt. Connect through a supported local or remote network path and use the features available for that router.

**What can this OpenWrt router management app do?**  
Depending on router capabilities and installed packages, it can monitor system and network status, manage Wi-Fi and connected devices, run diagnostics and speed tests, manage supported VPN and hotspot workflows, and perform other router-administration tasks.

**Can a low-RAM router run an OpenWrt hotspot?**  
Often, yes. Use **Low-RAM router setup** on the Hotspot page. The router still needs internet access and enough free storage to install nodogsplash.

**Does this app install or flash OpenWrt firmware?**  
No. It is a router-management app, not a firmware installer or flasher. Install and configure OpenWrt on the router separately before connecting the app. On a Windows PC, you can use [OpenWrt Universal Flasher](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher) for that step.

**How do I install OpenWrt on my router from Windows?**  
Download [OpenWrt Universal Flasher](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/releases/tag/v7.9.7), then follow the [install guide for your router model](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/blob/main/guides/README.md). Check the hardware revision on the router label before flashing.

**Where can I download the OpenWrt Android APK?**  
Download the latest published APK from the [OpenWrt Control Center GitHub Releases](https://github.com/mehedihasanrabbi4521-source/OPenWrt-/releases/latest). Read setup instructions and feature details on the [official Android app page](https://mehedihasanrabbi4521-source.github.io/OPenWrt-/android-app.html).

**Is this an official OpenWrt project?**  
No. OpenWrt Control Center is an independent third-party project and is not affiliated with or endorsed by the OpenWrt project.


---



<div align="center">

<img src="assets/readme-v6.2.0/logo.png" width="130" alt="OpenWrt Control Center Logo">

**OpenWrt Control Center**

*Your OpenWrt Network. Clearly in Control.*

<h2 align="center">A Complete Android Platform for OpenWrt Router Management</h2>

Manage routers, monitor network performance, configure Wi-Fi, automate network operations, manage VPN connections and operate hotspot businesses — all from one application.

<p>
<a href="https://github.com/mehedihasanrabbi4521-source/OPenWrt-/releases/latest"><img src="https://img.shields.io/badge/DOWNLOAD_APK-v6.5.3-16A34A?style=for-the-badge&logo=android&logoColor=white" alt="Download the OpenWrt Control Center APK v6.5.3"></a>
<a href="https://mehedihasanrabbi4521-source.github.io/OPenWrt-/"><img src="https://img.shields.io/badge/OFFICIAL_WEBSITE-Visit-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Visit the official OpenWrt Control Center website"></a>
<a href="https://github.com/mehedihasanrabbi4521-source/OPenWrt-"><img src="https://img.shields.io/badge/GITHUB-Repository-181717?style=for-the-badge&logo=github&logoColor=white" alt="OpenWrt Control Center GitHub repository"></a>
</p>

<img src="https://img.shields.io/badge/Version-6.5.3-blue?style=flat-square" alt="Version 6.5.3">
<img src="https://img.shields.io/badge/Platform-Android-green?style=flat-square&logo=android" alt="Platform Android">
<img src="https://img.shields.io/badge/Router-OpenWrt-00A859?style=flat-square" alt="Router platform OpenWrt">
<img src="https://img.shields.io/badge/Framework-Capacitor_6-119EFF?style=flat-square" alt="Framework Capacitor 6">

</div>

---


## 📱 App Information

<table>
<tr>
<td width="35%" align="center">
<img src="assets/readme-v6.2.0/logo.png" width="120" alt="Application Icon">
</td>
<td width="65%">

**OpenWrt Control Center**

**Developer:** Mehedi Hasan

**Category:** Network & Router Management

**Version:** v6.5.3

**Platform:** Android

**Application ID:** `com.openwrt.controlcenter`

**Framework:** Capacitor 6

**Router Platform:** OpenWrt

</td>
</tr>
</table>

> Router not running OpenWrt yet? Start with [OpenWrt Universal Flasher for Windows](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher).

## 📥 Download OpenWrt Control Center APK

**Latest release:** v6.5.3

| File | Download |
|---|---|
| `OpenWrt-Control-Center-v6.5.3.apk` | [Download APK](https://github.com/mehedihasanrabbi4521-source/OPenWrt-/releases/latest) |
| `SHA256SUMS.txt` (checksum) | [View release assets](https://github.com/mehedihasanrabbi4521-source/OPenWrt-/releases/latest) |

[View all releases](https://github.com/mehedihasanrabbi4521-source/OPenWrt-/releases) · [Official website](https://mehedihasanrabbi4521-source.github.io/OPenWrt-/)

---

## 🌟 About the Application

OpenWrt Control Center is an advanced Android application designed to make OpenWrt router administration easier, smarter and more accessible.

It brings together everyday router controls and advanced networking capabilities in one centralized interface.

From managing connected devices and Wi-Fi networks to monitoring latency, configuring VPN connections, automating router operations, managing hotspot vouchers and processing online payments, the application aims to provide a comprehensive network administration experience.

Whether you are a home user, network administrator, ISP operator or hotspot business owner, OpenWrt Control Center provides a wide range of tools to manage your network.

One App. Complete Router Control.

---

## 🆕 What's New in v6.5.3

- **Low-RAM OpenWrt hotspot setup:** one button on the Hotspot page for routers with little memory. It checks free storage, frees RAM, installs nodogsplash and uses a lighter client limit. Routers with 64 MB RAM or less get these settings automatically.
- **Reduce router load:** frees memory cache and temporary files without removing packages; enables software flow offloading when no hotspot or SQM is installed.
- **OpenWrt speed test fix:** works on routers whose BusyBox has no `timeout` command.
- **Cleaner Android UI:** fixes vertically broken text in Assistant cards and mixed English/Bangla labels.
- **Hotspot reliability:** setup turns flow offloading off so clients cannot skip the captive portal.

**OpenWrt Control Center v6.5.3** brings in-app updates, a read-only mode security fix and many new router management tools added since v6.2.0.

- **In-app update:** checks GitHub Releases, asks before installing and verifies the download checksum when GitHub provides one.
- **Security fix:** closes ways to bypass read-only mode. Updating is strongly recommended.
- **Network:** advanced DNS, routing, QoS/SQM, network segmentation, LTE/5G cellular and local network services.
- **Security and firewall:** adblock, security audit, port-forward checks, access expiry, MAC policy and WPA-Enterprise.
- **VPN and remote access:** OpenVPN/IPsec status, split routing, temporary SSH keys and exposure checks.
- **Monitoring and automation:** smart network check, performance analysis, alerts and event-based rules.
- **System:** encrypted backup and migration, package and firmware intelligence, USB storage and services.
- **Fleet and business:** live fleet dashboard, configuration templates and a local hotspot business ledger.

> Many newer router features have not yet been tested on physical hardware. Back up your router before applying changes.

---

## 🚀 Complete Feature Collection

### 📡 1. Router Management

- Centralized router dashboard.
- System information.
- CPU, RAM and storage monitoring.
- Live network traffic.
- WAN connection monitoring.
- Connected device management.
- DHCP configuration.
- Static IP management.
- DNS configuration.
- Firewall management.
- Network interface management.
- Routing configuration.
- Wi-Fi configuration.
- Guest Wi-Fi management.
- Router service management.
- Package management.
- Configuration backup and restore.
- Firmware management and installation guidance.

### 📊 2. Network Intelligence

- Network topology.
- Latency monitoring.
- Ping, jitter and packet loss.
- Internet quality monitoring.
- Wi-Fi environment analysis.
- Channel congestion analysis.
- Per-device usage analytics.
- Router health monitoring.
- Security auditing.
- Network diagnostics.
- Network event history.
- Latency heatmaps.
- Internet outage monitoring.

### 🧩 3. Compatibility & Package Center

- Hardware identification.
- Firmware assessment.
- Package manager detection.
- Dependency checks.
- Package installation.
- Package removal.
- Offline package installation.
- Installation verification.
- Failed-installation rollback.
- Compatibility report generation.

### 🔁 4. Network Reliability

- Automatic internet failover.
- Primary and backup interfaces.
- Connectivity health monitoring.
- Multiple ping targets.
- DNS verification.
- HTTP verification.
- Route metric control.
- Failover history.
- Manual failover controls.
- Recovery verification.

### ⚡ 5. Advanced Speed Test

- Download and upload speed.
- Ping and jitter.
- Packet loss.
- BDIX server identification.
- Fast.com integration.
- Cloudflare upload testing.
- Server latency ranking.
- Interface selection.
- Measurement verification.
- Test history.

### 🔐 6. VPN & Remote Access

- WireGuard configuration import.
- VPN Kill Switch.
- DNS over TLS.
- VPN configuration management.
- IPv6 configuration.
- WAN MAC cloning.
- WAN MTU configuration.
- Cloudflare relay integration.
- ZeroTier integration.
- Remote router connectivity.
- Telegram integration.

### 🛠 7. Network Toolkit

A collection of 43 network utilities, including:

- IPv4 and IPv6 calculator.
- Subnet calculator.
- DNS lookup.
- Port checking.
- WHOIS lookup.
- MTU testing.
- Network diagnostics.
- Connection inspection.
- MTR and TCP dump utilities.
- Additional network troubleshooting tools.

### 🏪 8. Hotspot Management

- Guest hotspot network.
- Captive portal integration.
- Custom hotspot packages.
- Voucher generation.
- Voucher management.
- Single-device vouchers.
- Multi-device vouchers.
- Voucher expiry management.
- Customer blocking.
- Pause and resume vouchers.
- Free trial configuration.
- Online session monitoring.
- Customer disconnection.
- Voucher sharing.
- Printable voucher cards.
- Hotspot sales tracking.

### 💰 9. Sales Desk & Business Management

- Quick Sell.
- Cash payment records.
- Mobile financial service records.
- Bank transfer records.
- Card payment records.
- Customer management.
- Sales ledger.
- Revenue analytics.
- Package-wise reports.
- Date-based filtering.
- CSV export.
- Online and manual payment separation.

### 💳 10. Advanced Payment Gateway

A separate payment backend for hotspot businesses.

#### Payment Features

- Guided payment gateway setup.
- Simple and Advanced configuration.
- Country and currency selection.
- Sandbox and Live credentials.
- Gateway connection testing.
- Package-specific online pricing.
- Accepted payment method configuration.
- Reserved voucher inventory.
- Public storefront.
- QR code generation.
- WhatsApp, SMS, Telegram and Facebook sharing.
- Orders dashboard.
- Revenue analytics.
- Gateway-wise reports.
- Currency-wise reports.
- CSV export.
- Payment re-verification.
- Refund workflows.
- Order audit trail.

#### Automated Payment Adapters

- Stripe
- PayPal
- Paystack
- Flutterwave
- Razorpay
- Mollie
- SSLCommerz
- aamarPay
- bKash
- ShurjoPay
- Mercado Pago
- Square
- Custom REST/JSON/XML adapter

#### Manual Payment Verification

- Nagad
- Upay
- Rocket

Important: Nagad, Upay and Rocket use owner-verified transaction ID workflows, not automated merchant API integrations. Automated adapters require valid provider credentials and live integration testing before production use.

### 🤖 11. Automation & Router Assistant

- Scheduled router reboot.
- Scheduled configuration backups.
- Custom automation rules.
- Webhook integration.
- MQTT integration.
- Router Assistant.
- Configuration recommendations.
- Change verification.
- Restore points.
- Rollback support.
- Automation history.

### 🛡 12. Security & Privacy

- PIN-based app lock.
- Biometric authentication integration.
- Android Keystore credential protection.
- Read-only mode.
- Shell command restrictions.
- Command validation.
- Signed declarative plugin system.
- Trusted publisher verification.
- AES-256-GCM payment credential encryption.
- Server-side payment verification.
- Webhook signature validation.
- Replay protection.
- Rate limiting.
- SSRF protection.
- Sensitive-data redaction.

### 🌐 13. Multi-Router Fleet Management

- Multiple router profiles.
- Router inventory.
- Router groups.
- Fleet overview.
- Bulk configuration operations.
- Router-specific history.
- Audit logs.
- Support bundles.

### 🎨 14. Themes & Personalization

- Light theme.
- Dark theme.
- Nothing OS theme.
- Liquid Glass 2.0.
- Orbit theme.
- Additional built-in themes.
- Custom font import.
- Just Breathe.
- Aspire.
- Typography customization.
- Text scaling.
- High contrast.
- Reduced-motion support.

### 🌍 15. Language & Accessibility

- English interface.
- Bengali interface support.
- Expanded 58-language vocabulary.
- Language search.
- RTL support.
- Translation fallback.
- Tablet-responsive layout.
- Foldable-screen support.

### 📖 16. Instructions Center

- 38 searchable help topics.
- English and Bengali instructions.
- Hotspot guides.
- Payment gateway guides.
- Provider-specific guides.
- Backend hosting instructions.
- HTTPS configuration.
- Deployment guidance.
- Backup instructions.
- Troubleshooting.
- Copy-to-clipboard support.

---

## 🖼 Application Screenshots

Explore the application interface.

<table>
<tr>
<td width="50%" align="center">
<img src="assets/readme-v6.2.0/screenshots/system.png" width="100%" alt="System Dashboard"><br>System Dashboard

</td>
<td width="50%" align="center">
<img src="assets/readme-v6.2.0/screenshots/wifi.png" width="100%" alt="Wi-Fi Management"><br>Wi-Fi Management

</td>
</tr>
<tr>
<td width="50%" align="center">
<img src="assets/readme-v6.2.0/screenshots/speed-test.png" width="100%" alt="Speed Test"><br>Speed Test

</td>
<td width="50%" align="center">
<img src="assets/readme-v6.2.0/screenshots/network-toolkit.png" width="100%" alt="Network Toolkit"><br>Network Toolkit

</td>
</tr>
<tr>
<td width="50%" align="center">
<img src="assets/readme-v6.2.0/screenshots/dashboard.png" width="100%" alt="Remote Connectivity"><br>Remote Connectivity

</td>
<td width="50%" align="center">
<img src="assets/readme-v6.2.0/screenshots/device-management.png" width="100%" alt="Device Management"><br>Device Management

</td>
</tr>
<tr>
<td width="50%" align="center">
<img src="assets/readme-v6.2.0/screenshots/ipv6.png" width="100%" alt="IPv6 Management">IPv6 Management

</td>
<td width="50%" align="center">
<img src="assets/readme-v6.2.0/screenshots/router-services.png" width="100%" alt="Router Services"><br>Router Services

</td>
</tr>
</table>

---

## 📋 Router Compatibility

OpenWrt Control Center uses a capability-based compatibility architecture.

Feature availability depends on:

- Router hardware and chipset.
- OpenWrt firmware version.
- Kernel version.
- Available RAM and storage.
- Installed packages.
- Package repositories.
- Firewall backend.
- Available kernel modules.
- Router permissions.

Compatibility checks provide guidance, not hardware certification.

### Known Limitations

- Data Usage Monitor requires nftables; iptables-only firmware is reported as unsupported.
- Wi-Fi AP+STA depends on radio hardware and driver capabilities.
- Some advanced features require additional router packages.
- Untested router models must not be considered verified.
- Some remote connectivity methods require additional configuration.

---

## 📲 Installation Guide

### Step 1 — Download

Visit the official release page:

[Download OpenWrt Control Center v6.5.3](https://github.com/mehedihasanrabbi4521-source/OPenWrt-/releases/latest)

### Step 2 — Choose the APK

Download `OpenWrt-Control-Center-v6.5.3.apk` from the release assets.

### Step 3 — Install

Install the APK and allow installation from that source if Android asks. If Android refuses to install it over an older version, export your app data (if your version supports it), uninstall the old app, then install the new one.

### Step 4 — Connect Router

Connect your phone to the OpenWrt router or configure a supported remote connection.

The router must already run OpenWrt. If it does not, see the [OpenWrt installation guides](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/blob/main/guides/README.md).

### Step 5 — Start Managing

Enter the router address and required login credentials, then access the available management tools.

---

## 🖥 Payment Backend Deployment

The payment backend is located in:

`backend/`

### Requirements

- Node.js >= 22.13.
- SQLite support through `node:sqlite`.
- HTTPS domain for production.
- Proper encryption key configuration.
- Valid payment provider credentials.

### Docker Deployment

```bash
cd backend
cp .env.example .env
```

Configure the environment variables and encryption key.

Then run:

```bash
docker compose up -d
```

Check backend availability:

```bash
curl https://your-domain/health
```

Detailed instructions:

**Payment Backend Documentation** — included in the source ZIP: `backend/README.md`

---

## 🧪 Testing & Verification

The source includes automated unit and browser tests in `tests/`. Automated tests do not prove compatibility with every physical router or payment provider.

---

## 🔒 Security

Security is an important part of OpenWrt Control Center.

The project includes:

- Android Keystore-based credential protection.
- App-side read-only restrictions.
- Command validation.
- Plugin signature verification.
- AES-256-GCM payment credential encryption.
- Server-side payment verification.
- Webhook signature validation.
- Replay protection.
- Rate limiting.
- SSRF protection.
- Sensitive-data redaction.

Read the security documentation:

**Security Documentation** — included in the source ZIP: `docs/SECURITY.md`

Always create a router backup before applying major configuration changes.

---

## 📚 Project Documentation

| Document | Description | Path in the source ZIP |
|---|---|---|
| Release Notes | Version history and changes | `RELEASE_NOTES.md` |
| Build Instructions | Android build guide | `BUILD_INSTRUCTIONS.md` |
| Architecture | Application architecture | `docs/ARCHITECTURE.md` |
| Router Compatibility | Compatibility documentation | `docs/ROUTER_COMPATIBILITY.md` |
| Security | Security information | `docs/SECURITY.md` |
| API Reference | API documentation | `docs/API_REFERENCE.md` |
| Payment Backend | Backend deployment | `backend/README.md` |
| Cloudflare Relay | Remote access setup | `relay/README.md` |

---

## 🛠 Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application interface |
| CSS3 | Styling and themes |
| JavaScript | Application logic |
| Capacitor 6 | Android integration |
| Java | Native Android components |
| OpenWrt ubus | Router communication |
| SSH | Router management fallback |
| Shell Scripts | Router-side operations |
| Node.js | Payment backend |
| SQLite | Backend database |
| Docker | Backend deployment |

---

## 🗺 Future Development

OpenWrt Control Center is continuously evolving.

Potential future development areas include:

- Expanded verified router compatibility.
- More hardware-specific adapters.
- Advanced network diagnostics.
- Additional automation capabilities.
- Expanded payment integrations.
- Improved mobile and tablet experiences.
- More comprehensive physical router testing.

Future features will be announced when implemented.

---

## ⚠️ Disclaimer

OpenWrt Control Center is an independent third-party application.

It is not affiliated with, endorsed by, or officially supported by the OpenWrt project.

OpenWrt is a trademark of its respective owners.

Some features require compatible router hardware, firmware, packages and permissions.

Payment features require appropriate provider accounts and credentials. Always verify payment status through the appropriate provider before fulfilling an order.

The developer is not responsible for router configuration problems, firmware failures, service interruptions or data loss caused by improper use.

Always maintain a backup before making important router changes.

---

## 🔗 Related Project

**[OpenWrt Universal Flasher](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher)**: OpenWrt installer and router firmware flashing tool for Windows.
[Download](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/releases/tag/v7.9.7) · [Install guides](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/blob/main/guides/README.md) · [Report an issue](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/issues)

---

## 👨‍💻 Developer

<div align="center">

<img src="assets/readme-v6.2.0/logo.png" width="100" alt="OpenWrt Control Center">

**Mehedi Hasan**

Creator & Developer of OpenWrt Control Center

<a href="https://github.com/mehedihasanrabbi4521-source">
<img src="https://img.shields.io/badge/GitHub-Mehedi_Hasan-181717?style=for-the-badge&logo=github&logoColor=white" alt="Mehedi Hasan on GitHub">
</a>
<a href="https://mehedihasanrabbi4521-source.github.io/OPenWrt-/">
<img src="https://img.shields.io/badge/Official_Website-Visit-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Official website">
</a>
<a href="https://github.com/mehedihasanrabbi4521-source/OPenWrt-/releases/latest">
<img src="https://img.shields.io/badge/Latest_Release-v6.5.3-16A34A?style=for-the-badge&logo=android&logoColor=white" alt="Latest release v6.5.3">
</a>

Feedback · Bug Reports · Feature Requests · Contributions — [open an issue](https://github.com/mehedihasanrabbi4521-source/OPenWrt-/issues)

---

**OpenWrt Control Center**

One App. Complete Router Control.

Built with passion by Mehedi Hasan.

⭐ If you find this project useful, consider starring the repository!

</div>

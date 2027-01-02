# OpenWrt Control Center: Android OpenWrt Router Management App, Wi-Fi & Voucher Hotspot

<p align="center">
<img src="https://capsule-render.vercel.app/api?type=waving&height=210&color=0:07152b,50:2563eb,100:059669&text=OpenWrt%20Control%20Center&fontSize=44&fontColor=ffffff&desc=Manage%20your%20OpenWrt%20router%20from%20Android&descSize=18&descAlignY=60" width="100%" alt="OpenWrt Control Center: manage your OpenWrt router from Android">
</p>

<p align="center">
<a href="https://github.com/mehedihasanrabbi4521-source/OPenWrt-/releases/latest"><img src="https://img.shields.io/github/v/release/mehedihasanrabbi4521-source/OPenWrt-?style=for-the-badge&label=Download%20APK&logo=android&logoColor=white&color=16A34A" alt="Download APK"></a>
<a href="https://github.com/mehedihasanrabbi4521-source/OPenWrt-/releases"><img src="https://img.shields.io/github/downloads/mehedihasanrabbi4521-source/OPenWrt-/total?style=for-the-badge&color=F59E0B" alt="Total downloads"></a>
<a href="https://github.com/mehedihasanrabbi4521-source/OPenWrt-/stargazers"><img src="https://img.shields.io/github/stars/mehedihasanrabbi4521-source/OPenWrt-?style=for-the-badge&color=7C3AED" alt="GitHub stars"></a>
<img src="https://img.shields.io/badge/Router-OpenWrt-00A859?style=for-the-badge&logo=openwrt&logoColor=white" alt="OpenWrt">
</p>

<table align="center"><tr>
<td align="center">📶<br><b>Wi-Fi</b></td><td align="center">📱<br><b>Devices</b></td><td align="center">⚡<br><b>Speed test</b></td><td align="center">🔐<br><b>VPN</b></td><td align="center">🛡️<br><b>Firewall</b></td><td align="center">🎫<br><b>Hotspot</b></td>
</tr></table>

![OpenWrt Control Center Android app for OpenWrt router management](assets/social-preview.png)

**OpenWrt Control Center** is a free-to-download **Android app for OpenWrt router management**. Manage a compatible router from your phone or tablet with live router and traffic monitoring, Wi-Fi settings, connected devices, network diagnostics, speed testing, firewall and VPN tools, remote connectivity, and two voucher-based Wi-Fi hotspot systems: Standard Hotspot (NoDogSplash) and lightweight Micro Hotspot (uHTTPd and firewall rules).

**[⬇️ Download APK](https://github.com/mehedihasanrabbi4521-source/OPenWrt-/releases/latest)** · [Website](https://mehedihasanrabbi4521-source.github.io/OPenWrt-/) · [Setup and APK details](https://mehedihasanrabbi4521-source.github.io/OPenWrt-/android-app.html) · [Report an issue](https://github.com/mehedihasanrabbi4521-source/OPenWrt-/issues)

**বাংলা:** অ্যান্ড্রয়েড ফোন থেকে OpenWrt রাউটার নিয়ন্ত্রণ করার অ্যাপ। Wi-Fi সেটিংস, সংযুক্ত ডিভাইস, স্পিড টেস্ট, VPN ও হটস্পট ভাউচার এক জায়গায়।

> This app manages routers that **already run OpenWrt**. It does not flash firmware. To install OpenWrt from Windows, see [OpenWrt Universal Flasher](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher).

## Install OpenWrt from Windows: OpenWrt Universal Flasher

[![OpenWrt Universal Flasher: OpenWrt firmware installer for Windows 10 and 11](https://raw.githubusercontent.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/main/assets/banner.svg)](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher)

**[OpenWrt Universal Flasher](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher)** is a Windows 10/11 app that helps you identify your router, download official OpenWrt firmware and install it, with safety checks, backup and recovery guidance.

| Step | App | Platform | What it does |
|---|---|---|---|
| 1. Install OpenWrt | **[OpenWrt Universal Flasher](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher)** | Windows | Flash, upgrade, back up and recover your router |
| 2. Manage the router | **OpenWrt Control Center** (this repository) | Android | Wi-Fi, devices, hotspot, VPN and speed tests |

- ⬇️ [Download OpenWrt Universal Flasher v7.9.8 for Windows](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/releases/tag/v7.9.8)
- 📚 [Router install guides: 532 models, English and বাংলা](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/blob/main/guides/README.md)
- 🔍 [Check if your router is listed](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/blob/main/guides/ALL_ROUTERS.md)
- 🧯 Flashing errors and fixes: [English](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/blob/main/guides/troubleshooting-en.md) · [বাংলা](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/blob/main/guides/troubleshooting-bn.md)

> ⚠️ OpenWrt Universal Flasher has not been tested on real router hardware. Being listed is not a guarantee, and a wrong flash can permanently brick a router. Match the exact model and hardware revision first.

## Contents

- [OpenWrt Universal Flasher](#install-openwrt-from-windows-openwrt-universal-flasher)
- [What's new](#whats-new)
- [Features](#features)
- [Screenshots](#screenshots)
- [Install](#install)
- [Compatibility](#compatibility)
- [FAQ](#faq)
- [Documentation](#documentation)

## What's new

**v6.5.8**
- Improves router connection reliability: keeps the router link alive until you disconnect, including in the background.
- Automatically reconnects dropped SSH and web sessions.
- Retries saved home and Internet router addresses when switching between Wi-Fi and mobile data.
- Shows a reconnecting status in English and Bangla.
- Retries saved sign-in when the app or network returns after a failed sign-in.

**v6.5.7**
- Fixed Micro Hotspot and per-device speed-limit firewall rules on nftables routers.

**v6.5.7**
- Fixed the Micro Hotspot and per-device speed limit firewall rules on nftables routers.

**v6.5.6**
- The update check now works even when the GitHub API is rate limited (common on mobile data).

**v6.5.5**
- Repairs the router permission error (ACL blocking `file.exec`) after SSH login on the home network.
- Better Tailscale connection handling for relay-bound routers.
- Micro Remote package (`.apk` / `.ipk`) card on the Remote page.

**v6.5.4**
- **Micro Hotspot:** a low-RAM captive portal using uhttpd and nftables or iptables, without nodogsplash.

Full history: [Releases](https://github.com/mehedihasanrabbi4521-source/OPenWrt-/releases).

> **Upgrading from v6.5.3 and no update popup?** Download the latest APK and install it over the old app. Do not uninstall first.

## Features

| Area | What you can do |
|---|---|
| **Router dashboard** | CPU, RAM, storage, live traffic, WAN status, health check |
| **Wi-Fi management** | SSID and password, guest network, channel analysis, roaming and mesh status |
| **Connected devices** | Profiles, groups, block, schedules, usage |
| **Network** | DHCP, static IP, DNS, routing, QoS/SQM, IPv6, segmentation, LTE/5G |
| **Speed test** | Download, upload, ping, jitter, packet loss, BDIX server identification |
| **VPN and remote access** | WireGuard import, kill switch, OpenVPN/IPsec status, Tailscale, ZeroTier, Cloudflare relay |
| **Security** | Firewall, adblock, security audit, app lock, biometric unlock, read-only mode |
| **Hotspot management** | Standard NoDogSplash captive portal and lightweight Micro Hotspot, voucher packages, free trial, sessions, client controls and sales workflows |
| **Hotspot business** | Voucher sales, customer history, reports, cash reconciliation, QR support and CSV ledger export |
| **Automation** | Scheduled tasks, event rules, webhook, MQTT, Telegram alerts |
| **Maintenance** | Encrypted backup, restore, packages, firmware information |
| **Languages and themes** | English, বাংলা, multiple themes, tablet layout |

### Standard Hotspot and Micro Hotspot

OpenWrt Control Center provides two voucher hotspot approaches for compatible routers:

- **Standard Hotspot:** uses NoDogSplash for a traditional captive portal with voucher authentication, package configuration and client/session management.
- **Micro Hotspot:** a lightweight captive portal built around OpenWrt uHTTPd and firewall rules (nftables or iptables), without NoDogSplash. It is intended as a lower-resource alternative. Micro Hotspot does not apply package speed limits.

Both systems are router-side features and depend on the OpenWrt build, firewall backend, available resources and permissions. Review the compatibility notes and back up the router before changing network or firewall configuration.

### Hotspot online payments (optional)

A self-hosted backend in `backend/` (Node.js 22.13 or newer) provides adapters for bKash, SSLCommerz, aamarPay, ShurjoPay, Stripe, PayPal and others. Nagad, Upay and Rocket are **manual**, owner-verified payments. The adapters are tested only with mocks, so test with your provider's sandbox before real use.

## Screenshots

| System dashboard | Wi-Fi management |
|---|---|
| ![OpenWrt system dashboard on Android](assets/readme-v6.2.0/screenshots/system.png) | ![OpenWrt Wi-Fi management app](assets/readme-v6.2.0/screenshots/wifi.png) |
| **Speed test** | **Network toolkit** |
| ![OpenWrt router speed test](assets/readme-v6.2.0/screenshots/speed-test.png) | ![OpenWrt network toolkit](assets/readme-v6.2.0/screenshots/network-toolkit.png) |
| **Remote connectivity** | **Device management** |
| ![OpenWrt remote access from Android](assets/readme-v6.2.0/screenshots/dashboard.png) | ![OpenWrt connected device management](assets/readme-v6.2.0/screenshots/device-management.png) |
| **IPv6** | **Router services** |
| ![OpenWrt IPv6 settings](assets/readme-v6.2.0/screenshots/ipv6.png) | ![OpenWrt router services](assets/readme-v6.2.0/screenshots/router-services.png) |

## How it works

```mermaid
flowchart LR
    A["📱 Android app"] -->|Router Wi-Fi| B["📡 OpenWrt router"]
    B --> C["📊 Monitor"]
    B --> D["⚙️ Configure"]
    B --> E["🎫 Sell hotspot vouchers"]
    style A fill:#2563eb,color:#fff
    style B fill:#059669,color:#fff
```

## Install

1. Open the [latest release](https://github.com/mehedihasanrabbi4521-source/OPenWrt-/releases/latest) and download `OpenWrt-Control-Center-vX.Y.Z.apk`.
2. Install it and allow installation from that source if Android asks.
3. Connect your phone to the router's Wi-Fi.
4. Enter the router address and login, then start managing.

Verify the download with `SHA256SUMS.txt` from the same release.

## Compatibility

Features depend on the router hardware, OpenWrt and kernel version, free RAM and storage, installed packages, firewall backend and permissions.

- The data usage monitor needs nftables.
- Wi-Fi AP+STA depends on the radio and driver.
- Many newer features have **not been tested on physical routers**. Back up your router before applying changes.

## FAQ

**How do I manage an OpenWrt router from an Android phone?**
Install OpenWrt Control Center, join the router's network and sign in with your router login.

**Can a low-RAM router run a voucher hotspot?**
Often, yes. Micro Hotspot is made for low-memory routers and does not need nodogsplash. Package speed limits are not available in Micro Hotspot.

**Can I access my router remotely?**
Yes, through supported methods such as the Cloudflare relay, Tailscale or ZeroTier. Each needs its own setup.

**Does the app install OpenWrt?**
No. Use [OpenWrt Universal Flasher](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher) and its [router install guides](https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/blob/main/guides/README.md).

**Is this an official OpenWrt project?**
No. It is an independent project, not affiliated with or endorsed by the OpenWrt project.

## Documentation

These files are inside the source ZIP in this repository:

| Topic | Path |
|---|---|
| Release notes | `RELEASE_NOTES.md` |
| Build instructions | `BUILD_INSTRUCTIONS.md` |
| Architecture and API | `docs/ARCHITECTURE.md`, `docs/API_REFERENCE.md` |
| Router compatibility | `docs/ROUTER_COMPATIBILITY.md` |
| Security | `docs/SECURITY.md` |
| Payment backend | `backend/README.md` |
| Cloudflare relay | `relay/README.md` |

## Developer

Created by **[Mehedi Hasan](https://github.com/mehedihasanrabbi4521-source)**. Bug reports and feature requests are welcome in [Issues](https://github.com/mehedihasanrabbi4521-source/OPenWrt-/issues).

⭐ If this OpenWrt app helps you, please star the repository.

OPENWRT CONTROL CENTER — WEBSITE PACKAGE
========================================

Deployment
----------
This is a static GitHub Pages website. Upload the contents of this ZIP to the
existing repository's Pages publishing branch/root (do not replace Android
application source files). The configured public base URL is:
https://mehedihasanrabbi4521-source.github.io/OPenWrt-/

Pages
-----
index.html, features.html, install-openwrt.html, getting-started.html, compatibility.html,
hotspot-management.html, payment-gateway.html, security.html, faq.html,
changelog.html, and 404.html.

Release integration
-------------------
assets/site.js calls the public GitHub Releases API for:
mehedihasanrabbi4521-source/OPenWrt-

It displays only releases that are published, non-draft, and non-prerelease.
Stable release history is sorted by published_at. The Latest Stable panel
shows the version/tag and published date. A direct APK download action is
shown only when GitHub reports an uploaded .apk asset; otherwise it links to
the GitHub release page and explicitly states that no APK asset is attached.
Drafts and prereleases are excluded from both latest stable and history.
The client fetches up to 10 pages (up to 1,000 releases) to preserve history.
If the API is unavailable, the site shows a neutral fallback and never
fabricates a version or download URL. GitHub's unauthenticated API rate limit
and browser connectivity may temporarily affect live release data.

Content accuracy
----------------
The supplied Android source is version 6.2.0. This website describes documented
features and explicitly distinguishes mock-tested software from real hardware
or payment-provider verification. It does not claim that v6.1.1 is a published
APK release. The app is an independent third-party Android application and is
not an official OpenWrt product.

Validation notes
----------------
All pages are static HTML/CSS/JavaScript and are suitable for GitHub Pages.
The exact Google Search Console ownership verification file supplied by the
site owner is included at the website root as googlef91ff22cfcf15228.html. Its filename
and contents are preserved unchanged. Keep it at the published site root for
HTML-file verification.

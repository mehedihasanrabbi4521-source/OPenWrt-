(() => {
  "use strict";
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".navlinks");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
  }

  const owner = "mehedihasanrabbi4521-source";
  const repo = "OPenWrt-";
  const releasesUrl = `https://github.com/${owner}/${repo}/releases`;
  const apiUrl = `https://api.github.com/repos/${owner}/${repo}/releases?per_page=100`;
  const latestBoxes = document.querySelectorAll("[data-latest-release]");
  const appVersions = document.querySelectorAll("[data-app-version]");
  const releaseBoxes = document.querySelectorAll("[data-release-list]");
  const historyBoxes = document.querySelectorAll("[data-release-history]");
  const fmtDate = value => {
    if (!value) return "Date not supplied by GitHub";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "Date not supplied by GitHub" :
      new Intl.DateTimeFormat(undefined, {year:"numeric",month:"short",day:"numeric",timeZone:"UTC"}).format(date);
  };
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char =>
    ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const releaseNotes = release => release.html_url || releasesUrl;
  const apkAsset = release => (release.assets || []).find(asset =>
    /\.apk$/i.test(asset.name) && asset.state === "uploaded" && asset.browser_download_url);
  const stableRelease = release => release && release.draft === false &&
    release.prerelease === false && Boolean(release.published_at);

  function renderLatest(release) {
    const apk = apkAsset(release);
    const tag = release.tag_name || release.name || "Published stable release";
    const action = apk
      ? `<a class="btn btn-primary" href="${esc(apk.browser_download_url)}" rel="noopener">Download APK ↗</a>`
      : `<a class="btn btn-light" href="${esc(releaseNotes(release))}" rel="noopener">View release on GitHub ↗</a>`;
    const note = apk ? `Verified listing: GitHub reports an uploaded APK asset (${(apk.size / 1048576).toFixed(1)} MB).` :
      "No APK asset is attached to this stable release. No APK download button is available.";
    return `<div class="release"><div class="release-head"><strong>${esc(tag)}</strong><span class="pill">Latest stable</span></div><small>Published ${esc(fmtDate(release.published_at))}</small><p>${esc(note)}</p>${action}</div>`;
  }

  function renderRelease(release) {
    const apk = apkAsset(release);
    const tag = release.tag_name || "Published release";
    const body = String(release.body || "").trim();
    const summary = body ? body.replace(/!\[[^\]]*\]\([^)]*\)/g," ").replace(/\[([^\]]+)\]\([^)]*\)/g,"$1")
      .replace(/[#>*_`]/g," ").replace(/\s+/g," ").slice(0,420) : "No release notes were provided.";
    const action = apk
      ? `<a href="${esc(apk.browser_download_url)}" rel="noopener">Download APK ↗</a>`
      : `<a href="${esc(releaseNotes(release))}" rel="noopener">Read release notes ↗</a>`;
    return `<article class="release"><div class="release-head"><strong>${esc(release.name || tag)}</strong><span class="pill">Stable</span></div><small>${esc(tag)} · ${esc(fmtDate(release.published_at))}${apk ? ` · ${(apk.size/1048576).toFixed(1)} MB APK` : " · No APK asset"}</small><p>${esc(summary)}</p>${action}</article>`;
  }

  async function loadReleases() {
    if (!(latestBoxes.length || releaseBoxes.length || historyBoxes.length)) return;
    try {
      const payload = [];
      for (let page = 1; page <= 10; page++) {
        const response = await fetch(`${apiUrl}&page=${page}`, {
          headers: {"Accept":"application/vnd.github+json"},
          cache: "no-cache"
        });
        if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
        const batch = await response.json();
        if (!Array.isArray(batch)) throw new Error("Unexpected GitHub release response");
        payload.push(...batch);
        if (batch.length < 100) break;
      }
      const stable = payload.filter(stableRelease).sort((a,b) =>
        new Date(b.published_at).getTime() - new Date(a.published_at).getTime());
      const latest = stable[0];
      if (latest) appVersions.forEach(box => {box.textContent = latest.tag_name || latest.name || "Latest release";});

      latestBoxes.forEach(box => {
        box.innerHTML = latest
          ? renderLatest(latest)
          : `<div class="empty">No published stable release is currently available. Drafts and pre-releases are not shown. <a href="${releasesUrl}" rel="noopener">Check GitHub Releases ↗</a></div>`;
      });
      releaseBoxes.forEach(box => {
        box.innerHTML = stable.length
          ? stable.slice(0,4).map(renderRelease).join("")
          : `<div class="empty">No published stable releases are available yet. <a href="${releasesUrl}" rel="noopener">Open GitHub Releases ↗</a></div>`;
      });
      historyBoxes.forEach(box => {
        box.innerHTML = stable.length
          ? stable.map(renderRelease).join("")
          : `<div class="empty">No published stable releases are available yet. Drafts and pre-releases are intentionally hidden.</div>`;
      });
    } catch (error) {
      const fallback = `<div class="empty">Live release information is temporarily unavailable. No version or download link has been assumed. <a href="${releasesUrl}" rel="noopener">Browse GitHub Releases ↗</a></div>`;
      latestBoxes.forEach(box => box.innerHTML = fallback);
      releaseBoxes.forEach(box => box.innerHTML = fallback);
      historyBoxes.forEach(box => box.innerHTML = fallback);
    }
  }
  loadReleases();

  // The Windows Flasher has a separate release feed; never mix its assets with Android APKs.
  const flasherBoxes = document.querySelectorAll("[data-flasher-download]");
  const flasherVersions = document.querySelectorAll("[data-flasher-version]");
  async function loadFlasherRelease() {
    if (!(flasherBoxes.length || flasherVersions.length)) return;
    const releaseUrl = "https://api.github.com/repos/mehedihasanrabbi4521-source/Openwrt-universal-flasher/releases/latest";
    const fallback = '<a class="btn btn-dark" href="https://github.com/mehedihasanrabbi4521-source/Openwrt-universal-flasher/releases/latest" rel="noopener">Open latest Flasher release ↗</a>';
    try {
      const response = await fetch(releaseUrl, {headers:{"Accept":"application/vnd.github+json"},cache:"no-cache"});
      if (!response.ok) throw new Error("GitHub release lookup failed");
      const release = await response.json();
      if (!release || release.draft || !release.tag_name) throw new Error("No published release");
      const assets = Array.isArray(release.assets) ? release.assets : [];
      const setup = assets.find(a => /-Setup\.exe$/i.test(a.name) && a.state === "uploaded");
      const portable = assets.find(a => /-Portable\.zip$/i.test(a.name) && a.state === "uploaded");
      flasherVersions.forEach(box => {box.textContent = release.tag_name;});
      const links = [];
      if (setup) links.push('<a class="btn btn-dark" href="' + esc(setup.browser_download_url) + '" rel="noopener">Download Setup.exe ↗</a>');
      if (portable) links.push('<a class="btn btn-light" href="' + esc(portable.browser_download_url) + '" rel="noopener">Portable ZIP ↗</a>');
      links.push('<a class="text-link" href="' + esc(release.html_url) + '" rel="noopener">Release notes & checksums ↗</a>');
      const html = links.join("");
      flasherBoxes.forEach(box => {box.innerHTML = html || fallback;});
    } catch (error) {
      flasherBoxes.forEach(box => {box.innerHTML = fallback;});
    }
  }
  loadFlasherRelease();

})();
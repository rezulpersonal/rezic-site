'use strict';

/*
 * Static download page for Vercel.
 *
 * The binaries are GitHub Release assets, so this page never stores them:
 *   https://github.com/<owner>/<repo>/releases/latest/download/<file name>
 *
 * To publish a build:
 *   1. upload the new files to a GitHub release tagged `latest`,
 *   2. update releases.json (version, size, sha256),
 *   3. push. Vercel redeploys automatically.
 *
 * Only the builds listed in releases.json are published on this page.
 */

const REPO = 'rezulpersonal/rezic-site';
const LATEST = `https://github.com/${REPO}/releases/latest/download/`;

const mb = (bytes) => (bytes ? `${Math.round(bytes / 1024 / 1024)} MB` : '');

function fileRow(entry, primary) {
  const href = LATEST + encodeURIComponent(entry.file);
  const size = entry.size ? mb(entry.size) : 'size unpinned';
  const checksum = entry.sha256
    ? `<br><code>SHA256 ${entry.sha256.slice(0, 16)}…</code>`
    : '';
  return `
    <a class="file ${primary ? 'primary' : 'secondary'}" href="${href}" rel="noopener">
      <span>
        <span class="name">${entry.label}</span><br>
        <span class="sub">${entry.file} · ${size} · ${entry.note}${checksum}</span>
      </span>
      <span class="go">Download</span>
    </a>`;
}

async function load() {
  try {
    const response = await fetch('releases.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { android, windows } = await response.json();

    document.getElementById('android-files').innerHTML = fileRow(android, true);
    document.getElementById('windows-files').innerHTML = fileRow(windows, true);

    const versions = [`Android ${android.version}`, `Windows ${windows.version}`];
    document.getElementById('version').textContent = versions.join(' · ');
  } catch (error) {
    const message =
      `<p class="muted">Could not load the file list (${error.message}). Try again later.</p>`;
    document.getElementById('android-files').innerHTML = message;
    document.getElementById('windows-files').innerHTML = '';
  }
}

load();

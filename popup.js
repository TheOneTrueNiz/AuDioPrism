const statusEl = document.getElementById('status-text');
const statusLabel = document.getElementById('status-label');
const hintEl = document.getElementById('hint');

const setStatus = (msg, kind = '') => {
  if (!statusEl) return;
  statusLabel.textContent = msg;
  statusEl.classList.toggle('live', kind === 'live');
  statusEl.classList.toggle('error', kind === 'error');
  if (!hintEl || kind === 'error') return;
  hintEl.textContent = kind === 'live'
    ? 'Closing the mixer does not stop processing.'
    : 'Open YouTube Music, Spotify, or Apple Music in this tab.';
};

async function activeTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

async function refreshState() {
  try {
    const state = await chrome.runtime.sendMessage({ type: 'GET_STATE' });
    if (state && state.engineOn) setStatus('Live', 'live');
    else setStatus('Idle');
  } catch (_) {
    setStatus('Idle');
  }
}

const UI_VERSION = '2.2.11';

function isPlayerTab(url) {
  try {
    return ['music.youtube.com', 'open.spotify.com', 'play.spotify.com', 'music.apple.com'].includes(new URL(url).hostname);
  } catch (_) {
    return false;
  }
}

async function openMixerOnTab(tab) {
  let stale = true;
  try {
    const ping = await chrome.tabs.sendMessage(tab.id, { type: 'PING_UI' });
    stale = !ping || ping.version !== UI_VERSION;
  } catch (_) {
    stale = true;
  }
  if (stale) {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['defaults.js', 'hosts.js', 'content.js']
    });
  }
  await chrome.tabs.sendMessage(tab.id, { type: 'OPEN_OVERLAY' });
}

document.getElementById('btnStart').addEventListener('click', async () => {
  try {
    const tab = await activeTab();
    if (!tab || !isPlayerTab(tab.url)) {
      setStatus('Open a music tab first', 'error');
      return;
    }
    await openMixerOnTab(tab);
    window.close();
  } catch (e) {
    setStatus(String(e.message || e), 'error');
  }
});

document.getElementById('btnStop').addEventListener('click', async () => {
  try {
    await chrome.runtime.sendMessage({ type: 'STOP_PRISM' });
    const tab = await activeTab();
    if (tab) chrome.tabs.sendMessage(tab.id, { type: 'FORCE_DEACTIVATE' }).catch(() => {});
    window.close();
  } catch (e) {
    setStatus(String(e.message || e), 'error');
  }
});

async function browserCheck() {
  const el = document.getElementById('diag');
  if (!el) return;
  try {
    const d = await chrome.runtime.sendMessage({ type: 'GET_DIAG' });
    const name = d && d.chromium ? 'engine ' + d.chromium : 'this browser';
    const missing = [];
    if (!d || !d.tabCapture) missing.push('tab audio capture');
    if (!d || !d.offscreen) missing.push('offscreen audio');
    el.textContent = missing.length
      ? 'Browser check (' + name + '): missing ' + missing.join(' and ') + '. AuDioPrism needs both; it works in an up-to-date browser on a computer.'
      : 'Browser check (' + name + '): tab audio capture and offscreen audio are both here.';
    el.classList.toggle('bad', missing.length > 0);
  } catch (_) {
    el.textContent = 'Browser check: the engine did not answer.';
    el.classList.add('bad');
  }
}

refreshState();
browserCheck();

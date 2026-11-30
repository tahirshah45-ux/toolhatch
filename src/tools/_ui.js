// Small browser helpers shared by tool UIs.
export const $ = (id) => document.getElementById(id);

export function setStatus(el, msg, kind = '') {
  el.textContent = msg;
  el.className = 'status' + (kind ? ' ' + kind : '');
}

export async function copyText(text, statusEl) {
  try {
    await navigator.clipboard.writeText(text);
    if (statusEl) setStatus(statusEl, 'Copied to clipboard.', 'ok');
  } catch {
    if (statusEl) setStatus(statusEl, 'Copy failed. Select the text and press Ctrl+C.', 'error');
  }
}

export function downloadText(filename, text, mime = 'text/plain') {
  const url = URL.createObjectURL(new Blob([text], { type: mime + ';charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const fmtNum = (n, dp = 2) =>
  Number.isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: dp }) : '—';
export const fmtMoney = (n) =>
  Number.isFinite(n) ? n.toLocaleString('en-US', { style: 'currency', currency: 'USD' }) : '—';

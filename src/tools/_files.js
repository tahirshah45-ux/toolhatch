// Wiring for tools built on <FileDrop>. Files stay in memory in the browser; nothing is uploaded.
import { zipSync } from 'fflate';
import { formatBytes } from '../../engine/src/pdf.js';

const MAX_BYTES = 100 * 1024 * 1024;

export function zipBlob(files) {
  return new Blob([zipSync(Object.fromEntries(files.map((f) => [f.name, f.bytes])), { level: 0 })], { type: 'application/zip' });
}
export const pdfBlob = (bytes) => new Blob([bytes], { type: 'application/pdf' });
export const baseName = (name) => name.replace(/\.[^.]+$/, '');

/**
 * @param {object} o
 * @param {(f: File) => boolean} o.accept     which files are allowed
 * @param {string} o.acceptLabel             e.g. "PDF files"
 * @param {boolean} [o.multiple]
 * @param {number} [o.minFiles]
 * @param {(files: File[]) => void|Promise<void>} [o.onFiles]  runs after the file list changes
 * @param {(files: File[]) => Promise<{ blob: Blob, name: string, note?: string }>} o.process
 */
export function setupFileTool(o) {
  const $ = (id) => document.getElementById(id);
  const zone = $('fd-zone'), input = $('fd-input'), list = $('fd-list'), opts = $('fd-options');
  const run = $('fd-run'), reset = $('fd-reset'), status = $('fd-status'), result = $('fd-result'), dl = $('fd-download'), meta = $('fd-meta');
  const minFiles = o.minFiles ?? 1;
  let files = [];
  let url = '';

  const setStatus = (msg, kind = '') => { status.textContent = msg; status.className = 'status' + (kind ? ' ' + kind : ''); };
  const clearResult = () => { if (url) URL.revokeObjectURL(url); url = ''; result.hidden = true; };

  const button = (label, text, onClick, disabled = false) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'fd-icon-btn'; b.textContent = text; b.disabled = disabled;
    b.setAttribute('aria-label', label); b.addEventListener('click', onClick);
    return b;
  };

  const render = async () => {
    list.replaceChildren(...files.map((f, i) => {
      const li = document.createElement('li'); li.className = 'fd-item';
      const name = document.createElement('span'); name.className = 'fd-name'; name.textContent = f.name;
      const size = document.createElement('span'); size.className = 'fd-size'; size.textContent = formatBytes(f.size);
      const text = document.createElement('span'); text.className = 'fd-text'; text.append(name, size);
      li.append(text);
      if (o.multiple) {
        li.append(
          button(`Move ${f.name} up`, '↑', () => { [files[i - 1], files[i]] = [files[i], files[i - 1]]; changed(); }, i === 0),
          button(`Move ${f.name} down`, '↓', () => { [files[i + 1], files[i]] = [files[i], files[i + 1]]; changed(); }, i === files.length - 1),
        );
      }
      li.append(button(`Remove ${f.name}`, '✕', () => { files.splice(i, 1); changed(); }));
      return li;
    }));
    opts.hidden = files.length === 0;
    run.disabled = files.length < minFiles;
    zone.hidden = !o.multiple && files.length > 0;
    if (files.length && files.length < minFiles) setStatus(`Add at least ${minFiles} files.`);
    else if (!status.classList.contains('error')) setStatus('');
  };

  const changed = async () => {
    clearResult(); setStatus('');
    await render();
    if (o.onFiles) {
      try { await o.onFiles(files); } catch (e) { setStatus(e.message || String(e), 'error'); }
    }
  };

  const add = (incoming) => {
    const ok = [], bad = [];
    for (const f of incoming) {
      if (!o.accept(f)) bad.push(`${f.name} is not one of the ${o.acceptLabel}.`);
      else if (f.size > MAX_BYTES) bad.push(`${f.name} is larger than 100 MB.`);
      else ok.push(f);
    }
    files = o.multiple ? files.concat(ok) : ok.slice(0, 1);
    changed().then(() => { if (bad.length) setStatus(bad.join(' '), 'error'); });
  };

  $('fd-pick').addEventListener('click', () => input.click());
  input.addEventListener('change', () => { add([...input.files]); input.value = ''; });
  ['dragenter', 'dragover'].forEach((ev) => zone.addEventListener(ev, (e) => { e.preventDefault(); zone.classList.add('drag'); }));
  ['dragleave', 'drop'].forEach((ev) => zone.addEventListener(ev, (e) => { e.preventDefault(); zone.classList.remove('drag'); }));
  zone.addEventListener('drop', (e) => add([...(e.dataTransfer?.files || [])]));

  run.addEventListener('click', async () => {
    clearResult();
    run.disabled = true;
    const label = run.textContent;
    run.textContent = 'Working…';
    setStatus('Processing in your browser. Large files can take a few seconds.');
    try {
      const out = await o.process(files);
      url = URL.createObjectURL(out.blob);
      dl.href = url; dl.download = out.name;
      dl.textContent = `Download ${out.name}`;
      meta.textContent = out.note?.includes('→') ? out.note : [formatBytes(out.blob.size), out.note].filter(Boolean).join(' · ');
      result.hidden = false; reset.hidden = false;
      setStatus('Done.', 'ok');
      dl.focus();
    } catch (e) {
      console.warn(e);
      setStatus(e.message || 'Something went wrong. Try another file.', 'error');
    } finally {
      run.textContent = label; run.disabled = files.length < minFiles;
    }
  });

  reset.addEventListener('click', () => { files = []; reset.hidden = true; changed(); $('fd-pick').focus(); });

  return { get files() { return files; }, setStatus };
}

export const isPdf = (f) => f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
export const isJpgOrPng = (f) => /^image\/(jpeg|png)$/.test(f.type) || /\.(jpe?g|png)$/i.test(f.name);
export const readBytes = async (f) => new Uint8Array(await f.arrayBuffer());

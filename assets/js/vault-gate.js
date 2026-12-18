(() => {
  'use strict';

  const STORAGE_KEY = 'h5_local_vault_v1';
  const KDF_ITERATIONS = 310000;
  const DEFAULT_LINKS = [
    { id: 'lnk-admin', title: 'H5 控制中心', url: './admin.html', desc: '站点聚合管理面板' },
    { id: 'lnk-finance', title: '定投复盘计算', url: './finance.html', desc: '个人定投/收益对比测算' },
    { id: 'lnk-website', title: '导航聚合页', url: './website.html', desc: '常用网址与工具集合' }
  ];

  const isLocalHost = location.hostname === '127.0.0.1' || location.hostname === 'localhost';

  let hostEl = null;
  let shadow = null;
  let isOpen = false;
  let sessionPass = '';
  let sessionData = null;
  let currentTab = 'notes';
  let activeTag = 'ALL';
  let searchQuery = '';
  let editingNoteId = null;
  let localServerState = { local: false, exists: false, encrypted: null, seedAvailable: false };

  function bytesToB64(bytes) {
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function b64ToBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtTime(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  async function deriveAesKey(passphrase, saltBytes) {
    const enc = new TextEncoder();
    const baseKey = await crypto.subtle.importKey(
      'raw',
      enc.encode(passphrase),
      'PBKDF2',
      false,
      ['deriveKey']
    );
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt: saltBytes, iterations: KDF_ITERATIONS, hash: 'SHA-256' },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function encryptPayload(plainObj, passphrase) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveAesKey(passphrase, salt);
    const encoded = new TextEncoder().encode(JSON.stringify(plainObj));
    const cipherBuf = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoded);
    return {
      version: 1,
      alg: 'AES-256-GCM',
      kdf: `PBKDF2-SHA256-${KDF_ITERATIONS}`,
      salt: bytesToB64(salt),
      iv: bytesToB64(iv),
      data: bytesToB64(new Uint8Array(cipherBuf)),
      updatedAt: new Date().toISOString()
    };
  }

  async function decryptPayload(cipherObj, passphrase) {
    const salt = b64ToBytes(cipherObj.salt);
    const iv = b64ToBytes(cipherObj.iv);
    const data = b64ToBytes(cipherObj.data);
    const key = await deriveAesKey(passphrase, salt);
    const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data);
    return JSON.parse(new TextDecoder().decode(plainBuf));
  }

  function readLocalBrowserCipher() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && parsed.data && parsed.iv && parsed.salt ? parsed : null;
    } catch {
      return null;
    }
  }

  function writeLocalBrowserCipher(cipherObj) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cipherObj));
  }

  async function fetchLocalServerState() {
    if (!isLocalHost) return { local: false, exists: false, encrypted: null, seedAvailable: false };
    try {
      const res = await fetch('/__local_state', { cache: 'no-store' });
      if (!res.ok) return { local: false, exists: false, encrypted: null, seedAvailable: false };
      return await res.json();
    } catch {
      return { local: false, exists: false, encrypted: null, seedAvailable: false };
    }
  }

  async function fetchLocalSeed() {
    if (!isLocalHost) return null;
    try {
      const res = await fetch('/__local_seed', { cache: 'no-store' });
      if (!res.ok) return null;
      const json = await res.json();
      return json.seed || null;
    } catch {
      return null;
    }
  }

  async function syncEncryptedToLocalDisk(cipherObj, consumeSeed = false) {
    if (!isLocalHost || !localServerState.local) return false;
    try {
      const res = await fetch('/__local_vault', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ encrypted: cipherObj, consumeSeed })
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  async function resolveActiveCipher() {
    const browserCipher = readLocalBrowserCipher();
    localServerState = await fetchLocalServerState();
    const serverCipher = localServerState.exists ? localServerState.encrypted : null;

    if (browserCipher && serverCipher) {
      const bt = Date.parse(browserCipher.updatedAt || '') || 0;
      const st = Date.parse(serverCipher.updatedAt || '') || 0;
      return st > bt ? serverCipher : browserCipher;
    }
    return browserCipher || serverCipher || null;
  }

  async function persistSession(consumeSeed = false) {
    const cipherObj = await encryptPayload(sessionData, sessionPass);
    writeLocalBrowserCipher(cipherObj);
    await syncEncryptedToLocalDisk(cipherObj, consumeSeed);
    if (localServerState.local) {
      localServerState.exists = true;
      localServerState.encrypted = cipherObj;
      if (consumeSeed) localServerState.seedAvailable = false;
    }
    return cipherObj;
  }

  function safeHref(url) {
    const u = String(url || '').trim();
    if (/^(https?:\/\/|\.\/|\/|#)/i.test(u)) return u;
    return '#';
  }

  function isLightMode() {
    return document.documentElement.classList.contains('light') || document.documentElement.dataset.theme === 'light';
  }

  function buildStyles() {
    const light = isLightMode();
    const bg = light ? 'rgba(248, 250, 252, 0.96)' : 'rgba(13, 15, 19, 0.96)';
    const surface = light ? '#ffffff' : '#151922';
    const surfaceSoft = light ? '#f1f5f9' : '#1c222e';
    const border = light ? 'rgba(15, 23, 42, 0.12)' : 'rgba(255, 255, 255, 0.1)';
    const text = light ? '#0f172a' : '#f1f5f9';
    const muted = light ? '#475569' : '#94a3b8';
    const accent = '#00d4ff';
    const accentBg = light ? '#0f172a' : '#f8fafc';
    const accentText = light ? '#ffffff' : '#0b0e14';
    const danger = '#ef4444';

    return `
      :host { all: initial; }
      * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif; }
      .vg-backdrop {
        position: fixed; inset: 0; z-index: 2147483000;
        background: rgba(4, 6, 10, 0.72);
        backdrop-filter: blur(10px);
        display: flex; align-items: center; justify-content: center;
        padding: 18px;
      }
      .vg-modal {
        width: 100%; max-width: 860px; max-height: 90vh;
        background: ${bg}; color: ${text};
        border: 1px solid ${border}; border-radius: 18px;
        box-shadow: 0 28px 80px rgba(0, 0, 0, 0.45);
        display: flex; flex-direction: column; overflow: hidden;
      }
      .vg-modal.is-gate { max-width: 420px; }
      .vg-head {
        display: flex; align-items: center; justify-content: space-between; gap: 12px;
        padding: 16px 20px; border-bottom: 1px solid ${border};
      }
      .vg-title-wrap { display: flex; align-items: center; gap: 10px; }
      .vg-dot { width: 9px; height: 9px; border-radius: 50%; background: ${accent}; box-shadow: 0 0 10px ${accent}; }
      .vg-title { font-size: 15px; font-weight: 650; letter-spacing: 0.01em; margin: 0; }
      .vg-badge {
        font-size: 11px; padding: 3px 8px; border-radius: 999px;
        background: ${surfaceSoft}; color: ${muted}; border: 1px solid ${border};
      }
      .vg-head-actions { display: flex; align-items: center; gap: 8px; }
      .vg-btn, .vg-icon-btn {
        appearance: none; border: 1px solid ${border}; background: ${surface}; color: ${text};
        border-radius: 10px; font-size: 13px; font-weight: 500; cursor: pointer;
        padding: 7px 13px; transition: opacity .15s ease, transform .12s ease, border-color .15s ease;
      }
      .vg-btn:hover, .vg-icon-btn:hover { border-color: ${accent}; }
      .vg-btn.primary { background: ${accentBg}; color: ${accentText}; border-color: transparent; font-weight: 600; }
      .vg-btn.danger { color: ${danger}; border-color: rgba(239, 68, 68, 0.35); }
      .vg-btn.sm { padding: 4px 10px; font-size: 12px; border-radius: 8px; }
      .vg-body { padding: 18px 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 16px; }
      .vg-tabs { display: flex; gap: 6px; padding: 0 20px; padding-top: 12px; border-bottom: 1px solid ${border}; }
      .vg-tab {
        appearance: none; border: none; background: transparent; color: ${muted};
        padding: 8px 14px 10px; font-size: 13px; font-weight: 600; cursor: pointer;
        border-bottom: 2px solid transparent; margin-bottom: -1px;
      }
      .vg-tab.active { color: ${text}; border-bottom-color: ${accent}; }
      .vg-field { display: flex; flex-direction: column; gap: 6px; }
      .vg-label { font-size: 12px; color: ${muted}; }
      .vg-input, .vg-textarea, .vg-select {
        width: 100%; background: ${surface}; color: ${text};
        border: 1px solid ${border}; border-radius: 10px; padding: 10px 12px;
        font-size: 13.5px; outline: none;
      }
      .vg-input:focus, .vg-textarea:focus, .vg-select:focus { border-color: ${accent}; }
      .vg-textarea { min-height: 92px; resize: vertical; line-height: 1.55; }
      .vg-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
      .vg-between { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
      .vg-card {
        background: ${surface}; border: 1px solid ${border}; border-radius: 14px; padding: 14px 16px;
        display: flex; flex-direction: column; gap: 10px;
      }
      .vg-note-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
      .vg-note-title { font-size: 14px; font-weight: 650; margin: 0; line-height: 1.4; }
      .vg-note-meta { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-size: 11.5px; color: ${muted}; }
      .vg-note-body { font-size: 13.5px; line-height: 1.65; white-space: pre-wrap; word-break: break-word; margin: 0; }
      .vg-pill-list { display: flex; gap: 6px; flex-wrap: wrap; }
      .vg-pill {
        appearance: none; border: 1px solid ${border}; background: ${surfaceSoft}; color: ${muted};
        padding: 4px 10px; border-radius: 999px; font-size: 12px; cursor: pointer;
      }
      .vg-pill.active { background: ${accentBg}; color: ${accentText}; border-color: transparent; }
      .vg-err { font-size: 12.5px; color: ${danger}; min-height: 18px; }
      .vg-ok { font-size: 12.5px; color: #10b981; min-height: 18px; }
      .vg-hint { font-size: 12px; color: ${muted}; line-height: 1.55; margin: 0; }
      .vg-link-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 10px; }
      .vg-link-card {
        background: ${surface}; border: 1px solid ${border}; border-radius: 12px; padding: 12px 14px;
        display: flex; flex-direction: column; gap: 6px; justify-content: space-between;
      }
      .vg-link-a { color: ${text}; text-decoration: none; font-weight: 600; font-size: 13.5px; }
      .vg-link-a:hover { color: ${accent}; }
      .vg-empty { text-align: center; padding: 28px 12px; color: ${muted}; font-size: 13px; }
      @keyframes vgShake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-6px); }
        75% { transform: translateX(6px); }
      }
      .shake { animation: vgShake 0.24s ease; }
    `;
  }

  function ensureShadow() {
    if (!hostEl) {
      hostEl = document.createElement('div');
      hostEl.setAttribute('data-vg-host', '');
      shadow = hostEl.attachShadow({ mode: 'closed' });
      document.body.appendChild(hostEl);
    }
  }

  function closeVault() {
    isOpen = false;
    sessionPass = '';
    sessionData = null;
    editingNoteId = null;
    searchQuery = '';
    activeTag = 'ALL';
    if (hostEl && hostEl.parentNode) hostEl.parentNode.removeChild(hostEl);
    hostEl = null;
    shadow = null;
  }

  function renderGate(cipherObj) {
    ensureShadow();
    const isSetup = !cipherObj;
    const seedNotice = isSetup && localServerState.seedAvailable
      ? '<p class="vg-hint" style="color:#10b981;">检测到本机初始待加密记录，设置口令后将自动 AES-256-GCM 加密存入本地并清理明文种子。</p>'
      : '';

    shadow.innerHTML = `
      <style>${buildStyles()}</style>
      <div class="vg-backdrop" id="vgBackdrop">
        <div class="vg-modal is-gate" id="vgModal">
          <div class="vg-head">
            <div class="vg-title-wrap">
              <span class="vg-dot"></span>
              <h2 class="vg-title">${isSetup ? '初始化本地空间' : '输入访问口令'}</h2>
            </div>
            <button class="vg-icon-btn sm" id="vgCloseBtn" aria-label="关闭">×</button>
          </div>
          <form class="vg-body" id="vgAuthForm">
            ${seedNotice}
            <div class="vg-field">
              <label class="vg-label" for="vgPass">${isSetup ? '设置专属口令（仅保存在本机解密，不会上传云端）' : '口令'}</label>
              <input class="vg-input" id="vgPass" type="password" autocomplete="current-password" placeholder="请输入口令" required />
            </div>
            ${isSetup ? `
            <div class="vg-field">
              <label class="vg-label" for="vgPass2">确认口令</label>
              <input class="vg-input" id="vgPass2" type="password" autocomplete="new-password" placeholder="再次输入口令" required />
            </div>` : ''}
            <div class="vg-err" id="vgAuthErr"></div>
            <div class="vg-between">
              <div class="vg-row">
                <button class="vg-btn primary" type="submit">${isSetup ? '加密并进入' : '解锁'}</button>
                <label class="vg-btn sm" style="display:inline-flex;align-items:center;">
                  导入备份
                  <input type="file" id="vgImportGate" accept=".json" hidden />
                </label>
              </div>
              ${!isSetup ? '<button class="vg-btn sm danger" type="button" id="vgResetGate">重置清空</button>' : ''}
            </div>
            <p class="vg-hint">触发入口：连点左上角 H5 或页脚版权文字 5 次，或按 Ctrl+Shift+L。</p>
          </form>
        </div>
      </div>
    `;

    const form = shadow.getElementById('vgAuthForm');
    const passInput = shadow.getElementById('vgPass');
    const errEl = shadow.getElementById('vgAuthErr');
    const modalEl = shadow.getElementById('vgModal');

    setTimeout(() => passInput && passInput.focus(), 30);

    shadow.getElementById('vgCloseBtn').addEventListener('click', closeVault);
    shadow.getElementById('vgBackdrop').addEventListener('click', e => {
      if (e.target.id === 'vgBackdrop') closeVault();
    });

    form.addEventListener('submit', async e => {
      e.preventDefault();
      errEl.textContent = '';
      const pass = passInput.value;
      if (!pass || pass.length < 4) {
        errEl.textContent = '口令至少需要 4 位字符。';
        return;
      }

      if (isSetup) {
        const pass2 = shadow.getElementById('vgPass2').value;
        if (pass !== pass2) {
          errEl.textContent = '两次输入的口令不一致。';
          return;
        }
        let initialData = { notes: [], links: [...DEFAULT_LINKS] };
        let usedSeed = false;
        if (localServerState.seedAvailable) {
          const seed = await fetchLocalSeed();
          if (seed) {
            initialData = {
              notes: Array.isArray(seed.notes) ? seed.notes : [],
              links: Array.isArray(seed.links) && seed.links.length ? seed.links : [...DEFAULT_LINKS]
            };
            usedSeed = true;
          }
        }
        sessionPass = pass;
        sessionData = initialData;
        await persistSession(usedSeed);
        currentTab = 'notes';
        renderWorkspace();
        return;
      }

      try {
        const decoded = await decryptPayload(cipherObj, pass);
        sessionPass = pass;
        sessionData = {
          notes: Array.isArray(decoded.notes) ? decoded.notes : [],
          links: Array.isArray(decoded.links) ? decoded.links : [...DEFAULT_LINKS]
        };
        // 如本地浏览器还没存过（例如刚从磁盘恢复），同步写入一次 localStorage
        if (!readLocalBrowserCipher()) {
          writeLocalBrowserCipher(cipherObj);
        }
        currentTab = 'notes';
        renderWorkspace();
      } catch {
        errEl.textContent = '口令不正确，无法解密本地数据。';
        modalEl.classList.remove('shake');
        void modalEl.offsetWidth;
        modalEl.classList.add('shake');
        passInput.select();
      }
    });

    shadow.getElementById('vgImportGate').addEventListener('change', async e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      errEl.textContent = '';
      try {
        const txt = await file.text();
        const parsed = JSON.parse(txt);
        if (!parsed || !parsed.data || !parsed.iv || !parsed.salt) {
          errEl.textContent = '备份文件格式无效（缺少密文字段）。';
          return;
        }
        writeLocalBrowserCipher(parsed);
        await syncEncryptedToLocalDisk(parsed, false);
        renderGate(parsed);
      } catch {
        errEl.textContent = '读取备份文件失败，请确认是合法的 JSON 加密备份。';
      }
    });

    const resetBtn = shadow.getElementById('vgResetGate');
    if (resetBtn) {
      let armed = false;
      resetBtn.addEventListener('click', () => {
        if (!armed) {
          armed = true;
          resetBtn.textContent = '再次点击确认清空';
          return;
        }
        localStorage.removeItem(STORAGE_KEY);
        renderGate(null);
      });
    }
  }

  function renderWorkspace() {
    ensureShadow();
    const tags = ['ALL', ...Array.from(new Set(sessionData.notes.map(n => n.tag || '随手记')))];
    const q = searchQuery.trim().toLowerCase();
    const filteredNotes = sessionData.notes
      .filter(n => activeTag === 'ALL' || (n.tag || '随手记') === activeTag)
      .filter(n => !q || `${n.title || ''}\n${n.body || ''}\n${n.tag || ''}`.toLowerCase().includes(q))
      .sort((a, b) => {
        if (!!a.pinned !== !!b.pinned) return a.pinned ? -1 : 1;
        return Date.parse(b.updatedAt || b.createdAt || '') - Date.parse(a.updatedAt || a.createdAt || '');
      });

    const modeBadge = localServerState.local
      ? '本机双写 (LocalStorage + 磁盘密文)'
      : '浏览器本地 AES-256-GCM';

    let bodyHtml = '';
    if (currentTab === 'notes') {
      const editing = editingNoteId ? sessionData.notes.find(n => n.id === editingNoteId) : null;
      bodyHtml = `
        <form class="vg-card" id="vgNoteForm">
          <div class="vg-between">
            <strong style="font-size:13.5px;">${editing ? '编辑记录' : '新建私密记录'}</strong>
            <div class="vg-row">
              <select class="vg-select" id="vgNoteTag" style="width:auto;padding:5px 10px;font-size:12.5px;">
                ${['吐槽', '版图', '随手记', '待办'].map(t => `<option value="${t}" ${(editing?.tag || '吐槽') === t ? 'selected' : ''}>${t}</option>`).join('')}
              </select>
              ${editing ? '<button type="button" class="vg-btn sm" id="vgCancelEdit">取消编辑</button>' : ''}
            </div>
          </div>
          <input class="vg-input" id="vgNoteTitle" placeholder="标题（可选）" value="${escHtml(editing?.title || '')}" />
          <textarea class="vg-textarea" id="vgNoteBody" placeholder="写点只有自己能看到的内容…（Ctrl+Enter 快速保存）" required>${escHtml(editing?.body || '')}</textarea>
          <div class="vg-between">
            <span class="vg-hint">本地加密保存，不会向任何外部服务器发送明文。</span>
            <button class="vg-btn primary sm" type="submit">${editing ? '更新保存' : '加密保存'}</button>
          </div>
        </form>

        <div class="vg-between">
          <div class="vg-pill-list">
            ${tags.map(t => `<button type="button" class="vg-pill ${activeTag === t ? 'active' : ''}" data-filter-tag="${escHtml(t)}">${t === 'ALL' ? `全部 (${sessionData.notes.length})` : escHtml(t)}</button>`).join('')}
          </div>
          <input class="vg-input" id="vgSearch" placeholder="搜索记录…" value="${escHtml(searchQuery)}" style="max-width:220px;padding:6px 10px;font-size:12.5px;" />
        </div>

        ${filteredNotes.length ? filteredNotes.map(n => `
          <article class="vg-card">
            <div class="vg-note-head">
              <div>
                <h3 class="vg-note-title">${escHtml(n.title || '无标题记录')}</h3>
                <div class="vg-note-meta">
                  <span class="vg-badge">${escHtml(n.tag || '随手记')}</span>
                  ${n.pinned ? '<span class="vg-badge" style="color:#00d4ff;">已置顶</span>' : ''}
                  <span>${escHtml(fmtTime(n.updatedAt || n.createdAt))}</span>
                </div>
              </div>
              <div class="vg-row" style="gap:6px;">
                <button type="button" class="vg-btn sm" data-pin="${escHtml(n.id)}">${n.pinned ? '取消置顶' : '置顶'}</button>
                <button type="button" class="vg-btn sm" data-copy="${escHtml(n.id)}">复制</button>
                <button type="button" class="vg-btn sm" data-edit="${escHtml(n.id)}">编辑</button>
                <button type="button" class="vg-btn sm danger" data-del="${escHtml(n.id)}">删除</button>
              </div>
            </div>
            <p class="vg-note-body">${escHtml(n.body)}</p>
          </article>
        `).join('') : '<div class="vg-empty">当前筛选下还没有记录。</div>'}
      `;
    } else if (currentTab === 'links') {
      bodyHtml = `
        <form class="vg-card" id="vgLinkForm">
          <strong style="font-size:13.5px;">添加私密入口 / 书签</strong>
          <div class="vg-row">
            <input class="vg-input" id="vgLinkTitle" placeholder="名称（如：控制中心）" style="flex:1;min-width:160px;" required />
            <input class="vg-input" id="vgLinkUrl" placeholder="地址（如：./admin.html 或 https://...）" style="flex:1.4;min-width:200px;" required />
          </div>
          <div class="vg-between">
            <input class="vg-input" id="vgLinkDesc" placeholder="备注说明（可选）" style="flex:1;min-width:200px;" />
            <button class="vg-btn primary sm" type="submit">添加并加密</button>
          </div>
        </form>
        <div class="vg-link-grid">
          ${sessionData.links.map(l => `
            <div class="vg-link-card">
              <div>
                <a class="vg-link-a" href="${escHtml(safeHref(l.url))}" target="_blank" rel="noopener noreferrer">${escHtml(l.title)} ↗</a>
                <div class="vg-hint" style="margin-top:4px;">${escHtml(l.desc || l.url)}</div>
              </div>
              <div class="vg-between" style="margin-top:8px;">
                <span class="vg-hint" style="font-size:11px;">${escHtml(l.url)}</span>
                <button type="button" class="vg-btn sm danger" data-del-link="${escHtml(l.id)}">移除</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="vg-card">
          <strong style="font-size:13.5px;">加密备份与同步</strong>
          <p class="vg-hint">导出文件内均为 AES-256-GCM 密文，可在本地版（127.0.0.1）与线上网页（horizen5.github.io）之间安全导入同步。</p>
          <div class="vg-row">
            <button type="button" class="vg-btn primary sm" id="vgExportBtn">导出加密备份 (.json)</button>
            <label class="vg-btn sm" style="display:inline-flex;align-items:center;">
              导入覆盖本地数据
              <input type="file" id="vgImportInside" accept=".json" hidden />
            </label>
          </div>
          <div class="vg-ok" id="vgSecMsg"></div>
        </div>
        <form class="vg-card" id="vgPwdForm">
          <strong style="font-size:13.5px;">修改访问口令</strong>
          <div class="vg-row">
            <input class="vg-input" id="vgOldPass" type="password" placeholder="当前口令" style="flex:1;min-width:150px;" required />
            <input class="vg-input" id="vgNewPass" type="password" placeholder="新口令（至少4位）" style="flex:1;min-width:150px;" required />
            <input class="vg-input" id="vgNewPass2" type="password" placeholder="确认新口令" style="flex:1;min-width:150px;" required />
          </div>
          <div class="vg-between">
            <span class="vg-err" id="vgPwdErr"></span>
            <button class="vg-btn primary sm" type="submit">重新加密并改密</button>
          </div>
        </form>
      `;
    }

    shadow.innerHTML = `
      <style>${buildStyles()}</style>
      <div class="vg-backdrop" id="vgBackdrop">
        <div class="vg-modal">
          <div class="vg-head">
            <div class="vg-title-wrap">
              <span class="vg-dot"></span>
              <h2 class="vg-title">Horizen5 Local Workspace</h2>
              <span class="vg-badge">${escHtml(modeBadge)}</span>
            </div>
            <div class="vg-head-actions">
              <button class="vg-btn sm" id="vgLockBtn">锁定退出</button>
            </div>
          </div>
          <div class="vg-tabs">
            <button class="vg-tab ${currentTab === 'notes' ? 'active' : ''}" data-tab="notes">树洞 / 随笔</button>
            <button class="vg-tab ${currentTab === 'links' ? 'active' : ''}" data-tab="links">私密入口</button>
            <button class="vg-tab ${currentTab === 'security' ? 'active' : ''}" data-tab="security">备份与口令</button>
          </div>
          <div class="vg-body">${bodyHtml}</div>
        </div>
      </div>
    `;

    shadow.getElementById('vgLockBtn').addEventListener('click', closeVault);
    shadow.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        currentTab = btn.dataset.tab;
        renderWorkspace();
      });
    });

    if (currentTab === 'notes') {
      const noteForm = shadow.getElementById('vgNoteForm');
      const noteBody = shadow.getElementById('vgNoteBody');
      noteBody.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') noteForm.requestSubmit();
      });
      noteForm.addEventListener('submit', async e => {
        e.preventDefault();
        const title = shadow.getElementById('vgNoteTitle').value.trim();
        const tag = shadow.getElementById('vgNoteTag').value || '随手记';
        const body = noteBody.value.trim();
        if (!body) return;
        const now = new Date().toISOString();
        if (editingNoteId) {
          const item = sessionData.notes.find(n => n.id === editingNoteId);
          if (item) {
            item.title = title;
            item.tag = tag;
            item.body = body;
            item.updatedAt = now;
          }
          editingNoteId = null;
        } else {
          sessionData.notes.unshift({
            id: `note-${Date.now()}`,
            title,
            tag,
            body,
            pinned: false,
            createdAt: now,
            updatedAt: now
          });
        }
        await persistSession(false);
        renderWorkspace();
      });

      const cancelEdit = shadow.getElementById('vgCancelEdit');
      if (cancelEdit) {
        cancelEdit.addEventListener('click', () => {
          editingNoteId = null;
          renderWorkspace();
        });
      }

      shadow.querySelectorAll('[data-filter-tag]').forEach(btn => {
        btn.addEventListener('click', () => {
          activeTag = btn.dataset.filterTag;
          renderWorkspace();
        });
      });

      const searchEl = shadow.getElementById('vgSearch');
      searchEl.addEventListener('input', () => {
        searchQuery = searchEl.value;
        renderWorkspace();
        const nextSearch = shadow.getElementById('vgSearch');
        if (nextSearch) {
          nextSearch.focus();
          nextSearch.setSelectionRange(nextSearch.value.length, nextSearch.value.length);
        }
      });

      shadow.querySelectorAll('[data-pin]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const item = sessionData.notes.find(n => n.id === btn.dataset.pin);
          if (!item) return;
          item.pinned = !item.pinned;
          await persistSession(false);
          renderWorkspace();
        });
      });

      shadow.querySelectorAll('[data-copy]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const item = sessionData.notes.find(n => n.id === btn.dataset.copy);
          if (!item) return;
          await navigator.clipboard.writeText(item.body || '');
          btn.textContent = '已复制';
          setTimeout(() => { btn.textContent = '复制'; }, 1200);
        });
      });

      shadow.querySelectorAll('[data-edit]').forEach(btn => {
        btn.addEventListener('click', () => {
          editingNoteId = btn.dataset.edit;
          renderWorkspace();
        });
      });

      shadow.querySelectorAll('[data-del]').forEach(btn => {
        let armed = false;
        btn.addEventListener('click', async () => {
          if (!armed) {
            armed = true;
            btn.textContent = '确认删除?';
            return;
          }
          sessionData.notes = sessionData.notes.filter(n => n.id !== btn.dataset.del);
          if (editingNoteId === btn.dataset.del) editingNoteId = null;
          await persistSession(false);
          renderWorkspace();
        });
      });
    } else if (currentTab === 'links') {
      shadow.getElementById('vgLinkForm').addEventListener('submit', async e => {
        e.preventDefault();
        const title = shadow.getElementById('vgLinkTitle').value.trim();
        const url = shadow.getElementById('vgLinkUrl').value.trim();
        const desc = shadow.getElementById('vgLinkDesc').value.trim();
        if (!title || !url) return;
        sessionData.links.push({ id: `lnk-${Date.now()}`, title, url, desc });
        await persistSession(false);
        renderWorkspace();
      });

      shadow.querySelectorAll('[data-del-link]').forEach(btn => {
        btn.addEventListener('click', async () => {
          sessionData.links = sessionData.links.filter(l => l.id !== btn.dataset.delLink);
          await persistSession(false);
          renderWorkspace();
        });
      });
    } else {
      const msgEl = shadow.getElementById('vgSecMsg');
      shadow.getElementById('vgExportBtn').addEventListener('click', async () => {
        const cipherObj = await persistSession(false);
        const blob = new Blob([JSON.stringify(cipherObj, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        const d = new Date();
        a.download = `h5-vault-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}.json`;
        a.click();
        URL.revokeObjectURL(a.href);
        msgEl.textContent = '加密备份已导出下载。';
      });

      shadow.getElementById('vgImportInside').addEventListener('change', async e => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        try {
          const parsed = JSON.parse(await file.text());
          const decoded = await decryptPayload(parsed, sessionPass);
          sessionData = {
            notes: Array.isArray(decoded.notes) ? decoded.notes : [],
            links: Array.isArray(decoded.links) ? decoded.links : [...DEFAULT_LINKS]
          };
          await persistSession(false);
          currentTab = 'notes';
          renderWorkspace();
        } catch {
          msgEl.style.color = '#ef4444';
          msgEl.textContent = '口令不匹配或备份格式错误，请锁定后从入口界面导入验证。';
        }
      });

      shadow.getElementById('vgPwdForm').addEventListener('submit', async e => {
        e.preventDefault();
        const errEl = shadow.getElementById('vgPwdErr');
        errEl.textContent = '';
        const oldP = shadow.getElementById('vgOldPass').value;
        const newP = shadow.getElementById('vgNewPass').value;
        const newP2 = shadow.getElementById('vgNewPass2').value;
        if (oldP !== sessionPass) {
          errEl.textContent = '当前口令不正确。';
          return;
        }
        if (newP.length < 4) {
          errEl.textContent = '新口令至少需要 4 位字符。';
          return;
        }
        if (newP !== newP2) {
          errEl.textContent = '两次输入的新口令不一致。';
          return;
        }
        sessionPass = newP;
        await persistSession(false);
        msgEl.style.color = '#10b981';
        msgEl.textContent = '口令已更新并完成重新加密。';
        e.target.reset();
      });
    }
  }

  async function openGate() {
    if (isOpen) return;
    if (!window.crypto || !window.crypto.subtle) {
      alert('当前页面非安全上下文（请通过 https:// 或 http://127.0.0.1 访问）。');
      return;
    }
    isOpen = true;
    const cipherObj = await resolveActiveCipher();
    renderGate(cipherObj);
  }

  function bindMultiClick(el, allowPreventDefault) {
    if (!el) return;
    let count = 0;
    let timer = null;
    el.addEventListener('click', e => {
      count += 1;
      clearTimeout(timer);
      timer = setTimeout(() => { count = 0; }, 2200);
      if (allowPreventDefault && count >= 2) {
        e.preventDefault();
      }
      if (count >= 5) {
        count = 0;
        clearTimeout(timer);
        e.preventDefault();
        openGate();
      }
    });
  }

  function initTriggers() {
    const brand = document.querySelector('a.brand');
    if (brand) {
      const href = brand.getAttribute('href') || '';
      bindMultiClick(brand, href.startsWith('#'));
    }
    const footerCopy = document.querySelector('footer .footer-row span:first-child');
    if (footerCopy) {
      bindMultiClick(footerCopy, false);
    }
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && isOpen) {
        closeVault();
        return;
      }
      const ctrlShiftL = (e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'l';
      const altShiftH = e.altKey && e.shiftKey && e.key.toLowerCase() === 'h';
      if (ctrlShiftL || altShiftH) {
        e.preventDefault();
        openGate();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTriggers);
  } else {
    initTriggers();
  }
})();

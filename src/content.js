/* global JBE_SELECTORS, chrome */
(() => {
  'use strict';

  const settings = { enabled: true, showButton: true, debug: false };
  const S = JBE_SELECTORS;
  const FIELD_NAMES = Object.keys(S.fields);
  const BLOCKED_POINTER_EVENTS = ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click', 'dblclick'];
  // mousedown/pointerdown are NOT stopped (text selection must keep working); we only watch them.
  const STOP_EVENTS = new Set(['pointerup', 'mouseup', 'click', 'dblclick']);

  let bypass = false; // true while we replay a click from the ✏️ button

  const log = (...a) => settings.debug && console.log('[jira-block-edit]', ...a);

  chrome.storage.sync.get(settings, (s) => {
    Object.assign(settings, s);
    if (!settings.showButton || !settings.enabled) hideButton();
  });
  chrome.storage.onChanged.addListener((changes) => {
    for (const [k, { newValue }] of Object.entries(changes)) settings[k] = newValue;
    if (!settings.showButton || !settings.enabled) hideButton();
  });

  /** Returns { name, el } of the protected field containing `node`, or null. */
  function findField(node) {
    if (!(node instanceof Element)) node = node?.parentElement;
    if (!node) return null;
    for (const name of FIELD_NAMES) {
      for (const sel of S.fields[name]) {
        const el = node.closest(sel);
        if (el) return { name, el };
      }
    }
    return null;
  }

  function isEditing(fieldEl) {
    return S.editing.some((sel) => fieldEl.querySelector(sel) || fieldEl.matches(sel));
  }

  function isPassthrough(target, fieldEl) {
    const hit = target.closest(S.passthrough.join(','));
    return !!hit && fieldEl.contains(hit) && hit !== fieldEl;
  }

  // Only act on Jira, not Confluence / other Atlassian apps on the same domain.
  let jiraCache = null;
  function isJira() {
    if (jiraCache !== null) return jiraCache;
    const meta = document.querySelector('meta[name="application-name"]');
    if (meta) return (jiraCache = /jira/i.test(meta.content));
    const byPath = /^\/(browse|jira|issues|projects|secure)\b/.test(location.pathname);
    if (document.readyState === 'complete') jiraCache = byPath;
    return byPath;
  }

  function shouldBlock(e) {
    if (!settings.enabled || bypass || !isJira()) return null;
    if (e.altKey) return null; // Option/Alt + click → let Jira enter edit mode
    const field = findField(e.target);
    if (!field) return null;
    if (isEditing(field.el)) return null;
    if (isPassthrough(e.target, field.el)) return null;
    return field;
  }

  function onPointer(e) {
    if (!STOP_EVENTS.has(e.type)) return;
    const field = shouldBlock(e);
    if (!field) return;
    e.stopImmediatePropagation();
    e.stopPropagation();
    // Don't preventDefault: native text selection & context menu stay intact.
    log('blocked', e.type, 'on', field.name, e.target);
  }

  function onKey(e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const field = shouldBlock(e);
    if (!field) return;
    e.stopImmediatePropagation();
    e.stopPropagation();
    e.preventDefault();
    log('blocked key', e.key, 'on', field.name);
  }

  // Capture on window → runs before React's root listener.
  for (const type of BLOCKED_POINTER_EVENTS) window.addEventListener(type, onPointer, true);
  window.addEventListener('keydown', onKey, true);

  // ---------- ✏️ floating edit button ----------
  // Lives in <body>, never inside React-managed DOM, positioned over the hovered field.
  let btn = null;
  let currentField = null;

  function ensureButton() {
    if (btn) return btn;
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'jbe-edit-btn';
    btn.textContent = '✏️ Edit';
    btn.title = 'Edit (or Option+click the field)';
    btn.addEventListener('mousedown', (e) => e.preventDefault()); // don't steal focus/selection
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (currentField) triggerEdit(currentField.el);
      hideButton();
    });
    document.body.appendChild(btn);
    return btn;
  }

  function hideButton() {
    if (btn) btn.style.display = 'none';
    currentField = null;
  }

  function positionButton(fieldEl) {
    const b = ensureButton();
    const r = fieldEl.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return hideButton();
    b.style.display = 'block';
    const top = Math.max(r.top + 4, 4);
    b.style.top = `${top}px`;
    b.style.left = `${Math.max(r.right - b.offsetWidth - 4, r.left)}px`;
  }

  /** Find the element Jira listens on to enter edit mode. */
  function editTarget(fieldEl) {
    return (
      fieldEl.querySelector('[data-testid*="read-view"]') ||
      fieldEl.querySelector('.ak-renderer-document') ||
      fieldEl.querySelector('h1') ||
      fieldEl
    );
  }

  function triggerEdit(fieldEl) {
    const nativeBtn = S.editButton.map((sel) => fieldEl.querySelector(sel)).find(Boolean);
    if (nativeBtn) {
      bypass = true;
      try { nativeBtn.click(); } finally { bypass = false; }
      log('triggered edit via native button', nativeBtn);
      return;
    }
    const target = editTarget(fieldEl);
    const r = target.getBoundingClientRect();
    const opts = {
      bubbles: true, cancelable: true, composed: true, view: window, button: 0,
      clientX: r.left + Math.min(10, r.width / 2), clientY: r.top + Math.min(10, r.height / 2),
    };
    bypass = true;
    try {
      target.dispatchEvent(new PointerEvent('pointerdown', { ...opts, pointerType: 'mouse', isPrimary: true }));
      target.dispatchEvent(new MouseEvent('mousedown', opts));
      target.dispatchEvent(new PointerEvent('pointerup', { ...opts, pointerType: 'mouse', isPrimary: true }));
      target.dispatchEvent(new MouseEvent('mouseup', opts));
      target.dispatchEvent(new MouseEvent('click', opts));
    } finally {
      bypass = false;
    }
    log('triggered edit on', target);
  }

  document.addEventListener(
    'mouseover',
    (e) => {
      if (!settings.enabled || !settings.showButton || !isJira()) return;
      if (btn && (e.target === btn || btn.contains(e.target))) return;
      const field = findField(e.target);
      if (!field || isEditing(field.el)) {
        if (currentField && !currentField.el.contains(e.target)) hideButton();
        return;
      }
      currentField = field;
      positionButton(field.el);
    },
    true
  );

  window.addEventListener('scroll', () => currentField && positionButton(currentField.el), true);
  window.addEventListener('resize', hideButton);
})();

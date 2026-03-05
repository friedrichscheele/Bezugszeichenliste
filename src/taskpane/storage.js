/**
 * storage.js
 * ----------
 * Two-tier storage for the Patent Reference Scanner add-in.
 *
 * ┌─────────────────────┬──────────────────────────────────────────────────┐
 * │ Backend             │ Used for                                         │
 * ├─────────────────────┼──────────────────────────────────────────────────┤
 * │ localStorage        │ editorPairs — shared instantly across ALL open   │
 * │ (origin-scoped)     │ Word instances running the same add-in.          │
 * │                     │ A StorageEvent fires in sibling tabs whenever    │
 * │                     │ the value changes, enabling live sync.           │
 * ├─────────────────────┼──────────────────────────────────────────────────┤
 * │ RoamingSettings     │ scanGroups, scanTimestamp — per-user scan cache  │
 * │ (Office, per-user)  │ that survives Word restarts and roams across     │
 * │                     │ devices on the same Office account.              │
 * │                     │ Not cross-instance (each doc has its own copy),  │
 * │                     │ so scan results are intentionally document-local.│
 * └─────────────────────┴──────────────────────────────────────────────────┘
 *
 * Public API (all methods are synchronous-or-Promise, matching their tier):
 *
 *   PatentStorage.saveShared(key, value)   → void          (localStorage)
 *   PatentStorage.loadShared(key)          → any | null    (localStorage)
 *   PatentStorage.removeShared(key)        → void          (localStorage)
 *
 *   PatentStorage.saveRoaming(key, value)  → Promise<void> (RoamingSettings)
 *   PatentStorage.loadRoaming(key)         → any | null    (RoamingSettings)
 *   PatentStorage.removeRoaming(key)       → Promise<void> (RoamingSettings)
 *
 *   PatentStorage.onSharedChange(key, fn)  → unsubscribe() (StorageEvent)
 *     Calls fn(newValue) whenever another Word instance writes to `key`.
 *     Returns a function that removes the listener when called.
 *
 * Convenience aliases (backwards-compatible with previous version):
 *   PatentStorage.save   → saveRoaming
 *   PatentStorage.load   → loadRoaming
 *   PatentStorage.remove → removeRoaming
 *
 * Keys used by the add-in
 * ───────────────────────
 *   localStorage     : 'patent_addin_editorPairs'  — feature=numeral pairs
 *                      'patent_addin_stopwords'     — user-edited stopword list
 *   RoamingSettings  : 'scanGroups', 'scanTimestamp'
 *
 * Namespace prefix
 * ────────────────
 * All localStorage keys are prefixed with 'patent_addin_' to avoid
 * collisions with other add-ins or pages sharing the same origin.
 */

const PatentStorage = (() => {

  const LS_PREFIX = 'patent_addin_';

  /* ── Helpers ─────────────────────────────── */

  function _lsKey(key) {
    return LS_PREFIX + key;
  }

  function _rsSettings() {
    return Office.context.roamingSettings;
  }

  /* ══════════════════════════════════════════
     TIER 1 — localStorage  (cross-instance)
  ══════════════════════════════════════════ */

  /**
   * Save a value to localStorage (immediately visible to all Word instances).
   * Synchronous — no Promise needed.
   */
  function saveShared(key, value) {
    try {
      localStorage.setItem(_lsKey(key), JSON.stringify(value));
    } catch (e) {
      console.error('PatentStorage.saveShared failed for key "' + key + '":', e);
      throw e;
    }
  }

  /**
   * Load and parse a value from localStorage.
   * Returns null if the key does not exist or parsing fails.
   */
  function loadShared(key) {
    try {
      const raw = localStorage.getItem(_lsKey(key));
      return raw !== null ? JSON.parse(raw) : null;
    } catch (e) {
      console.warn('PatentStorage.loadShared error for key "' + key + '":', e);
      return null;
    }
  }

  /**
   * Remove a key from localStorage.
   * Synchronous.
   */
  function removeShared(key) {
    try {
      localStorage.removeItem(_lsKey(key));
    } catch (e) {
      console.error('PatentStorage.removeShared failed for key "' + key + '":', e);
      throw e;
    }
  }

  /**
   * Subscribe to changes made by OTHER Word instances for a specific key.
   *
   * The browser fires a StorageEvent on every window that shares the same
   * localStorage origin EXCEPT the window that made the change — so this
   * perfectly catches updates from sibling Word task pane instances.
   *
   * @param {string}   key  The logical key (without prefix)
   * @param {Function} fn   Called with (parsedNewValue) when the key changes.
   *                        Called with (null) if the key was removed.
   * @returns {Function} Call the returned function to unsubscribe.
   */
  function onSharedChange(key, fn) {
    const fullKey = _lsKey(key);
    const handler = (event) => {
      if (event.key !== fullKey) return;
      let newVal = null;
      try {
        newVal = event.newValue !== null ? JSON.parse(event.newValue) : null;
      } catch (e) { /* ignore parse errors */ }
      fn(newVal);
    };
    window.addEventListener('storage', handler);
    // Return unsubscribe function
    return () => window.removeEventListener('storage', handler);
  }

  /* ══════════════════════════════════════════
     TIER 2 — RoamingSettings  (per-user, cross-restart)
  ══════════════════════════════════════════ */

  /**
   * Persist a value to Office RoamingSettings.
   * Returns a Promise that resolves when saved to the server.
   */
  function saveRoaming(key, value) {
    return new Promise((resolve, reject) => {
      try {
        _rsSettings().set(key, JSON.stringify(value));
        _rsSettings().saveAsync(result => {
          if (result.status === Office.AsyncResultStatus.Succeeded) {
            resolve();
          } else {
            reject(new Error('RoamingSettings save failed: ' + result.error.message));
          }
        });
      } catch (e) {
        reject(e);
      }
    });
  }

  /**
   * Load and parse a value from RoamingSettings.
   * Returns null if absent or if parsing fails.
   */
  function loadRoaming(key) {
    try {
      const raw = _rsSettings().get(key);
      return (raw !== undefined && raw !== null) ? JSON.parse(raw) : null;
    } catch (e) {
      console.warn('PatentStorage.loadRoaming error for key "' + key + '":', e);
      return null;
    }
  }

  /**
   * Remove a key from RoamingSettings and save.
   * Returns a Promise.
   */
  function removeRoaming(key) {
    return new Promise((resolve, reject) => {
      try {
        _rsSettings().remove(key);
        _rsSettings().saveAsync(result => {
          if (result.status === Office.AsyncResultStatus.Succeeded) {
            resolve();
          } else {
            reject(new Error('RoamingSettings remove failed: ' + result.error.message));
          }
        });
      } catch (e) {
        reject(e);
      }
    });
  }

  /* ══════════════════════════════════════════
     Public API
  ══════════════════════════════════════════ */
  return {
    // Tier 1 — localStorage (cross-instance, synchronous)
    saveShared,
    loadShared,
    removeShared,
    onSharedChange,

    // Tier 2 — RoamingSettings (per-user, async)
    saveRoaming,
    loadRoaming,
    removeRoaming,

    // Backwards-compatible aliases
    save:   saveRoaming,
    load:   loadRoaming,
    remove: removeRoaming
  };

})();

/* Make available as both ES-module export and plain browser global */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PatentStorage;
} else {
  window.PatentStorage = PatentStorage;
}

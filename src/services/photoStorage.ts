import { Platform } from 'react-native';
import { Directory, File, Paths } from 'expo-file-system';

const PROOF_DIR_NAME = 'proof-photos';
const WEB_MARK = '#proof=';

function getProofDirectory(): Directory {
  const dir = new Directory(Paths.document, PROOF_DIR_NAME);
  if (!dir.exists) {
    dir.create({ idempotent: true, intermediates: true });
  }
  return dir;
}

function openWebDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('emin-misin', 1);
    req.onupgradeneeded = () => req.result.createObjectStore(PROOF_DIR_NAME);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function webStore<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => IDBRequest<T>
): Promise<T> {
  const db = await openWebDb();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction(PROOF_DIR_NAME, mode);
      const req = run(tx.objectStore(PROOF_DIR_NAME));
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

/**
 * Stores a proof photo permanently: document directory on native, IndexedDB on web.
 * Throws when the photo could not be stored, so the caller can tell the user.
 */
export async function persistProofPhoto(sourceUri: string, itemId: string): Promise<string> {
  const safeId = itemId.replace(/[^a-zA-Z0-9_-]/g, '');
  const fileName = `proof_${safeId}_${Date.now()}.jpg`;

  if (Platform.OS === 'web') {
    const blob = await (await fetch(sourceUri)).blob();
    await webStore('readwrite', (s) => s.put(blob, fileName));
    return `${URL.createObjectURL(blob)}${WEB_MARK}${fileName}`;
  }

  const sourceFile = new File(sourceUri);
  const destFile = new File(getProofDirectory(), fileName);
  await sourceFile.copy(destFile);
  return destFile.uri;
}

/**
 * Saved URIs go stale: iOS may move the app container on update and browser blob URLs
 * die with the page. Returns a function mapping a saved URI to its current location.
 */
export async function createProofUriResolver(): Promise<(uri: string) => string> {
  try {
    if (Platform.OS === 'web') {
      const urls = new Map<string, string>();
      for (const key of await webStore('readonly', (s) => s.getAllKeys())) {
        const blob = await webStore<Blob>('readonly', (s) => s.get(key));
        urls.set(String(key), `${URL.createObjectURL(blob)}${WEB_MARK}${String(key)}`);
      }
      return (uri) => urls.get(uri.split(WEB_MARK)[1] ?? '') ?? uri;
    }
    const dir = getProofDirectory();
    return (uri) => {
      const name = uri.split(`/${PROOF_DIR_NAME}/`)[1];
      return name ? new File(dir, name).uri : uri;
    };
  } catch {
    return (uri) => uri;
  }
}

/** Removes stored photos that no saved record or active check refers to. */
export async function sweepOrphanProofPhotos(
  referenced: string[],
  clearAll = false
): Promise<void> {
  try {
    if (Platform.OS === 'web') {
      const keep = new Set(referenced.map((u) => u.split(WEB_MARK)[1]));
      for (const key of await webStore('readonly', (s) => s.getAllKeys())) {
        // Another tab may have saved the blob but still be retrying a failed
        // localStorage write. Defer orphan collection for recent files.
        const createdAt = Number(/_(\d+)\.jpg$/.exec(String(key))?.[1]);
        if (!clearAll && Date.now() - createdAt < 24 * 60 * 60 * 1000) continue;
        if (!keep.has(String(key))) await webStore('readwrite', (s) => s.delete(key));
      }
      return;
    }
    const nameOf = (uri: string) => uri.split('/').pop() ?? '';
    const keep = new Set(referenced.map(nameOf));
    for (const entry of getProofDirectory().list()) {
      if (entry instanceof File && !keep.has(nameOf(entry.uri))) entry.delete();
    }
  } catch {
    // Cleanup is best effort
  }
}

export async function deleteProofPhotos(uris: string[]): Promise<void> {
  for (const uri of uris) {
    try {
      if (Platform.OS === 'web') {
        const key = uri.split(WEB_MARK)[1];
        if (key) await webStore('readwrite', (s) => s.delete(key));
        continue;
      }
      const dir = getProofDirectory();
      const name = uri.split(`/${PROOF_DIR_NAME}/`)[1];
      if (!name || !/^proof_[a-zA-Z0-9_-]+_\d+\.jpg$/.test(name)) continue;
      const file = new File(dir, name);
      if (file.exists) {
        file.delete();
      }
    } catch {
      // Ignore already-removed files
    }
  }
}

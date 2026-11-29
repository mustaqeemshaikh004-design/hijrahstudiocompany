export interface StoredVideoRecord {
  blob: Blob;
  fileName: string;
  updatedAt: number;
}

const DB_NAME = 'hijrah_studio_media_db';
const STORE_NAME = 'videos';
const VIDEO_KEY = 'homepage_hero_video';

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open media store'));
  });
}

export async function saveHomepageVideo(file: File): Promise<StoredVideoRecord> {
  const record: StoredVideoRecord = {
    blob: file,
    fileName: file.name,
    updatedAt: Date.now(),
  };

  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(record, VIDEO_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Failed to persist video'));
    });
    db.close();
  } catch {
    // Fallback gracefully to in-memory session URL if IndexedDB is blocked
  }

  return record;
}

export async function loadHomepageVideo(): Promise<StoredVideoRecord | null> {
  try {
    const db = await openMediaDb();
    const result = await new Promise<StoredVideoRecord | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(VIDEO_KEY);
      req.onsuccess = () => resolve((req.result as StoredVideoRecord) ?? null);
      req.onerror = () => reject(req.error ?? new Error('Failed to read video'));
    });
    db.close();
    return result;
  } catch {
    return null;
  }
}

export async function clearHomepageVideo(): Promise<void> {
  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete(VIDEO_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Failed to clear video'));
    });
    db.close();
  } catch {
    // Ignore cleanup errors
  }
}

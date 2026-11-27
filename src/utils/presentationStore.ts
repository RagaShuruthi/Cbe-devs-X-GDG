import { DEFAULT_PRESENTATIONS, PresentationDeck } from '../data/presentations';

const DB_NAME = 'cbe_devs_gdg_presentations';
const STORE_NAME = 'decks';
const DB_VERSION = 1;

export interface StoredCustomDeck {
  id: string;
  number: string;
  title: string;
  topic: string;
  description: string;
  slideCount: number;
  tags: string[];
  pptxBlob?: Blob;
  pptxName?: string;
  pdfBlob?: Blob;
  pdfName?: string;
  slides: { heading: string; subheading: string; bullets: string[] }[];
  createdAt: string;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadAllPresentations(): Promise<PresentationDeck[]> {
  try {
    const db = await openDb();
    const customRecords = await new Promise<StoredCustomDeck[]>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as StoredCustomDeck[]) || []);
      req.onerror = () => reject(req.error);
    });

    const customDecks: PresentationDeck[] = customRecords.map((rec) => ({
      id: rec.id,
      number: rec.number,
      title: rec.title,
      topic: rec.topic,
      description: rec.description,
      slideCount: rec.slideCount,
      tags: rec.tags,
      pptxUrl: rec.pptxBlob ? URL.createObjectURL(rec.pptxBlob) : '',
      pdfUrl: rec.pdfBlob ? URL.createObjectURL(rec.pdfBlob) : '',
      slides: rec.slides,
      isCustom: true,
      createdAt: rec.createdAt,
    }));

    return [...DEFAULT_PRESENTATIONS, ...customDecks];
  } catch {
    return DEFAULT_PRESENTATIONS;
  }
}

export async function saveCustomPresentation(deck: StoredCustomDeck): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(deck);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function deleteCustomPresentation(id: string): Promise<void> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, afterNextRender, inject, signal } from '@angular/core';
import { WORKOUTS } from '../workouts/workout-library.service';

const DB_NAME = 'fitmaker.exerciseMedia';
const STORE = 'videos';
const DB_VERSION = 1;
export const MAX_DEMO_SECONDS = 15;

export interface ExerciseMediaItem {
  key: string;
  name: string;
  muscle: string;
  hasVideo: boolean;
  objectUrl: string | null;
}

function exerciseKey(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function uniqueExercises(): { key: string; name: string; muscle: string }[] {
  const seen = new Set<string>();
  const list: { key: string; name: string; muscle: string }[] = [];
  for (const workout of WORKOUTS) {
    for (const exercise of workout.lineup) {
      const key = exerciseKey(exercise.name);
      if (seen.has(key)) {
        continue;
      }
      seen.add(key);
      list.push({ key, name: exercise.name, muscle: exercise.muscle });
    }
  }
  return list.sort((a, b) => a.name.localeCompare(b.name));
}

@Injectable({ providedIn: 'root' })
export class ExerciseMediaService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly objectUrls = new Map<string, string>();
  private readonly uploaded = signal<ReadonlySet<string>>(new Set());
  private dbPromise: Promise<IDBDatabase> | null = null;

  readonly catalog = uniqueExercises();

  constructor() {
    afterNextRender(() => {
      void this.refreshKeys();
    });
  }

  hasVideo(name: string): boolean {
    return this.uploaded().has(exerciseKey(name));
  }

  async urlFor(name: string): Promise<string | null> {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }
    const key = exerciseKey(name);
    const cached = this.objectUrls.get(key);
    if (cached) {
      return cached;
    }
    const blob = await this.readBlob(key);
    if (!blob) {
      return null;
    }
    const url = URL.createObjectURL(blob);
    this.objectUrls.set(key, url);
    return url;
  }

  async list(): Promise<ExerciseMediaItem[]> {
    const keys = await this.allKeys();
    this.uploaded.set(new Set(keys));
    return Promise.all(
      this.catalog.map(async (item) => ({
        ...item,
        hasVideo: keys.includes(item.key),
        objectUrl: keys.includes(item.key) ? await this.urlFor(item.name) : null,
      })),
    );
  }

  async save(name: string, file: File): Promise<string | null> {
    if (!isPlatformBrowser(this.platformId)) {
      return 'Uploads only work in the browser.';
    }
    if (!file.type.startsWith('video/')) {
      return 'Choose a video file.';
    }
    const duration = await this.readDuration(file);
    if (duration === null) {
      return 'Could not read that video.';
    }
    if (duration > MAX_DEMO_SECONDS) {
      return `Keep the demo to ${MAX_DEMO_SECONDS} seconds or less.`;
    }
    const key = exerciseKey(name);
    await this.putBlob(key, file);
    const old = this.objectUrls.get(key);
    if (old) {
      URL.revokeObjectURL(old);
    }
    this.objectUrls.set(key, URL.createObjectURL(file));
    this.uploaded.update((current) => new Set([...current, key]));
    return null;
  }

  async remove(name: string): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const key = exerciseKey(name);
    await this.deleteBlob(key);
    const old = this.objectUrls.get(key);
    if (old) {
      URL.revokeObjectURL(old);
      this.objectUrls.delete(key);
    }
    this.uploaded.update((current) => {
      const next = new Set(current);
      next.delete(key);
      return next;
    });
  }

  private async refreshKeys(): Promise<void> {
    const keys = await this.allKeys();
    this.uploaded.set(new Set(keys));
  }

  private readDuration(file: File): Promise<number | null> {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(file);
      const video = document.createElement('video');
      video.preload = 'metadata';
      video.onloadedmetadata = () => {
        const duration = Number.isFinite(video.duration) ? video.duration : null;
        URL.revokeObjectURL(url);
        resolve(duration);
      };
      video.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      video.src = url;
    });
  }

  private openDb(): Promise<IDBDatabase> {
    if (!this.dbPromise) {
      this.dbPromise = new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = () => {
          const db = request.result;
          if (!db.objectStoreNames.contains(STORE)) {
            db.createObjectStore(STORE);
          }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error ?? new Error('IndexedDB open failed'));
      });
    }
    return this.dbPromise;
  }

  private async putBlob(key: string, blob: Blob): Promise<void> {
    const db = await this.openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(blob, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('IndexedDB write failed'));
    });
  }

  private async readBlob(key: string): Promise<Blob | null> {
    const db = await this.openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly');
      const request = tx.objectStore(STORE).get(key);
      request.onsuccess = () => {
        const value = request.result;
        resolve(value instanceof Blob ? value : null);
      };
      request.onerror = () => reject(request.error ?? new Error('IndexedDB read failed'));
    });
  }

  private async deleteBlob(key: string): Promise<void> {
    const db = await this.openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('IndexedDB delete failed'));
    });
  }

  private async allKeys(): Promise<string[]> {
    if (!isPlatformBrowser(this.platformId)) {
      return [];
    }
    try {
      const db = await this.openDb();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, 'readonly');
        const request = tx.objectStore(STORE).getAllKeys();
        request.onsuccess = () => resolve((request.result as IDBValidKey[]).map(String));
        request.onerror = () => reject(request.error ?? new Error('IndexedDB keys failed'));
      });
    } catch {
      return [];
    }
  }
}

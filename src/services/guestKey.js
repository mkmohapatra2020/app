/**
 * AI Design Studio without login: a random key that identifies this device to the backend
 * (header "X-Guest-Key"). Guest designs are tagged with it, so a visitor only sees their own.
 * It is not a secret credential and holds no personal data. Kept in localStorage; if storage is
 * blocked, a key lives for this page load only.
 */
import { session } from './session.js';

const STORAGE_KEY = 'wl:studio-guest-key';
let memoryKey = '';

function randomKey() {
  const bytes = new Uint8Array(16);
  (globalThis.crypto || window.crypto).getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

/** This device's guest key (created on first use). */
export function guestKey() {
  try {
    let key = localStorage.getItem(STORAGE_KEY);
    if (!key || !/^[A-Za-z0-9_-]{16,64}$/.test(key)) {
      key = randomKey();
      localStorage.setItem(STORAGE_KEY, key);
    }
    return key;
  } catch {
    memoryKey = memoryKey || randomKey();
    return memoryKey;
  }
}

/** True when nobody is signed in (the Studio then runs as a guest). */
export const isGuest = () => !session.user();

/** Headers for Studio calls: the guest key when signed out, nothing when signed in. */
export const guestHeaders = () => (isGuest() ? { 'X-Guest-Key': guestKey() } : {});

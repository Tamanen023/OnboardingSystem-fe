// src/global.d.ts
export {};

declare global {
  interface Window {
    __API_BASE__?: string; // optional runtime override
  }
}

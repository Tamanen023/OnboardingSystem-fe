// src/api.ts
import axios from "axios";

const BASE =
  window.__API_BASE__ ??
  import.meta.env.VITE_API_BASE ??
  "/api"; // Vite proxy by default

export const api = axios.create({
  baseURL: BASE,
  withCredentials: true,
  headers: {
    Accept: "application/vnd.api+json",
  },
});

// --- DEV ONLY: Basic Auth helper ----
// Read creds from env or a local runtime override
const USER = import.meta.env.VITE_DRUPAL_USER;
const PASS = import.meta.env.VITE_DRUPAL_PASS;

export function withBasicAuth() {
  if (!USER || !PASS) return {};
  // axios supports { auth: { username, password } } for Basic
  return { auth: { username: USER, password: PASS } as const };
}

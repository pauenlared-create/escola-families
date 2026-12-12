"use client";

import { useSyncExternalStore } from "react";

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export type Consent = "granted" | "denied";

// Se guarda como "granted:<fecha en ms>". La clave antigua ("cookie-consent") no
// tenía fecha ni enlace a la política, así que se vuelve a preguntar.
const CONSENT_KEY = "ef-cookie-consent";
const OLD_CONSENT_KEY = "cookie-consent";
// Si se cambia, hay que cambiarlo también en la política de cookies (lib/legal.ts).
const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

const listeners = new Set<() => void>();
let memoryValue: string | null = null;
let settingsOpen = false;

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function readConsent(): Consent | null {
  let raw = memoryValue;
  try {
    // memoryValue solo existe si el navegador no dejó guardar la última elección.
    raw = memoryValue ?? localStorage.getItem(CONSENT_KEY);
  } catch {}
  const [value, date] = (raw ?? "").split(":");
  if (value !== "granted" && value !== "denied") return null;
  return Date.now() - Number(date) < CONSENT_MAX_AGE_MS ? value : null;
}

/** null = sin decidir (o caducado); "server" = aún no lo sabemos (SSR). */
export function useConsent(): Consent | null | "server" {
  return useSyncExternalStore<Consent | null | "server">(subscribe, readConsent, () => "server");
}

export function useCookieSettingsOpen() {
  return useSyncExternalStore(subscribe, () => settingsOpen, () => false);
}

export function setCookieSettingsOpen(open: boolean) {
  settingsOpen = open;
  emit();
}

export function saveConsent(value: Consent) {
  const raw = `${value}:${Date.now()}`;
  memoryValue = null;
  try {
    localStorage.setItem(CONSENT_KEY, raw);
    localStorage.removeItem(OLD_CONSENT_KEY);
  } catch {
    memoryValue = raw;
  }
  settingsOpen = false;
  emit();
}

/** Borra las cookies de Google Analytics (_ga, _ga_XXXX) en el dominio y sus superiores. */
export function clearAnalyticsCookies() {
  const names = document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim())
    .filter((name) => name === "_ga" || name.startsWith("_ga_"));
  const parts = window.location.hostname.split(".");
  const domains = parts.map((_, i) => `; domain=.${parts.slice(i).join(".")}`);
  for (const name of names) {
    for (const domain of ["", ...domains]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}

// Demo sign-in: the session lives in this browser only. Swap these three functions for a
// real auth provider later — nothing else in the app reads localStorage for the session.

export type Session = { name: string; email: string; company: string };

const KEY = "workforce-ai.session";

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function signIn(session: Session) {
  window.localStorage.setItem(KEY, JSON.stringify(session));
}

export function signOut() {
  window.localStorage.removeItem(KEY);
}

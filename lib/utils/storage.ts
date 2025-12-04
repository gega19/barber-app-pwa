/**
 * Helpers for localStorage (remember me, email)
 */

const REMEMBER_ME_KEY = 'remember_me';
const SAVED_EMAIL_KEY = 'saved_email';

/**
 * Save remember me preference
 */
export function saveRememberMe(remember: boolean): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(REMEMBER_ME_KEY, JSON.stringify(remember));
  }
}

/**
 * Get remember me preference
 */
export function getRememberMe(): boolean {
  if (typeof window !== 'undefined') {
    const value = localStorage.getItem(REMEMBER_ME_KEY);
    return value ? JSON.parse(value) : false;
  }
  return false;
}

/**
 * Save email
 */
export function saveEmail(email: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(SAVED_EMAIL_KEY, email);
  }
}

/**
 * Get saved email
 */
export function getSavedEmail(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(SAVED_EMAIL_KEY);
  }
  return null;
}

/**
 * Clear saved email
 */
export function clearSavedEmail(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(SAVED_EMAIL_KEY);
  }
}


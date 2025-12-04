/**
 * Utilities for form validation
 */

// Regex to validate email
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// Regex to validate name (only letters, spaces, accents and some special characters)
const NAME_REGEX = /^[a-zA-ZÀ-ÿ\s\-'\.]{2,50}$/;

/**
 * Validates email using robust regex
 */
export function validateEmail(value: string | null | undefined): string | null {
  if (!value || value.trim().length === 0) {
    return 'El email es requerido';
  }
  if (!EMAIL_REGEX.test(value.trim())) {
    return 'Ingresa un email válido';
  }
  return null;
}

/**
 * Validates name
 */
export function validateName(value: string | null | undefined): string | null {
  if (!value || value.trim().length === 0) {
    return 'El nombre es requerido';
  }
  const trimmedValue = value.trim();
  if (trimmedValue.length < 2) {
    return 'El nombre debe tener al menos 2 caracteres';
  }
  if (trimmedValue.length > 50) {
    return 'El nombre no puede exceder 50 caracteres';
  }
  if (!NAME_REGEX.test(trimmedValue)) {
    return 'El nombre solo puede contener letras, espacios y algunos caracteres especiales';
  }
  return null;
}

/**
 * Validates password
 */
export function validatePassword(
  value: string | null | undefined,
  isRegister: boolean = false
): string | null {
  if (!value || value.length === 0) {
    return 'La contraseña es requerida';
  }
  if (value.length < 6) {
    return 'La contraseña debe tener al menos 6 caracteres';
  }
  if (isRegister && value.length < 8) {
    return 'La contraseña debe tener al menos 8 caracteres';
  }
  return null;
}


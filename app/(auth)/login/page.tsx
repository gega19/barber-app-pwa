'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store/auth-store';
import { useAuth } from '@/lib/hooks/useAuth';
import { validateEmail, validateName, validatePassword } from '@/lib/utils/validators';
import { saveRememberMe, getRememberMe, saveEmail, getSavedEmail, clearSavedEmail } from '@/lib/utils/storage';
import { AuthHeader } from '@/components/auth/AuthHeader';
import { AuthFormCard } from '@/components/auth/AuthFormCard';
import { AppTextField } from '@/components/common/AppTextField';
import { PasswordField } from '@/components/auth/PasswordField';
import { AppButton } from '@/components/common/AppButton';
import { RememberMeCheckbox } from '@/components/auth/RememberMeCheckbox';
import { TermsCheckbox } from '@/components/auth/TermsCheckbox';
import { Mail, User, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  
  // Form errors
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const { login, register, loading, error } = useAuth();
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  // Redirect if already authenticated (but only if we have a valid token)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hasToken = !!localStorage.getItem('auth_token');
      if (isAuthenticated && hasToken) {
        // Small delay to prevent race conditions
        const timer = setTimeout(() => {
          router.replace('/home');
        }, 100);
        return () => clearTimeout(timer);
      }
    }
  }, [isAuthenticated, router]);

  // Load saved credentials on mount
  useEffect(() => {
    const savedRememberMe = getRememberMe();
    const savedEmail = getSavedEmail();
    
    setRememberMe(savedRememberMe);
    if (savedRememberMe && savedEmail) {
      setEmail(savedEmail);
    }
  }, []);

  // Show API errors (no auto-clear - let user see the error until they try again or modify fields)
  useEffect(() => {
    if (error) {
      setFormError(error);
    } else {
      // Only clear if error is explicitly cleared from useAuth
      setFormError(null);
    }
  }, [error]);

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setName('');
    setPassword('');
    if (!rememberMe) {
      setEmail('');
    }
    setAcceptTerms(false);
    setNameError(null);
    setEmailError(null);
    setPasswordError(null);
    setFormError(null);
  };

  const validateForm = (): boolean => {
    let isValid = true;

    // Validate name (only in register)
    if (!isLogin) {
      const nameValidation = validateName(name);
      setNameError(nameValidation);
      if (nameValidation) isValid = false;
    }

    // Validate email
    const emailValidation = validateEmail(email);
    setEmailError(emailValidation);
    if (emailValidation) isValid = false;

    // Validate password
    const passwordValidation = validatePassword(password, !isLogin);
    setPasswordError(passwordValidation);
    if (passwordValidation) isValid = false;

    // Validate terms (only in register)
    if (!isLogin && !acceptTerms) {
      setFormError('Debes aceptar los Términos y Condiciones.');
      isValid = false;
    }

    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFormError(null);

    if (!validateForm()) {
      // Prevent form submission if validation fails
      return;
    }

    // Save email if "Remember me" is enabled
    if (rememberMe) {
      saveEmail(email);
      saveRememberMe(true);
    } else {
      saveRememberMe(false);
      clearSavedEmail();
    }

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(name, email, password);
      }
    } catch (err) {
      // Silently handle - errors are already managed by useAuth hook
      // This prevents Next.js from showing error overlay for expected errors (401, 403)
    }
  };

  const handleNameChange = (value: string) => {
    setName(value);
    if (nameError) setNameError(null);
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (emailError) setEmailError(null);
    if (formError) setFormError(null); // Clear form error when user starts typing
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (passwordError) setPasswordError(null);
    if (formError) setFormError(null); // Clear form error when user starts typing
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit(e as any);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background-card-dark via-background-card to-background-dark flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <AuthHeader />
        
        <div className="mt-8">
          <AuthFormCard>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title with animation */}
              <div className="text-center">
                <h2
                  key={isLogin ? 'login' : 'register'}
                  className="text-2xl font-semibold text-text-primary"
                >
                  {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
                </h2>
              </div>

              {/* Error message */}
              {formError && (
                <div className="bg-error/20 border border-error text-error px-4 py-3 rounded-lg text-sm">
                  {formError}
                </div>
              )}

              {/* Name field (only in register) with animation */}
              <div
                className={cn(
                  'transition-all duration-300 ease-in-out overflow-hidden',
                  isLogin ? 'max-h-0 opacity-0' : 'max-h-32 opacity-100'
                )}
              >
                {!isLogin && (
                  <AppTextField
                    label="Nombre"
                    hint="Tu nombre completo"
                    value={name}
                    onChange={handleNameChange}
                    error={nameError || undefined}
                    prefixIcon={<User size={20} />}
                    autoComplete="name"
                    onKeyDown={handleKeyDown}
                  />
                )}
              </div>

              {/* Email field */}
              <AppTextField
                label="Email"
                hint="tu@email.com"
                value={email}
                onChange={handleEmailChange}
                error={emailError || undefined}
                type="email"
                prefixIcon={<Mail size={20} />}
                autoComplete="email"
                onKeyDown={handleKeyDown}
              />

              {/* Password field */}
              <PasswordField
                label="Contraseña"
                value={password}
                onChange={handlePasswordChange}
                error={passwordError || undefined}
                onKeyDown={handleKeyDown}
              />

              {/* Remember me / Terms block with animation */}
              <div
                className={cn(
                  'transition-all duration-300 ease-in-out overflow-hidden',
                  isLogin ? 'max-h-20 opacity-100' : 'max-h-32 opacity-100'
                )}
              >
                {isLogin ? (
                  <RememberMeCheckbox
                    value={rememberMe}
                    onChanged={setRememberMe}
                  />
                ) : (
                  <TermsCheckbox
                    value={acceptTerms}
                    onChanged={setAcceptTerms}
                  />
                )}
              </div>

              {/* Submit button */}
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleSubmit(e as any);
                }}
                disabled={loading}
                className="w-full px-6 py-3 rounded-lg font-semibold text-base bg-primary-gold text-text-dark hover:bg-primary-gold/90 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <span>{isLogin ? 'Entrar' : 'Registrarse'}</span>
                )}
              </button>

              {/* Toggle between login and register */}
              <div className="text-center">
                <button
                  type="button"
                  onClick={toggleAuthMode}
                  className="text-text-secondary hover:text-primary-gold transition-colors text-sm"
                >
                  {isLogin
                    ? '¿No tienes cuenta? Regístrate'
                    : '¿Ya tienes cuenta? Inicia sesión'}
                </button>
              </div>
            </form>
          </AuthFormCard>
        </div>
      </div>
    </div>
  );
}

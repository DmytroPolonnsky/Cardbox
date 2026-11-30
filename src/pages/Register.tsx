import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useAuthForms } from '@/hooks/useAuthForms.ts';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Button } from '@/components/ui/Button.tsx';
import { Input } from '@/components/ui/Input.tsx';
import { Link } from 'react-router-dom';

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const {
    registerField,
    registerErrors,
    loading,
    onRegister,
    registerAuthError,
  } = useAuthForms();
  const { displayName, email, password, confirmPassword } = registerErrors;

  return (
    <div className="flex items-end sm:items-center justify-center w-screen h-screen">
      <div className="w-full max-w-md rounded-t-2xl sm:rounded-2xl border border-border bg-surface p-6 shadow-card-rest sm:p-8 text-center">
        <div className="flex items-center justify-between mb-6 px-4">
          <h1 className="text-2xl font-semibold text-text">Create your account</h1>
          <ThemeToggle />
        </div>
        <form noValidate onSubmit={onRegister} className="space-y-4">
          <div>
            <Input
              type="text"
              placeholder="Name"
              error={displayName?.message}
              {...registerField('displayName')}
            />
            {displayName && <span className="text-red-500 text-sm">{displayName.message}</span>}
          </div>

          <div>
            <Input
              type="email"
              placeholder="Email"
              error={email?.message}
              {...registerField('email')}
            />
            {registerErrors.email && <span className="text-red-500">{email?.message}</span>}
          </div>

          <div>
            <div className="relative">
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                error={password?.message}
                {...registerField('password')}
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-text"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {password && <span className="text-red-500">{password.message}</span>}
          </div>

          <div>
            <div className="relative">
              <Input
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Confirm password"
                error={confirmPassword?.message}
                {...registerField('confirmPassword')}
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-text"
                aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {confirmPassword && <span className="text-red-500">{confirmPassword.message}</span>}
          </div>

          {registerAuthError && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500">
              {registerAuthError}
            </div>
          )}

          <Button type="submit" disabled={loading}>
            Create account
          </Button>
        </form>
        <p className="mt-5 text-center text-sm text-muted">
          {'Already have an account? '}
          <Link
            to="/login"
            className="font-semibold text-primary transition-colors duration-150 hover:text-primary-hover"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

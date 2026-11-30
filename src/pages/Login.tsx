import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuthForms } from '@/hooks/useAuthForms.ts';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Button } from '@/components/ui/Button.tsx';
import { Input } from '@/components/ui/Input.tsx';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const { loginField, loginErrors, loading, onLogin, loginAuthError } =
    useAuthForms();
  const { email, password } = loginErrors;

  return (
    <div className="flex items-end sm:items-center justify-center w-screen h-screen">
      <div className="w-full max-w-md rounded-t-2xl sm:rounded-2xl border border-border bg-surface p-6 shadow-card-rest sm:p-8 text-center">
        <div className="flex items-center justify-between mb-6 px-4">
          <h1 className="text-2xl font-semibold text-text">Welcome Back</h1>
          <ThemeToggle />
        </div>
        <form noValidate onSubmit={onLogin} className="space-y-4">
          <div>
            <Input
              type="email"
              placeholder="Email"
              error={email?.message}
              {...loginField('email')}
            />
            {email && <span className="text-red-500">{email.message}</span>}
          </div>

          <div>
            <div className="relative">
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                error={password?.message}
                {...loginField('password')}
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
          {loginAuthError && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-500">
              {loginAuthError}
            </div>
          )}
          <Button type="submit" disabled={loading}>
            Log In
          </Button>
        </form>
        <p className="mt-5 text-center text-sm text-muted">
          {"Don't have an account? "}
          <Link
            to="/register"
            className="font-semibold text-primary transition-colors duration-150 hover:text-primary-hover"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}

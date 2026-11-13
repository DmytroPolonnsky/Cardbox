import { useAuth } from '@/hooks/useAuth.ts';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Button } from '@/components/ui/Button.tsx';
import { Input } from '@/components/ui/Input.tsx';

export default function Login() {
  const { loginField, loginErrors, loading, onLogin } = useAuth();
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
            <Input
              type="password"
              placeholder="Password"
              error={password?.message}
              {...loginField('password')}
            />
            {password && <span className="text-red-500">{password.message}</span>}
          </div>

          <Button type="submit" disabled={loading}>
            Log In
          </Button>
        </form>
        <p className="mt-5 text-center text-sm text-muted">
          Don't have an account?{' '}
          <span className="font-semibold text-primary transition-colors duration-150 hover:text-primary-hover">
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}

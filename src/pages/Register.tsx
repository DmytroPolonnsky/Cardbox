import { useAuth } from '@/hooks/useAuth.ts';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Button } from '@/components/ui/Button.tsx';
import { Input } from '@/components/ui/Input.tsx';

export default function Register() {
  const { registerField, registerErrors, loading, onRegister } = useAuth();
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
            <Input
              type="password"
              placeholder="Password"
              error={password?.message}
              {...registerField('password')}
            />
            {password && <span className="text-red-500">{password.message}</span>}
          </div>

          <div>
            <Input
              type="password"
              placeholder="Confirm password"
              error={confirmPassword?.message}
              {...registerField('confirmPassword')}
            />
            {confirmPassword && <span className="text-red-500">{confirmPassword.message}</span>}
          </div>

          <Button type="submit" disabled={loading}>
            Create account
          </Button>
        </form>
        <p className="mt-5 text-center text-sm text-muted">
          Already have an account?{' '}
          <span className="font-semibold text-primary transition-colors duration-150 hover:text-primary-hover">
            Sign in
          </span>
        </p>
      </div>
    </div>
  );
}

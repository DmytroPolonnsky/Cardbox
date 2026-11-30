import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { registerUser, loginUser } from '@/api/authApi.ts';
import { registerSchema, loginSchema } from '@/utils/authValidation.ts';
import { getAuthErrorMessage } from '@/utils/authErrors.ts';
import { useAuth } from '@/hooks/useAuth.ts';
import type { RegisterFormData, LoginFormData } from '@/utils/authValidation.ts';

// Navigation after a successful login/register is handled by GuestRoute,
// which redirects as soon as the auth state contains a user.
export const useAuthForms = () => {
  const [loading, setLoading] = useState(false);
  const [loginAuthError, setLoginAuthError] = useState('');
  const [registerAuthError, setRegisterAuthError] = useState('');
  const { refreshUser } = useAuth();

  // REGISTER FORM
  const {
    register: registerField,
    handleSubmit: handleRegisterSubmit,
    formState: { errors: registerErrors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onRegister = handleRegisterSubmit(async (data) => {
    const { displayName, email, password } = data;

    try {
      setLoading(true);
      setRegisterAuthError('');
      await registerUser(displayName, email, password);
      // displayName is set after the account is created — re-render consumers
      refreshUser();
    } catch (error) {
      setRegisterAuthError(getAuthErrorMessage(error, 'Registration failed. Please try again.'));
    } finally {
      setLoading(false);
    }
  });

  // LOGIN FORM
  const {
    register: loginField,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onLogin = handleLoginSubmit(async (data) => {
    const { email, password } = data;

    try {
      setLoading(true);
      setLoginAuthError('');
      await loginUser(email, password);
    } catch (error) {
      setLoginAuthError(getAuthErrorMessage(error, 'Invalid email or password.'));
    } finally {
      setLoading(false);
    }
  });

  // Wrap react-hook-form's register() so typing also clears the server error,
  // without replacing RHF's own onChange handler.
  const registerFieldWithClear: typeof registerField = (name, options) => {
    const field = registerField(name, options);
    return {
      ...field,
      onChange: (e) => {
        setRegisterAuthError('');
        return field.onChange(e);
      },
    };
  };

  const loginFieldWithClear: typeof loginField = (name, options) => {
    const field = loginField(name, options);
    return {
      ...field,
      onChange: (e) => {
        setLoginAuthError('');
        return field.onChange(e);
      },
    };
  };

  return {
    registerField: registerFieldWithClear,
    loginField: loginFieldWithClear,
    registerErrors,
    loginErrors,
    loading,
    onRegister,
    onLogin,
    registerAuthError,
    loginAuthError,
  };
};

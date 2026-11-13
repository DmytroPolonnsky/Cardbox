import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { registerUser, loginUser } from '@/api/authApi.ts';
import { registerSchema, loginSchema } from '@/utils/authValidation.ts';
import type { RegisterFormData, LoginFormData } from '@/utils/authValidation.ts';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);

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
      await registerUser(displayName, email, password);
    } catch (error) {
      console.error(error);
      throw error;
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
      await loginUser(email, password);
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      setLoading(false);
    }
  });

  return {
    registerField,
    loginField,
    registerErrors,
    loginErrors,
    loading,
    onRegister,
    onLogin,
  };
};

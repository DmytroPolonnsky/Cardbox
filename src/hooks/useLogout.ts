import { useNavigate } from 'react-router-dom';
import { logoutUser } from '@/api/authApi.ts';

export const useLogout = () => {
  const navigate = useNavigate();

  return async () => {
    try {
      await logoutUser();
      navigate('/login', { replace: true });
    } catch (error) {
      console.error(error);
    }
  };
};

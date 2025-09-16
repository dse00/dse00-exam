import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useSession } from 'next-auth/react';

import { QUERY_KEYS } from '@/constants';
import services from '@/services';

export const useUser = () => {
  const queryClient = useQueryClient();
  const { data: session, status } = useSession();

  // For now, we'll disable the backend queries since we don't have email/password authentication
  // and the Google OAuth user data is sufficient
  const userData = session?.user ? {
    id: session.user.id || '',
    name: session.user.name || '',
    email: session.user.email || '',
    image: session.user.image || ''
  } : null;

  const {
    data: userRank,
  } = useQuery({
    queryKey: [QUERY_KEYS.USER_RANK],
    queryFn: () => {
      // If you need to integrate with your existing backend later,
      // you can create a token from the session and use it here
      return null;
    },
    enabled: false, // Disabled for now since we don't store user data in backend
  });

  const invalidateUserQuery = () => {
    queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.USER_PROFILE] });
  };

  const isLoading = status === 'loading';
  const isError = status === 'unauthenticated';

  return {
    userData,
    userRank,
    isError,
    invalidateUserQuery,
    token: null, // No token needed for NextAuth
    isLoading,
    session,
    isAuthenticated: status === 'authenticated'
  };
};

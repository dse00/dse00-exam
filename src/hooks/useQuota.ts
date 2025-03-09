import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Cookies from 'js-cookie';

import { QUERY_KEYS } from '@/constants';
import services from '@/services';

export const useQuota = (topic: string, day?: number) => {
  const queryClient = useQueryClient();

  const token = Cookies.get('token');

  const {
    data: quotaData,
    isError,
    isLoading,
  } = useQuery({
    queryKey: [QUERY_KEYS.QUOTA, topic],
    queryFn: () => {
      return services.getQuotaData(token as string, topic, day);
    },
    enabled: !!token && !!topic,
  });

  const { mutate: putQuota } = useMutation({
    mutationFn: (topic: string) => {
      return services.putQuota({
        token: token as string,
        topic,
      });
    },
    onSuccess: () => {
      invalidateQuery();
    },
  });

  const invalidateQuery = () => {
    queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.QUOTA] });
  };

  return { quotaData, isError, putQuota, isLoading };
};

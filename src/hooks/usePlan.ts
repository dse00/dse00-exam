import { useQuery } from '@tanstack/react-query';

import { QUERY_KEYS } from '@/constants';
import services from '@/services';

export default () => {
  const { data: planData } = useQuery({
    queryKey: [QUERY_KEYS.PLAN],
    queryFn: services.getPlans,
  });

  return {
    planData,
  };
};

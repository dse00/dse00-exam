'use server';
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { ReactNode } from 'react';

import { CMS_QUERY_KEYS, QUERY_KEYS } from '@/constants';
import services from '@/services';
import cmsServices from '@/services/cms';

export default async ({ children }: { children: ReactNode }) => {
  const queryClient = new QueryClient();

  await Promise.all([
    queryClient.prefetchQuery({
      queryKey: [CMS_QUERY_KEYS.CMS_SETTINGS],
      queryFn: cmsServices.getSettings,
    }),
    queryClient.prefetchQuery({
      queryKey: [QUERY_KEYS.THRESHOLD],
      queryFn: services.getDifficultyThreshold,
    }),
    queryClient.prefetchQuery({
      queryKey: [QUERY_KEYS.PAPER_NAME_MAPPING],
      queryFn: services.getPaperNameMapping,
    }),
    queryClient.prefetchQuery({
      queryKey: [QUERY_KEYS.ONLINE_USER_COUNT],
      queryFn: services.getOnlineUsers,
    }),
  ]);

  return <HydrationBoundary state={dehydrate(queryClient)}>{children}</HydrationBoundary>;
};

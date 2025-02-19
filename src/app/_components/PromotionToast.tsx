'use client';
import { useEffect } from 'react';

import { useMyToast, useSubscription } from '@/hooks';

export default () => {
  const { promotionToast } = useMyToast();

  const { isActiveSubscription, isFetching } = useSubscription();

  useEffect(() => {
    if (isActiveSubscription || isFetching) return;
    promotionToast();
  }, [isFetching, isActiveSubscription]);

  return <></>;
};

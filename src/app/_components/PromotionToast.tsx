'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { useMyToast, useSubscription } from '@/hooks';

export default () => {
  const { promotionToast } = useMyToast();

  const { isActiveSubscription, isFetching } = useSubscription();

  const [isShow, setIsShow] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    if (isShow) return;

    if (isActiveSubscription || isFetching) return;

    if (['components', 'admin'].some(k => pathname.includes(k))) return;

    promotionToast();

    setIsShow(true);
  }, [isFetching, isActiveSubscription, pathname, promotionToast, isShow]);

  return <></>;
};

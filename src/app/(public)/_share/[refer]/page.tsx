'use client';

import Cookies from 'js-cookie';
import { useParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { useMyToast, useUser } from '@/hooks';
import services from '@/services';

export default () => {
  const params = useParams();

  const referer = params.refer as string;
  const { errorToast, successToast } = useMyToast();
  const { userData, isLoading } = useUser();
  const router = useRouter();

  const checkReferer = async (referer: string) => {
    const res = await services.checkReferer(referer);
    if (res) {
      successToast('已加入邀請碼');
      Cookies.set('referer', JSON.stringify(res), { expires: 30 });
    } else {
      errorToast('邀請碼無效');
      Cookies.remove('referer');
    }
    router.push('/membership');
  };
  useEffect(() => {
    if (isLoading) return;
    if (userData && userData.user === referer) {
      errorToast('不能邀請自己');
      router.push('/membership');

      return;
    }

    checkReferer(referer);
  }, [referer, isLoading, userData]);

  return '';
};

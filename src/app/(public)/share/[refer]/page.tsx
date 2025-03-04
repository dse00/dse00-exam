'use client';

import Cookies from 'js-cookie';
import { useParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { useMyToast } from '@/hooks';
import services from '@/services';

export default () => {
  const params = useParams();

  const referer = params.refer as string;
  const { errorToast, successToast } = useMyToast();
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
    checkReferer(referer);
  }, [referer]);

  return '';
};

import Cookies from 'js-cookie';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { useUserAnswer } from '@/hooks';

export const useGuide = () => {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);
  const { userAnswersData } = useUserAnswer();
  const params = useParams().subject;

  const router = useRouter();
  const toCancel = () => {
    setOpen(false);
    setShow(true);
    Cookies.set('guide', 'true', { expires: 1 });
  };

  const toGo = () => {
    toCancel();
    router.push('/guide');
    Cookies.set('guide', 'true', { expires: 365 });
  };

  const hasRead = Cookies.get('guide');

  const hasAnswered = !!userAnswersData?.length;

  const inShowPage = !!params;

  const shouldShow = !hasAnswered && !hasRead && !show && inShowPage;

  useEffect(() => {
    if (shouldShow) {
      setOpen(true);
    }
  }, [shouldShow]);

  return {
    open,
    setOpen,
    toGo,
    toCancel,
  };
};

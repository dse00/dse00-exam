import Cookies from 'js-cookie';
import { useParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { useUserAnswer } from '@/hooks';
import { useAppStore } from '@/store';

export const useGuide = () => {
  const { userAnswersData } = useUserAnswer();

  const { showUserGuide, setShowUserGuide } = useAppStore();
  const params = useParams().subject;

  const router = useRouter();
  const toCancel = () => {
    setShowUserGuide(false);
    Cookies.set('guide', 'true', { expires: 1 });
  };

  const toGo = () => {
    toCancel();
    router.push('/guide');
    Cookies.set('guide', 'true', { expires: 365 });
  };

  const setOpen = (open: boolean) => {
    if (!open) toCancel();
    setShowUserGuide(open);
  };
  const hasRead = Cookies.get('guide');

  const hasAnswered = !!userAnswersData?.length;

  const inShowPage = !!params;

  const shouldShow = !hasAnswered && !hasRead && inShowPage;

  useEffect(() => {
    if (shouldShow) {
      setShowUserGuide(true);
    }
  }, [shouldShow]);

  return {
    open: showUserGuide,
    setOpen,
    toGo,
    toCancel,
  };
};

'use client';
import { Clipboard } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { useUserAnswer } from '@/hooks';
import { useAppStore } from '@/store';

export default () => {
  const { userAnswersData } = useUserAnswer();
  const router = useRouter();
  const { setScoreChartDialogOpen } = useAppStore();

  if (!userAnswersData) return null;

  return <Clipboard color='#fff' onClick={() => setScoreChartDialogOpen(true)} />;
};

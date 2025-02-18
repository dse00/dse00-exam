'use client';
import { Clipboard } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { Badge } from '@/components/ui/badge';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import { useUserAnswer } from '@/hooks';

import { ScoreDailyChart } from '../(private)/user/score-sheet/_components/ScoreDailyChart';
import { AddOilSlogan } from './AddOilSlogan';
export default () => {
  const { userAnswersData } = useUserAnswer();
  const router = useRouter();

  if (!userAnswersData) return null;

  return (
    <HoverCard openDelay={100} closeDelay={100}>
      <HoverCardTrigger>
        <Clipboard color='#fff' />
      </HoverCardTrigger>
      <HoverCardContent className='p-0' onClick={() => router.push('/user/score-sheet')}>
        <div className='p-2 text-sm flex justify-between gap-2'>
          <Badge variant={'secondary'}>
            <AddOilSlogan />
          </Badge>
          <Badge>已完成 {userAnswersData?.length} 題</Badge>
        </div>
        {<ScoreDailyChart answersData={userAnswersData} simpleMode />}
      </HoverCardContent>
    </HoverCard>
  );
};

'use client';
import Cookies from 'js-cookie';
import { Angry, CheckCircle, Crosshair, Smile } from 'lucide-react';
import moment from 'moment';
import { usePathname, useRouter } from 'next/navigation';
import { ReactNode, useEffect } from 'react';

import { AddOilSlogan } from '@/app/_components/AddOilSlogan';
import { ScoreDailyChart } from '@/app/(private)/user/score-sheet/_components/ScoreDailyChart';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useUser, useUserAnswer } from '@/hooks';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/store';

import { Badge } from './ui/badge';
import { Button } from './ui/button';

export default () => {
  const {
    open,
    setOpen,
    toIKnow,
    toDoTodayTarget,
    userAnswersData,
    toRedoWrongQuestions,
    todayTargetCount,
    todayRedoCount,
    isTodayRedoDone,
    isTodayTargetDone,
  } = useTodayTask();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <div className='flex gap-4'>
          <Badge>已完成 {userAnswersData?.length} 題</Badge>

          <Badge variant={'secondary'}>
            <AddOilSlogan />
          </Badge>
        </div>
        {userAnswersData?.length ? (
          <ScoreDailyChart answersData={userAnswersData ?? []} simpleMode />
        ) : (
          <p className='py-6 text-center'>趕快操題去生成你的記錄表</p>
        )}
        <DialogHeader>
          <DialogTitle className='flex items-center gap-4'>
            <Crosshair />
            今天任務
          </DialogTitle>
        </DialogHeader>

        <div className='grid gap-4'>
          <TaskItem action={toDoTodayTarget} done={isTodayTargetDone}>
            <div className='flex justify-between w-full'>
              <span>操練 10 條題目</span>
              <span className='text-green-500 flex items-center gap-2'>
                <CheckCircle /> {todayTargetCount} 題
              </span>
            </div>
          </TaskItem>
          <TaskItem action={toRedoWrongQuestions} done={isTodayRedoDone}>
            <div className='flex justify-between w-full'>
              <span> 重做 3 條錯的題目</span>
              <span className='text-green-500 flex items-center gap-2'>
                <CheckCircle /> {todayRedoCount} 題
              </span>
            </div>
          </TaskItem>
        </div>

        <DialogFooter>
          <Button onClick={toIKnow}>
            我知道了
            <Smile />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

const TaskItem = ({ children, action, done }: { children: ReactNode; action: () => void; done: boolean }) => (
  <DialogDescription
    asChild
    className={cn('flex items-center gap-4 text-lg bg-slate-50 p-4 rounded shadow text-slate-600 cursor-pointer', {
      'bg-green-500 text-white': done,
    })}
    onClick={() => !done && action()}
  >
    <div>
      {done ? <Smile /> : <Angry />}
      {children}
    </div>
  </DialogDescription>
);

const useTodayTask = () => {
  const { userData } = useUser();
  const router = useRouter();
  const { userAnswersData } = useUserAnswer();
  const { scoreChartDialogOpen: open, setScoreChartDialogOpen, showUserGuide } = useAppStore();
  const pathname = usePathname();

  const setOpen = (open: boolean) => {
    if (!open) toIKnow();
    setScoreChartDialogOpen(open);
  };
  useEffect(() => {
    if (
      userData &&
      !Cookies.get('todayTask') &&
      !showUserGuide &&
      !['components', 'cms'].some(w => pathname.includes(w))
    ) {
      setOpen(true);
    }
  }, [userData, showUserGuide]);

  const toIKnow = () => {
    Cookies.set('todayTask', 'true', { expires: 1 });
    setScoreChartDialogOpen(false);
  };

  const toDoTodayTarget = () => {
    router.push('/maths');
    setOpen(false);
  };

  const isToday = (date: string) => moment(date).isSame(moment(), 'day');

  const toRedoWrongQuestions = () => {
    const allWrongQuestionsString = userAnswersData
      ?.filter(
        a =>
          !a.correct &&
          !isToday(a.createdAt) &&
          !userAnswersData.find(b => b.question._id === a.question._id && b.correct)
      ) // answer is wrong && no second correct answer
      .slice(0, 3)
      .map(a => a.question._id)
      .join('/');

    router.push(`/self/` + allWrongQuestionsString + '?redo=true');

    setOpen(false);
  };
  const todayRedoCount = userAnswersData?.filter(a => a.isRetry && isToday(a.createdAt)).length ?? 0;
  const isTodayRedoDone = todayRedoCount >= 3;

  const todayTarget = userAnswersData?.filter(a => isToday(a.createdAt) && !a.isRetry);
  const todayTargetCount = todayTarget?.length ?? 0;
  const isTodayTargetDone = todayTargetCount >= 10;

  return {
    open,
    setOpen,
    toIKnow,
    toDoTodayTarget,
    userAnswersData,
    toRedoWrongQuestions,
    todayTarget,
    todayRedoCount,
    todayTargetCount,
    isTodayTargetDone,
    isTodayRedoDone,
  };
};

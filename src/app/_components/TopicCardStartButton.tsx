'use client';
import { Pencil } from 'lucide-react';
import { useParams } from 'next/navigation';
import * as R from 'ramda';

import { Button } from '@/components/ui/button';
import { useUserAnswer } from '@/hooks';
import { useThreshold } from '@/hooks/useThreshold';
import { getDifficulty } from '@/lib/getDifficulty';
import { getExlicitAnswer } from '@/lib/utils';
import { PaperType } from '@/types/question';

export default ({ exam, isFeatured, mode }: { exam: PaperType; isFeatured?: boolean; mode?: string }) => {
  const { userAnswersData } = useUserAnswer();
  const { thresholdData } = useThreshold();

  const subject = useParams().subject as string;

  if (!thresholdData || !subject) return [];

  const getAnswersOfTopic = () => {
    let res = userAnswersData?.filter(({ question }) => question.subject === subject) || [];

    if (mode === 'difficulty') {
      res = res.filter(
        ({ question }) =>
          getDifficulty(thresholdData, subject, question.correctPercentage).replace(' ', '') ===
          exam.topic.toLowerCase()
      );
    }
    if (mode === 'topic') {
      res = res.filter(({ question: { topic } }) => topic === exam.topic);
    }

    return getExlicitAnswer(res) ?? [];
  };

  const answersOfTopic = getAnswersOfTopic();

  const finishPercentage = Math.ceil((answersOfTopic.length / exam.numberOfquestions) * 100);

  if (R.isNotEmpty(answersOfTopic)) {
    return (
      <Button asChild variant={'secondary'} className='relative overflow-hidden'>
        <div className='flex justify-center items-center gap-2 transition-all'>
          <div
            className='absolute h-full bg-lime-400 w-full left-0'
            style={{
              width: `${finishPercentage}%`,
            }}
          />
          <Pencil className='z-10' />
          <span className='z-10'>{finishPercentage} %</span>
          <span className='w-0 overflow-hidden group-hover:w-8 transition-all z-10'>繼續</span>
        </div>
      </Button>
    );
  }

  return (
    <Button asChild variant={isFeatured ? 'secondary' : 'default'}>
      <span className='flex gap-2 items-center'>
        <Pencil />
        <span>開始</span>
      </span>
    </Button>
  );
};

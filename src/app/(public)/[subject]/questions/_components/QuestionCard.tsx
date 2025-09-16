'use client';
import { FC } from 'react';

import AdSense from '@/components/AdSense';
import QuestionImage from '@/components/QuestionImage';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useThreshold } from '@/hooks/useThreshold';
import { getDifficulty } from '@/lib/getDifficulty';
import { useAppStore } from '@/store';
import { QuestionType } from '@/types/question';

import AnswerDiscussion from './AnswerDiscussion';

interface props {
  question: QuestionType;
  questionNo: number;
  showAnswer?: boolean;
  redo?: boolean;
  showThisPage?: boolean;
}

const QuestionCard: FC<props> = ({ question, questionNo, showAnswer, redo, showThisPage }) => {
  const { language } = useAppStore();
  const { thresholdData } = useThreshold();

  if (!language || !thresholdData) return null;

  const questionDifficulty = getDifficulty(thresholdData, question.subject, question.correctPercentage);

  return (
    <>
      <Card className='border-none flex gap-10'>
        <CardHeader className='p-0 pt-2'>
          <CardTitle className='flex justify-between items-start font-normal'>
            <span>{questionNo}.</span>
          </CardTitle>
          {/* <CardDescription className={getDifficultyStyle(questionDifficulty)}>{questionDifficulty}</CardDescription> */}
        </CardHeader>
        <div>
          <CardContent className='px-0'>
            <QuestionImage question={question} language={language} />
          </CardContent>
          <CardFooter className='px-0'>
            <AnswerDiscussion question={question} index={questionNo} showAnswer={showAnswer} redo={redo} />
          </CardFooter>
        </div>
      </Card>
      {(questionNo + 2) % 4 === 0 && <AdSense />}
    </>
  );
};

export default QuestionCard;

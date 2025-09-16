'use server';

import { ReactNode } from 'react';

import ClientPaperName from '@/app/_components/ClientPaperName';
import { QuestionType } from '@/types/question';

import PaginationSession from './PaginationSession';
import QuestionCard from './QuestionCard';
type Props = {
  questions: QuestionType[];
  totalPage: number;
  currentPage?: number;
  header: string;
  showAnswer?: boolean;
  redo?: boolean;
  actionButton?: ReactNode;
};

export default async ({ questions, totalPage, currentPage = 1, header, showAnswer, redo, actionButton }: Props) => {
  const canReadPageLimit = Math.ceil(totalPage / 4.5);
  const showThisPage = currentPage <= canReadPageLimit;

  return (
    <div className='grid gap-6 '>
      <ClientPaperName nameKey={header} />

      <div className='grid gap-10 relative'>
        {questions?.map((question: QuestionType, index: number) => (
          <QuestionCard
            key={question._id}
            question={question}
            questionNo={((currentPage || 1) - 1) * 10 + index + 1}
            showAnswer={showAnswer}
            redo={redo}
            showThisPage={showThisPage}
          />
        ))}
      </div>
      {totalPage && currentPage && <PaginationSession numPages={totalPage} page={currentPage} />}
    </div>
  );
};

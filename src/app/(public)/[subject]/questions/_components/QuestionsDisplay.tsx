'use server';

import { Sparkle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { ReactNode } from 'react';

import { ProblemListSidebar } from '@/app/_components/ProblemListSidebar';
import { Button } from '@/components/ui/button';
import { QuestionType } from '@/types/question';

import CreateExerciseButton from '../../exercise/_components/CreateExerciseButton';
import ExportExamPdfButton from './ExportExamPdfButton';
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
  const canReadPageLimit = Math.ceil(totalPage / 3);
  const showThisPage = currentPage <= canReadPageLimit;

  console.log('totalPage', totalPage);

  return (
    <div className='grid gap-6 '>
      <div className='flex sm:items-center sm:gap-10 gap-2 flex-col items-start sm:flex-row relative'>
        <Image
          src='/owl.png'
          alt='Owl'
          width={100}
          height={100}
          className='absolute sm:top-[16px] top-[72px] sm:right-6 right-[-5px] sm:w-[100px] w-20 hover:translate-y-[-20px] transition-transform'
        />

        <ProblemListSidebar questions={questions} header={header} currentPage={currentPage} />
        <div className='flex gap-4'>
          <ExportExamPdfButton questions={questions} />
          <CreateExerciseButton questions={questions} />
          <Link href={'/ai'}>
            <Button className='bg-gradient-to-r from-cyan-500 to-blue-500 gap-0 group'>
              <Sparkle />
              <span className='w-0 overflow-hidden group-hover:w-28 transition-all'>製作 AI 筆記</span>
            </Button>
          </Link>
          {actionButton}
        </div>
      </div>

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

'use client';

import { useUserAnswer } from '@/hooks';
import { QuestionType } from '@/types/question';
import { UserAnswerType } from '@/types/userAnswer';

import { RecordTable } from './_component/RecordTable';

const UserNotebookPage = () => {
  const { userAnswersData } = useUserAnswer();

  if (!userAnswersData) return null;

  const explicitData = Object.groupBy(userAnswersData, ans => ans.question._id);

  const exlicitAnswer = Object.entries(explicitData).map(([questionId, answers]) => answers?.[0]) as UserAnswerType[];

  return (
    <div className='grid gap-10'>
      <RecordTable
        data={exlicitAnswer.map(ans => ({
          ...(ans.question as QuestionType),
          questionNo: ans.question.year + 'Q' + ans.question.questionNo,
          questionId: ans.question._id,
          correctPercentage: ans.question.correctPercentage,
          subject: ans.question.subject,
          ...ans,
        }))}
      />
    </div>
  );
};

export default UserNotebookPage;

import { NextPage } from 'next';

import services from '@/services';

import QuestionsDisplay from '../../[subject]/questions/_components/QuestionsDisplay';
import RedoButton from '../../[subject]/questions/_components/RedoButton';

type UserQuestionPageProps = {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<{ [key: string]: string }>;
};
const UserQuestionPage: NextPage<UserQuestionPageProps> = async ({ params, searchParams }) => {
  const questionIds = (await params).slug;

  const q = await searchParams;

  const questions = await services.getQuestionsByArray(questionIds);

  return (
    <div>
      <QuestionsDisplay
        questions={questions}
        header={`${q.redo ? '重做' : '查看'}${questionIds.length}題目`}
        showAnswer={false}
        redo={!!q.redo}
        actionButton={!q.redo && <RedoButton />}
      />
    </div>
  );
};

export default UserQuestionPage;

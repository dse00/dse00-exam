import { NextPage } from 'next';

import { encodeId } from '@/lib/utils';
import services from '@/services';

import QuestionsDisplay from '../../[subject]/questions/_components/QuestionsDisplay';
import RedoButton from '../../[subject]/questions/_components/RedoButton';

type UserQuestionPageProps = {
  params: Promise<{ encodeStr: string }>;
  searchParams: Promise<{ [key: string]: string }>;
};
const UserQuestionPage: NextPage<UserQuestionPageProps> = async ({ params }) => {
  const { questionIds, redo } = JSON.parse(atob(decodeURIComponent((await params).encodeStr)));

  const questionIdsArray = questionIds.split(',');

  const questions = await services.getQuestionsByArray(questionIdsArray);

  const redoLink = encodeId(questionIdsArray, true);

  return (
    <div>
      <QuestionsDisplay
        questions={questions}
        header={`${redo ? '重做' : '查看'}${questionIdsArray.length}題目`}
        showAnswer={false}
        redo={redo}
        actionButton={!redo && <RedoButton link={redoLink} />}
        totalPage={1}
      />
    </div>
  );
};

export default UserQuestionPage;

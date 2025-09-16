'use client';
import 'katex/dist/katex.min.css';

import { useReducer } from 'react';

import { QuestionType } from '@/types/question';

import { ActionType, AnswerDiscussionContext, answersOptions, reducer } from '../_service-layer/answer-discussion';
import AnswerButton from './AnswerButton';
import CorrectPercentageIndicator from './CorrectPercentageIndicator';

type props = {
  question: QuestionType;
  index: number;
  showAnswer?: boolean;
  redo?: boolean;
};

export const initialState = {
  showAns: false,
  showDiscussion: false,
  selectedAnswer: '',
  isSkep: false,
};

export const useAnswerDiscussion = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return {
    state,
    toggleAnswer: () => dispatch({ type: ActionType.TOGGLE_ANSWER }),
    toggleDiscussion: () => dispatch({ type: ActionType.TOGGLE_DISCUSSION }),
    setSelectedAnswer: (selectedAnswer: string) =>
      dispatch({ type: ActionType.SET_SELECTED_ANSWER, payload: selectedAnswer }),
    setIsSkip: (isSkep: boolean) => dispatch({ type: ActionType.SET_IS_SKIP, payload: isSkep }),
  };
};

export default ({ question, index, showAnswer, redo }: props) => {
  const { toggleAnswer, state, toggleDiscussion, setSelectedAnswer, setIsSkip } = useAnswerDiscussion();

  return (
    <AnswerDiscussionContext.Provider
      value={{
        toggleAnswer,
        toggleDiscussion,
        state,
        question,
        index,
        showAnswer,
        setSelectedAnswer,
        setIsSkip,
        redo,
      }}
    >
      <AnswerDiscussionView />
    </AnswerDiscussionContext.Provider>
  );
};

const AnswerDiscussionView = () => {
  return (
    <div className='grid gap-2 w-full'>
      <div className='grid'>
        <AnswerButtons />
      </div>
    </div>
  );
};

const AnswerButtons = () => {
  return (
    <div className='py-2'>
      <div className='flex flex-col gap-3 items-start'>
        <div className='flex gap-3 items-center bg-[#eee] p-2 rounded-3xl'>
          {answersOptions.map(answer => (
            <AnswerButton key={answer} answer={answer} />
          ))}
        </div>
        <CorrectPercentageIndicator />
      </div>
    </div>
  );
};

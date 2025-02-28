'use client';
import 'katex/dist/katex.min.css';

import { useReducer } from 'react';

import CustomAccordion from '@/components/CustomAccordion';
import { Badge } from '@/components/ui/badge';
import { QuestionType } from '@/types/question';

import {
  ActionType,
  AnswerDiscussionContext,
  answersOptions,
  ButtonControl,
  reducer,
  SkipButton,
  useAnswerDiscussionContext,
  useTimerControl,
} from '../_service-layer/answer-discussion';
import AnswerButton from './AnswerButton';
import CorrectPercentageIndicator from './CorrectPercentageIndicator';
import Discussion from './Discussion';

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
      <div className='flex gap-3'>
        <ButtonControl />
      </div>
      <div className='grid'>
        <AnswerButtons />
        <AIExplanation />
        <Discussion />
      </div>
    </div>
  );
};

const AnswerButtons = () => {
  return (
    <div className='py-2'>
      <div className='grid gap-3'>
        <div className='flex gap-3 items-center'>
          {answersOptions.map(answer => (
            <AnswerButton key={answer} answer={answer} />
          ))}
          <SkipButton />
        </div>
        <CorrectPercentageIndicator />
      </div>
    </div>
  );
};

const AIExplanation = () => {
  const { state, question } = useAnswerDiscussionContext();
  const { textIndex, content } = useTimerControl();

  return (
    <CustomAccordion show={state.showAns}>
      <div className='space-y-4 p-4 border border-dashed rounded sm:max-w-[700px] '>
        <Badge variant={'secondary'}>DSE00 盡力確保答案正確性， AI生成答案仍有錯誤可能。</Badge>
        {/* <Textarea
          defaultValue={question.explanation?.slice(0, textIndex)}
          className='sm:max-w-[600px] disabled:text-neutral-600 disabled:opacity-100 border-none shadow-none'
          style={{ fieldSizing: 'content' } as NewCSSProperties}
          disabled
        /> */}
        <div className='text-sm text-neutral-600'>{content}</div>
      </div>
    </CustomAccordion>
  );
};

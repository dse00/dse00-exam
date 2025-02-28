import 'katex/dist/katex.min.css';

import { Bot, Meh, MessageSquareMore, Sparkle } from 'lucide-react';
import { createContext, useContext, useEffect, useState } from 'react';
import Latex from 'react-latex-next';

import { Button } from '@/components/ui/button';
import { LanguageEnum } from '@/constants';
import { useSubscription } from '@/hooks';
import { useAppStore } from '@/store';
import { QuestionType } from '@/types/question';

//  Types
export type State = {
  showAns: boolean;
  showDiscussion?: boolean;
  selectedAnswer?: string;
  isSkep?: boolean;
};

export enum ActionType {
  TOGGLE_ANSWER = 'TOGGLE_ANSWER',
  TOGGLE_DISCUSSION = 'TOGGLE_DISCUSSION',
  SET_SELECTED_ANSWER = 'SET_SELECTED_ANSWER',
  SET_IS_SKIP = 'SET_IS_SKIP',
}

type Action =
  | { type: ActionType.TOGGLE_ANSWER }
  | { type: ActionType.TOGGLE_DISCUSSION }
  | { type: ActionType.SET_SELECTED_ANSWER; payload: string }
  | { type: ActionType.SET_IS_SKIP; payload: boolean };

export const answersOptions = ['A', 'B', 'C', 'D'];

// Encapsulated button logic
export const ButtonControl = () => {
  const { toggleAnswer, toggleDiscussion, state, question, showAnswer } = useAnswerDiscussionContext();

  const { isActiveSubscription } = useSubscription();
  const { setCallForSubscriptionDialogOpen } = useAppStore();

  useEffect(() => {
    if (showAnswer) {
      toggleAnswer();
    }
  }, [showAnswer, toggleAnswer]);

  const toToggleAnswer = () => {
    if (!isActiveSubscription) {
      setCallForSubscriptionDialogOpen(true);

      return;
    }
    toggleAnswer();
  };

  return (
    <>
      {/* <Button size='sm' variant={state.showAns ? 'outline' : 'default'} onClick={toggleAnswer} disabled={state.showAns}>
        <RectangleEllipsis />
        答案
      </Button> */}
      <Button size='sm' variant={state.showDiscussion ? 'outline' : 'default'} onClick={toggleDiscussion}>
        <MessageSquareMore />
        討論({question.comments?.length})
      </Button>
      {question.explanation && (
        <Button size='sm' variant={state.showAns ? 'outline' : 'default'} onClick={toToggleAnswer}>
          <Bot />
          AI 解答
          <Sparkle />
        </Button>
      )}
    </>
  );
};

export const SkipButton = () => {
  const { state, setIsSkip } = useAnswerDiscussionContext();
  const { isSkep, selectedAnswer } = state;

  if (isSkep) return <Meh />;

  if (selectedAnswer || isSkep) {
    return null;
  }

  return (
    <Button variant='ghost' size={'sm'} onClick={() => setIsSkip(true)}>
      跳過
    </Button>
  );
};

// State management
export const reducer = (state: State, action: Action) => {
  switch (action.type) {
    case ActionType.TOGGLE_ANSWER:
      return StateOperation.toggleAnswer(state);
    case ActionType.TOGGLE_DISCUSSION:
      return StateOperation.toggleDiscussion(state);
    case ActionType.SET_SELECTED_ANSWER:
      return StateOperation.setSelectedAnswer(state, action.payload);
    case ActionType.SET_IS_SKIP:
      return StateOperation.setIsSkip(state, action.payload);
    default:
      return state;
  }
};

class StateOperation {
  static toggleAnswer = (state: State) => {
    return { ...state, showAns: !state.showAns };
  };

  static toggleDiscussion = (state: State) => {
    return { ...state, showDiscussion: !state.showDiscussion };
  };

  static setSelectedAnswer = (state: State, selectedAnswer: string) => {
    return { ...state, selectedAnswer };
  };

  static setIsSkip = (state: State, isSkep: boolean) => {
    return { ...state, isSkep };
  };
}

// React Context
export const AnswerDiscussionContext = createContext<{
  state: State;
  toggleAnswer: () => void;
  toggleDiscussion: () => void;
  question: QuestionType;
  index: number;
  showAnswer?: boolean;
  setSelectedAnswer: (selectedAnswer: string) => void;
  setIsSkip: (isSkip: boolean) => void;
  redo?: boolean;
}>({
  state: {
    showAns: true,
    showDiscussion: false,
  },
  toggleAnswer: () => {},
  toggleDiscussion: () => {},
  question: {} as QuestionType,
  index: 0,
  showAnswer: false,
  setSelectedAnswer: () => {},
  setIsSkip: () => {},
});

export const useAnswerDiscussionContext = () => useContext(AnswerDiscussionContext);

export const useTimerControl = () => {
  const [textIndex, setTextIndex] = useState(0);
  const { state, question } = useAnswerDiscussionContext();
  const { language } = useAppStore();

  // const content = question.explanation
  //   ?.slice(0, textIndex)
  //   .split('\n')
  //   .map((text, index) => (
  //     <p key={index}>
  //       <Latex>{text ?? ''}</Latex>
  //     </p>
  //   ));

  const explanation = language === LanguageEnum.EN ? question.explanation : question.explanationTc;

  const content = <Latex>{explanation?.slice(0, textIndex).replace(/\n/g, '</br>') ?? ''}</Latex>;

  useEffect(() => {
    console.log('useEffect', state.showAns, textIndex, explanation?.length);
    if (!state.showAns || textIndex > (explanation?.length ?? 0)) {
      return;
    }

    const timer = setInterval(() => {
      setTimeout(() => {
        setTextIndex(prev => prev + 1);
      }, 1000);
    }, 5);

    return () => clearInterval(timer);
  }, [state.showAns, explanation?.length, textIndex]);

  return { textIndex, content };
};

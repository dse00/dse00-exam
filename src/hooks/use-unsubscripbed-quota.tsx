'use client';

import { Smile } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import SupportDSE00Title from '@/app/_components/SupportDSE00Title';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useSubscription } from '@/hooks';
import { useQuota } from '@/hooks/useQuota';

const UnsubscripbedQuotaDialog = () => {
  const { quotaType, workerFunction, quota, quotaName, otherLimitMessage, clearState, day } = useUnsubscripbedQuota();
  const { quotaData, putQuota, isLoading } = useQuota(quotaType, day);
  const { isActiveSubscription } = useSubscription();

  const quotaRemained = quota - (quotaData?.count || 0);

  const getOverLimitMessage = () => {
    if (quotaRemained < 0 && day) return `每${day}日限額剩餘 ${quotaRemained} `;

    return `每日限額剩餘 ${quotaRemained}`;
  };

  const handleOnclick = () => {
    putQuota(quotaType);
    workerFunction();
    clearState();
  };

  return (
    <Dialog open={!!quotaType} onOpenChange={() => clearState()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            <SupportDSE00Title />
          </DialogTitle>
          <DialogDescription>
            {otherLimitMessage || `伺服器成本上升，${quotaName} ${getOverLimitMessage()}，訂閱會員無限制使用`}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className='flex sm:gap-1 gap-4'>
          <Button
            onClick={handleOnclick}
            variant={'secondary'}
            disabled={
              ((quotaData?.count as number) >= quota && !isActiveSubscription) || // not subscriber and exceed quota 2
              !!otherLimitMessage || // not subscriber and selected questions more than 10
              isLoading
            }
          >
            繼續
          </Button>
          <Link href={'/membership'} target='_blank' className={buttonVariants()}>
            訂閱
            <Smile />
          </Link>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// type
interface State {
  quotaType: string;
  workerFunction: () => void;
  quotaName: string;
  quota: number;
  day?: number;
  otherLimitMessage?: string;
}

type Action = { type: string; dialog: State };

const listeners: Array<(state: State) => void> = [];

const initState: State = {
  quotaType: '',
  workerFunction: () => {},
  quotaName: '',
  quota: 0,
  otherLimitMessage: '',
};

// global state
let memoryState = { ...initState };

const actionType = {
  SET_UNSUBSCRIBE_DIALOG: 'SET_UNSUBSCRIBE_DIALOG',
};

const reducer = (state: State, action: Action) => {
  switch (action.type) {
    case actionType.SET_UNSUBSCRIBE_DIALOG:
      return { ...state, ...action.dialog };
    default:
      return state;
  }
};
const dispatch = (action: Action) => {
  memoryState = reducer(memoryState, action);
  listeners.forEach(listener => listener(memoryState));
};
const setUnsubscribeDialog = (dialog: State) => dispatch({ type: actionType.SET_UNSUBSCRIBE_DIALOG, dialog });
const clearState = () => dispatch({ type: actionType.SET_UNSUBSCRIBE_DIALOG, dialog: initState });

// hook
const useUnsubscripbedQuota = () => {
  const [state, setState] = useState<State>(memoryState);

  useEffect(() => {
    listeners.push(setState);

    return () => {
      listeners.splice(listeners.indexOf(setState), 1);
    };
  }, [state]);

  return {
    ...state,
    setUnsubscribeDialog,
    clearState,
  };
};

export { UnsubscripbedQuotaDialog, useUnsubscripbedQuota };

'use client';

import { FC, Suspense } from 'react';

import CallForSubscriptionDialog from '@/app/_components/CallForSubscriptionDialog';
import GoogleAnalytic from '@/app/_components/GoogleAnalytic';
import PromotionToast from '@/app/_components/PromotionToast';
import ErrorBoundary from '@/components/ErrorBoundary';
import TodayTask from '@/components/TodayTask';
import { Toaster } from '@/components/ui/toaster';
import UserGuide from '@/components/user-guide';
import WebLoading from '@/components/WebLoading';
import { ignoreWarn } from '@/lib/warn';

import ReactQueryProvider from './reactQueryProvider';
type props = {
  children: React.ReactNode;
};

ignoreWarn();

const RootProvider: FC<props> = ({ children }) => {
  return (
    <>
      <ErrorBoundary>
        <ReactQueryProvider>
          <>
            {children}
            <CallForSubscriptionDialog />
            <WebLoading />
            <GoogleAnalytic />
            <UserGuide />
            <TodayTask />
            <Suspense>
              <PromotionToast />
            </Suspense>
          </>
        </ReactQueryProvider>
        <Toaster />
      </ErrorBoundary>
    </>
  );
};

export default RootProvider;

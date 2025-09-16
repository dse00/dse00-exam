'use client';

import { SessionProvider } from 'next-auth/react';
import { FC } from 'react';

import CallForSubscriptionDialog from '@/app/_components/CallForSubscriptionDialog';
import GoogleAnalytic from '@/app/_components/GoogleAnalytic';
import MessageDialog from '@/app/_components/MessageDialog';
import ErrorBoundary from '@/components/ErrorBoundary';
import TodayTask from '@/components/TodayTask';
import { Toaster } from '@/components/ui/toaster';
import UserGuide from '@/components/user-guide';
import WebLoading from '@/components/WebLoading';
import { UnsubscripbedQuotaDialog } from '@/hooks/use-unsubscripbed-quota';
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
        <SessionProvider>
          <ReactQueryProvider>
            <>
              {children}
              <Dialogs />
              <WebLoading />
              <GoogleAnalytic />
            </>
          </ReactQueryProvider>
        </SessionProvider>
        <Toaster />
      </ErrorBoundary>
    </>
  );
};

export default RootProvider;

const Dialogs = () => (
  <>
    <CallForSubscriptionDialog />
    <UnsubscripbedQuotaDialog />
    <MessageDialog />
    <UserGuide />
    <TodayTask />
  </>
);

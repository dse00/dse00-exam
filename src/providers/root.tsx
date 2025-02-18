'use client';

import { FC } from 'react';

import CallForSubscriptionDialog from '@/app/_components/CallForSubscriptionDialog';
import GoogleAnalytic from '@/app/_components/GoogleAnalytic';
import ErrorBoundary from '@/components/ErrorBoundary';
import { Toaster } from '@/components/ui/toaster';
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
          </>
        </ReactQueryProvider>
        <Toaster />
      </ErrorBoundary>
    </>
  );
};

export default RootProvider;

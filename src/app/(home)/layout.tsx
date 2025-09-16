import { ReactNode } from 'react';

import ServerReactQueryProvider from '@/providers/ServerReactQueryProvider';

import Header from '../_components/Header';

export default ({ children }: { children: ReactNode }) => {
  return (
    <ServerReactQueryProvider>
      <div className='relative overflow-x-hidden'>
        <div className='z-10 relative'>
          <Header />
        </div>

        {children}
      </div>
    </ServerReactQueryProvider>
  );
};

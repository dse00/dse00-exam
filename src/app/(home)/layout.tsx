import { ReactNode } from 'react';

import ServerReactQueryProvider from '@/providers/ServerReactQueryProvider';

export default ({ children }: { children: ReactNode }) => {
  return <ServerReactQueryProvider>{children}</ServerReactQueryProvider>;
};

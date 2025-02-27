import { redirect } from 'next/navigation';

import DefaultLayout from '@/components/layouts/DefaultLayout';
import ServerReactQueryProvider from '@/providers/ServerReactQueryProvider';
import services from '@/services';
export type LayoutProps = {
  children: React.ReactNode;
};

export default async ({ children }: LayoutProps) => {
  const health = await services.getHealth();

  if (!health) {
    redirect('/error');
  }

  return (
    <ServerReactQueryProvider>
      <DefaultLayout>{children}</DefaultLayout>
    </ServerReactQueryProvider>
  );
};

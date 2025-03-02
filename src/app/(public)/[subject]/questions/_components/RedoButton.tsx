'use client';
import { RotateCcw } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { useSubscription } from '@/hooks';
import { useAppStore } from '@/store';

export default ({ link }: { link: string }) => {
  const { isActiveSubscription } = useSubscription();
  const { setCallForSubscriptionDialogOpen } = useAppStore();
  const router = useRouter();

  const handleClick = () => {
    if (!isActiveSubscription) return setCallForSubscriptionDialogOpen(true);
    router.push(link);
  };

  return (
    <>
      <Button variant={'secondary'} onClick={handleClick}>
        <RotateCcw />
        重做
      </Button>
    </>
  );
};

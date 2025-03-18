'use client';
import { Leaf } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { FC } from 'react';

import { Button } from '@/components/ui/button';
import { useSubscription, useUser } from '@/hooks';
import { useAppStore } from '@/store';
import { PlanType } from '@/types/plan';

type props = {
  plan: PlanType;
};

const MembershipJoinButton: FC<props> = ({ plan }) => {
  const router = useRouter();

  const { userData } = useUser();
  const { setLoginDialogOpen } = useAppStore();
  const { isActiveSubscription, subscriptionData } = useSubscription();

  const currentPlan = subscriptionData?.[0]?.plan;
  const currentPlanPrice = subscriptionData?.[0]?.plan?.price ?? 0;

  const toJoin = () => {
    if (!userData) {
      return setLoginDialogOpen(true);
    }
    router.push(`membership/payment/${plan.key}`);
  };

  const toUpgrade = () => {
    router.push(`membership/payment/${plan.key}?upgrade=${currentPlan?.key}`);
  };

  if (isActiveSubscription && currentPlan?.key === plan.key) {
    return (
      <Button asChild>
        <span>
          目前訂閱 <Leaf />
        </span>
      </Button>
    );
  }

  if (isActiveSubscription && currentPlanPrice < plan.price) {
    return (
      <Button onClick={toUpgrade}>
        ＋${plan.price - currentPlanPrice} 升級 <Leaf />
      </Button>
    );
  }

  return (
    <Button onClick={toJoin}>
      加入 <Leaf />
    </Button>
  );
};

export default MembershipJoinButton;

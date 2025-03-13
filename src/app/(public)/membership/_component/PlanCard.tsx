import { Smile } from 'lucide-react';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlanType } from '@/types/plan';

import MembershipJoinButton from './MembershipJoinButton';

const Plan2Card = ({ plan }: { plan: PlanType }) => (
  <Card
    className='px-1 shadow-xl'
    style={{
      background: plan.background,
      borderColor: 'rgba(255, 255, 255, 0.3)',
    }}
  >
    <CardHeader>
      <CardTitle className='flex items-center gap-2 justify-between'>
        <div className='text-2xl items-center flex gap-2'>
          <Smile />
          <span>{plan.name}</span>
        </div>

        <div className='text-sm rounded px-3 py-1' style={{ background: 'rgba(255, 255, 255, 0.5)' }}>
          🎉 最受歡迎
        </div>
      </CardTitle>
      {/* <CardDescription>平均每月 ${(plan.price / 3).toPrecision(2)}/月</CardDescription> */}
    </CardHeader>
    <CardContent className='grid gap-4'>
      <p>{plan?.description}</p>

      <p className='text-label-1 text-3xl font-semibold'>${plan?.price}</p>
    </CardContent>
    <CardFooter>
      <MembershipJoinButton plan={plan?.key as string} />
    </CardFooter>
  </Card>
);

const Plan1Card = ({ plan }: { plan: PlanType }) => (
  <Card className='px-1 shadow-xl'>
    <CardHeader>
      <CardTitle className='text-2xl'>{plan.name}</CardTitle>
      {/* <CardDescription>原價 ${plan?.originalPrice}/月</CardDescription> */}
    </CardHeader>
    <CardContent className='grid gap-4'>
      <p>{plan?.description}</p>

      <p className='text-label-1 text-3xl font-semibold'>${plan.price}</p>
    </CardContent>
    <CardFooter>
      <MembershipJoinButton plan={plan?.key as string} />
    </CardFooter>
  </Card>
);

const Plan3Card = ({ plan }: { plan: PlanType }) => (
  <Card
    className='px-1 shadow-xl shrink-0 text-white'
    style={{
      background: plan.background,
      borderColor: 'rgba(255, 255, 255, 0.3)',
    }}
  >
    <CardHeader>
      <CardTitle className='flex items-center gap-2 justify-between'>
        <span className='text-2xl'>{plan.name}</span>

        <div className='text-sm rounded px-3 py-1' style={{ background: 'rgba(255, 255, 255, 0.5)' }}>
          最優惠
        </div>
      </CardTitle>
      {/* <CardDescription className='text-gray-300'>原價 ${plan?.originalPrice}/年</CardDescription> */}
    </CardHeader>
    <CardContent className='grid gap-4 '>
      <p className='typo-round'>{plan?.description}</p>
      <p className='text-label-1 text-3xl font-semibold'>${plan?.price}</p>
    </CardContent>
    <CardFooter>
      <MembershipJoinButton plan={plan?.key as string} />
    </CardFooter>
  </Card>
);

const LifePlanCard = ({ plan }: { plan: PlanType }) => (
  <Card
    className='px-1 shadow-xl shrink-0 text-white'
    style={{
      background: plan.background,
      borderColor: 'rgba(255, 255, 255, 0.3)',
    }}
  >
    <CardHeader>
      <CardTitle className='flex items-center gap-2 justify-between'>
        <span className='text-2xl'>{plan.name}</span>

        <div className='text-sm rounded px-3 py-1' style={{ background: 'rgba(255, 255, 255, 0.5)' }}>
          永久訂閱
        </div>
      </CardTitle>
      {/* <CardDescription className='text-gray-300'>永久訂閱</CardDescription> */}
    </CardHeader>
    <CardContent className='grid gap-4 '>
      <p className='typo-round'>{plan?.description}</p>
      <p className='text-label-1 text-3xl font-semibold'>${plan?.price}</p>
    </CardContent>
    <CardFooter>
      <MembershipJoinButton plan={plan?.key as string} />
    </CardFooter>
  </Card>
);

export { LifePlanCard, Plan1Card, Plan2Card, Plan3Card };

import { Leaf } from 'lucide-react';
import moment from 'moment';
import { FC } from 'react';

import { cn } from '@/lib/utils';
import { SubscriptionType } from '@/types/subscription';

import { Badge } from './ui/badge';

type props = {
  subscription: SubscriptionType;
};

export const SubscriptionCard: FC<props> = ({ subscription }) => {
  return (
    <div
      className={cn(
        'flex tems-center gap-8 px-6 py-8 rounded-2xl shadow typo-round hover:scale-105 transition-transform shrink-0 relative animate-fade-up',
        {
          'text-white': subscription.plan.duration >= 12,
        }
      )}
      style={{
        background: subscription.plan.background,
        borderColor: 'rgba(255, 161, 22, 0.3)',
      }}
    >
      <div className='flex items-center px-4'>
        <Leaf fill='#eab308' stroke='white' size={60} />
      </div>

      {/* information */}
      <div className='grid gap-3'>
        <h2>{subscription.plan.name}</h2>
        <div className='flex gap-6'>
          <span>有效期至</span>
          <span>{moment(subscription.endDate).format('YYYY-MM-DD')}</span>
        </div>
        <div className='flex gap-6'>
          <span>訂閱編號</span>
          <span>{subscription._id.substring(16)}</span>
        </div>
        <div>
          <Badge>{new Date(subscription.endDate) > new Date() ? '生效中' : '已過期'}</Badge>
        </div>
      </div>
      {subscription.payment?.referer && (
        <div className='absolute top-[-10px] right-[-10px] bg-white px-4 py-3 rounded-lg shadow-lg text-sm'>
          推薦獎賞 + 1個月
        </div>
      )}
    </div>
  );
};

export default SubscriptionCard;

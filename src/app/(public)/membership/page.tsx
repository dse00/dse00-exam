import {
  BookOpenCheck,
  ClipboardMinus,
  Database,
  Infinity,
  Leaf,
  LibraryBig,
  MegaphoneOff,
  ScrollText,
  Sparkle,
} from 'lucide-react';
import { FC } from 'react';

import services from '@/services';
import { PlanType } from '@/types/plan';

import { LifePlanCard, Plan1Card, Plan2Card, Plan3Card } from './_component/PlanCard';

export default async () => {
  const plans = await services.getPlans();

  const [plan1, plan2, plan3, life] = ['plan1', 'plan2', 'plan3', 'life'].map(key =>
    plans.find(plan => plan.key === key)
  ) as PlanType[];

  return (
    <div className='container sm:py-20 py-10'>
      <div className='max-w-5xl mx-auto grid sm:gap-20 gap-10'>
        <h1 className='typo-round sm:text-6xl text-4xl justify-center flex'>
          DSE00 +<Leaf />
        </h1>

        <div className='grid sm:grid-cols-2 sm:gap-10 gap-8'>
          {/* 1 month membership */}

          <Plan1Card plan={plan1} />

          {/* 3 months membership */}
          <div className=''>
            <Plan2Card plan={plan2} />
          </div>

          {/* 12 months Membership */}
          <Plan3Card plan={plan3} />

          {/* life Membership */}
          <LifePlanCard plan={life} />
        </div>

        <div className='grid gap-x-12 gap-y-16 sm:grid-cols-2 grid-cols-1 max-w-4xl mx-auto'>
          {benefits.map(item => (
            <BenefitsItem key={item.title} title={item.title} description={item.description} icon={item.icon} />
          ))}
        </div>
      </div>
    </div>
  );
};

const BenefitsItem: FC<{ title: string; description: string; icon: React.ReactNode }> = ({
  title,
  description,
  icon,
}) => {
  return (
    <div className='flex gap-6'>
      {icon}
      <div className='grid gap-4'>
        <h2 className='flex items-center gap-4 font-bold'>{title}</h2>
        <p className='opacity-80'>{description}</p>
      </div>
    </div>
  );
};

const benefits = [
  // {
  //   title: 'Extremely Hard 題庫',
  //   description: '提供更多高難度題目，讓你更好地準備DSE考試。',
  //   icon: <BookOpenCheck />,
  // },
  {
    title: '所有題庫',
    description: '無限次數使用我們的練習模式，不用擔心次數限制。',
    icon: <LibraryBig />,
  },
  {
    title: 'AI 筆本',
    description: 'AI 會記錄你的答題情況，並生成為你定制的筆記。',
    icon: <Sparkle />,
  },
  {
    title: 'AI 解題',
    description: 'AI 解釋每一道題目，讓你更好地理解對與錯。',
    icon: <MegaphoneOff />,
  },
  {
    title: 'AI 導師',
    description: '24小時 AI 導師，隨時解答你的問題。',
    icon: <BookOpenCheck />,
  },
  {
    title: '成績表',
    description: '生成你的成績表，了解自己的學習狀況。',
    icon: <ClipboardMinus />,
  },
  {
    title: '無限練習本',
    description: '可以保存無限個練習本，方便你分類練習。',
    icon: <Infinity />,
  },
  {
    title: '生成試卷',
    description: '可以生成自己的試卷，方便你練習。',
    icon: <ScrollText />,
  },
  {
    title: '25× 訪問容量',
    description: '訪問更多題目，生成更長試卷。',
    icon: <Database />,
  },
  // {
  //   title: '所有題庫',
  //   description: '無限次數使用我們的練習模式，不用擔心次數限制。',
  //   icon: <LibraryBig />,
  // },

  // {
  //   title: '未來更新',
  //   description: '可以訪問最新功能',
  //   icon: <BellPlus />,
  // },
];

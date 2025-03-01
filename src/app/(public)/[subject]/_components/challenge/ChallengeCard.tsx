'use client';
import { Axe, BicepsFlexed, Sword, Swords, Webhook } from 'lucide-react';
import Link from 'next/link';

import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { usePaperNameMapping } from '@/hooks/usePaperNameMapping';
import { cn } from '@/lib/utils';

import { TaskType } from './data';

export default ({ task }: { task: TaskType }) => {
  const { paperNameMappingData, getPaperNameByLang } = usePaperNameMapping();

  if (!paperNameMappingData) return null;

  const getIcon = (level: number) => {
    switch (level) {
      case 3:
        return <BicepsFlexed />;
      case 4:
        return <Axe />;
      case 5:
        return <Sword />;
      case 6:
        return <Swords />;
      case 7:
        return <Webhook />;
      default:
        return <Sword />;
    }
  };

  return (
    <Card className={cn('shrink-1 w-40 grid border-none shadow-lg', task.bg)}>
      <CardHeader>
        <CardTitle>{task.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className='relative h-16'>
          {{ ...getIcon(task.level), props: { size: 70, className: 'absolute bottom-0 right-0' } }}
        </div>
      </CardContent>
      <CardFooter>
        <Link className={cn(buttonVariants(), task.color)} href={`/`}>
          <BicepsFlexed />
          訓練
          <span className='-scale-x-100'>
            <BicepsFlexed />
          </span>
        </Link>
      </CardFooter>
    </Card>
  );
};

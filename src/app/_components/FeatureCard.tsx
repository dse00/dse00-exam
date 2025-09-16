import Link from 'next/link';
import { FC, ReactNode } from 'react';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { PaperType } from '@/types/question';

import TopicCardStartButton from './TopicCardStartButton';
interface props {
  exam: PaperType;
  styles?: string;
  icon?: ReactNode;
  subject: string;
}

const FeatureCard: FC<props> = async ({ exam, styles, icon }) => {
  return (
    <Link href={`/${exam.path}`} className='group'>
      <Card className={cn('h-full flex flex-col relative bg-foreground text-background col-span-2 md:col-span-1')}>
        <CardHeader className='grow flex flex-col justify-between'>
          <CardTitle className={cn(styles, 'flex items-center gap-2')}>
            <span>{exam.displayNameTc}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className='grow'>
          <p>共 {exam.numberOfquestions} 題</p>
        </CardContent>
        <CardFooter className='flex gap-4'>
          <TopicCardStartButton exam={exam} isFeatured />
        </CardFooter>
      </Card>
    </Link>
  );
};

export default FeatureCard;

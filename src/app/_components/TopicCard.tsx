import Link from 'next/link';
import { FC, ReactNode } from 'react';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { PaperType } from '@/types/question';

import TopicCardStartButton from './TopicCardStartButton';

interface props {
  exam: PaperType;
  isFeatured?: boolean;
  styles?: string;
  icon?: ReactNode;
  cardStyles?: string;
  mode?: string;
}

const TopicCard: FC<props> = ({ exam, isFeatured, styles, icon, cardStyles, mode }) => {
  return (
    <Card className={cn('h-full flex flex-col', cardStyles)}>
      <CardHeader className='grow flex flex-col justify-between'>
        <CardTitle className={cn(styles, 'flex items-center gap-2')}>
          {icon}
          <span>{exam.displayName}</span>
        </CardTitle>

        <CardDescription>{exam.displayNameTc}</CardDescription>
      </CardHeader>
      <CardContent className='grow'>
        <p>共 {exam.numberOfquestions} 題</p>
      </CardContent>
      <CardFooter>
        <Link className='group' href={`/${exam.path}`}>
          <TopicCardStartButton exam={exam} isFeatured={isFeatured} mode={mode} />
        </Link>
      </CardFooter>
    </Card>
  );
};

export default TopicCard;

import Link from 'next/link';
import { FC } from 'react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { PaperType } from '@/types/question';

import TopicCardStartButton from './TopicCardStartButton';

interface props {
  exam: PaperType;
  isFeatured?: boolean;
  styles?: string;
  cardStyles?: string;
  mode?: string;
}

const TopicCard: FC<props> = ({ exam, isFeatured, styles, cardStyles, mode }) => {
  return (
    <Link className='group' href={`/${exam.path}`}>
      <Card className={cn('flex flex-col h-[194px]', cardStyles)}>
        <CardHeader className='grow flex flex-col justify-between'>
          <CardTitle className={cn(styles, 'flex items-center gap-2')}>
            <span>{exam.displayName}</span>
          </CardTitle>

          <CardDescription>{exam.displayNameTc}</CardDescription>
        </CardHeader>
        <CardContent className='grow items-end flex'>
          <TopicCardStartButton exam={exam} isFeatured={isFeatured} mode={mode} />
        </CardContent>
      </Card>
    </Link>
  );
};

export default TopicCard;

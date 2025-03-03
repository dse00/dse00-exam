'use server';
import { Anvil, Medal } from 'lucide-react';
import { FC } from 'react';

import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import services from '@/services';
import { RankingType } from '@/types/ranking';

import LeaderBoardMobile from './LeaderBoardMobile';
import MappedName from './MappedName';

const getRankingStyle = (rank: number) => {
  switch (rank) {
    case 1:
      return 'font-black text-yellow-500';
    case 2:
      return 'font-black text-gray-500';
    case 3:
      return 'font-black text-yellow-800';
    default:
      return 'text-base';
  }
};

const LeaderBoards: FC<{ readOnly?: boolean; subject?: string }> = async ({ readOnly = false, subject }) => {
  const rankingData = await services.getRanking(subject);

  console.log('subject', subject);

  if (!rankingData) return null;

  if (readOnly) return <LeaderBoard rankings={rankingData} readOnly={readOnly} subject={subject} />;

  return (
    <>
      <div className='hidden sm:block'>
        <LeaderBoard rankings={rankingData} subject={subject} />
      </div>
      <div className='block sm:hidden'>
        <LeaderBoardMobile>
          <LeaderBoard rankings={rankingData} subject={subject} />
        </LeaderBoardMobile>
      </div>
    </>
  );
};

export default LeaderBoards;

const LeaderBoard: FC<{ rankings: RankingType[]; readOnly?: boolean; subject?: string }> = ({
  rankings,
  readOnly = false,
  subject,
}) => {
  console.log('subject', subject);

  return (
    <div className='relative'>
      <div className='grid gap-2 h-[220px] overflow-hidden'>
        <div className='items-center gap-2 grid grid-cols-4 rounded-md font-black'>
          <div className='flex gap-2 font-bold text-yellow-600 col-span-2'>
            <Anvil />
            <span>
              <MappedName name={subject} /> 排名
            </span>
          </div>
          <span />
          <span className='text-end'>分數</span>
        </div>
        <ScrollArea className={cn('rounded-md h-[180px]')}>
          {!readOnly && <FadeOutBorder height={20} />}

          <div className='grid gap-3 pt-2 pb-10'>
            {rankings.map((rank, i) => (
              <div
                key={rank.user.user}
                className={cn('items-center gap-2 grid grid-cols-4', getRankingStyle(rank.rank))}
              >
                <span className={cn('flex items-center gap-2')}>
                  {rank.rank < 4 ? (
                    <div className='flex gap-2'>
                      <Medal />
                      <span> {i + 1}</span>
                    </div>
                  ) : (
                    <span className='ml-8 font-black'> {i + 1}</span>
                  )}
                </span>
                <span className='col-span-2'>{rank.user.name || 'DSEJJ ' + rank.user.user.substring(20)}</span>
                <span className='text-end'>{rank.totalScore}</span>
              </div>
            ))}
          </div>
          {!readOnly && <FadeOutBorder position='bottom' />}
        </ScrollArea>
      </div>
    </div>
  );
};

const FadeOutBorder: FC<{ position?: 'top' | 'bottom'; height?: number }> = ({ position = 'top', height }) => {
  return (
    <div
      className='w-full absolute'
      style={{
        background: 'linear-gradient(#fffcf8, #fffcf800)',
        transform: position === 'top' ? 'none' : 'rotate(180deg)',
        top: position === 'top' ? 0 : 'auto',
        bottom: position === 'bottom' ? 0 : 'auto',
        height: height ? `${height}px` : '30px',
      }}
    />
  );
};

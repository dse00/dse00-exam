'use client';

import { Sparkle } from 'lucide-react';

import { Skeleton } from '@/components/ui/skeleton';
import UnderLineText from '@/components/UnderLineText';
import { StatusEnum } from '@/constants';
import useCheatsheet, { DEMO_CHEATSHEET } from '@/hooks/use-cheatsheet';

import CheatCardPreview from './_components/CheatCardPreview';
import CreateFormDialog from './_components/CreateFormDialog';

export default () => {
  return (
    <div className='space-y-20 pt-20'>
      <div className='flex flex-col items-center gap-y-16'>
        <h1 className='bg-gradient-to-tr from-neutral-900 via-neutral-600 to-neutral-900 bg-clip-text text-transparent text-5xl font-black'>
          <Sparkle fill='black' />
          <span className='font-mono'>AI</span> 筆記
        </h1>
        <div className='text-center text-lg leading-10'>
          <p>
            從<UnderLineText text='錯誤' />
            中學習
          </p>
          <p>
            按照你錯誤的答案，為你
            <UnderLineText text='定制' />
            AI 筆記。幫你更高效地學習。
          </p>
        </div>
        <CreateFormDialog />
      </div>

      <div className='grid gap-6'>
        <h1>AI 筆記</h1>

        <div className='grid 2xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-x-5 gap-y-6'>
          <CheatCardContent />
        </div>
      </div>
      <div />
    </div>
  );
};

const CheatCardContent = () => {
  const { cheatSheetData = [] } = useCheatsheet();

  if (cheatSheetData.length <= 0)
    return (
      <CheatCardPreview
        demo
        cheatsheet={{
          content: JSON.stringify(DEMO_CHEATSHEET),
          name: 'DEMO cheatsheet',
          status: StatusEnum.SUCCESS,
          free: false,
          subject: 'chem',
          createdAt: '2025-03-01T00:00:00.000Z',
          updatedAt: '2025-03-01T00:00:00.000Z',
          _id: '1',
        }}
      />
    );

  return <>{cheatSheetData?.map(cheatsheet => <CheatCardPreview cheatsheet={cheatsheet} key={cheatsheet._id} />)}</>;
};

function SkeletonCard() {
  return (
    <div className='flex flex-col space-y-3'>
      <Skeleton className='h-4 w-[250px]' />
      <Skeleton className='h-[125px] w-[250px] rounded-xl' />
      <Skeleton className='h-4 w-[200px]' />
    </div>
  );
}

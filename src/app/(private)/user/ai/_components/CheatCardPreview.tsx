'use client';
import { EllipsisVertical, File } from 'lucide-react';
import moment from 'moment';
import { ReactNode, useEffect } from 'react';

import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from '@/components/ui/menubar';
import { Skeleton } from '@/components/ui/skeleton';
import { StatusEnum } from '@/constants';
import useCheatsheet from '@/hooks/use-cheatsheet';
import { CheatSheetType } from '@/types/cheatsheet.type';

import CheatCard from './CheatCard';

type Props = { cheatsheet: CheatSheetType; demo?: boolean };

export default ({ cheatsheet, demo = false }: Props) => {
  const openCheatSheet = () => {
    const url = demo ? '/ai-note/demo' : '/ai-note/' + cheatsheet._id;
    window.open(
      url,
      'exam-pdf', // Window name (optional, can be any string)
      'width=900,height=700,top=100,resizable=yes,scrollbars=yes'
    );
  };

  if (cheatsheet.status === StatusEnum.PENDING) return <PendingCheatSheet cheatsheet={cheatsheet} />;

  if (cheatsheet.status === StatusEnum.FAILED) return <FailCheatSheetPreview cheatsheet={cheatsheet} />;

  return (
    <CheatCardPreviewFrame
      demo={demo}
      cheatsheet={cheatsheet}
      component={
        <div onClick={openCheatSheet}>
          <CheatCard content={JSON.parse(cheatsheet.content)[0]} />
        </div>
      }
      time={moment.duration(moment().diff(cheatsheet.updatedAt)).humanize()}
    />
  );
};

const CheatCardPreviewFrame = ({
  component,
  time,
  cheatsheet,
  demo,
}: {
  component: ReactNode;
  time: string;
  cheatsheet: CheatSheetType;
  demo?: boolean;
}) => {
  const { deleteCheatSheet } = useCheatsheet();

  const toDelete = () => {
    const confirm = window.confirm('確定刪除？');

    if (demo) return alert('這是 DEMO cheatsheet，無法刪除');
    if (confirm) {
      deleteCheatSheet(cheatsheet._id);
    }
  };

  return (
    <div className='bg-neutral-100/60 p-2 rounded-xl shadow space-y-3 py-3'>
      <div className='flex items-center gap-4 text-sm pl-2'>
        <File size={16} stroke='red' />
        <h2 className='grow'>{cheatsheet.name}</h2>
        <Menubar className='bg-transparent border-none shadow-none py-0 h-3'>
          <MenubarMenu>
            <MenubarTrigger className='p-0 bg-transparent'>
              <EllipsisVertical size={16} className='cursor-pointer' />
            </MenubarTrigger>
            <MenubarContent>
              <MenubarItem onClick={toDelete}>刪除</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </div>
      <div className='relative h-[150px] overflow-hidden bg-neutral-100'>
        <div className='scale-[0.4] bg-white shadow rounded-lg overflow-hidden absolute left-0 w-[800px] origin-top-left'>
          {component}
        </div>
      </div>
      <div className='text-xs text-neutral-400'>{time}</div>
    </div>
  );
};

const PendingCheatSheet = ({ cheatsheet }: Props) => {
  const { invalidateCheatsheetQuery } = useCheatsheet();
  useEffect(() => {
    const timer = setInterval(() => {
      invalidateCheatsheetQuery();
      console.log('AI 生成中');
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  return (
    <CheatCardPreviewFrame
      component={<Skeleton className='h-[400px] w-full rounded-xl' />}
      time={'AI 生成中'}
      cheatsheet={cheatsheet}
    />
  );
};

const FailCheatSheetPreview = ({ cheatsheet }: Props) => {
  return <CheatCardPreviewFrame component={''} time={'生成失敗，稍後重試'} cheatsheet={cheatsheet} />;
};

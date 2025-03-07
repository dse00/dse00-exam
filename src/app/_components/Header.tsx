'use client';
import { NotebookPen } from 'lucide-react';
import Link from 'next/link';
import { FC } from 'react';

import LoginDialog from '@/components/LoginDialog';

import AvatarAndMenu from './AvatarAndMenu';
import HeaderIcon from './HeaderIcon';
import HeaderScoreChartButton from './HeaderScoreChartButton';
import OnlineUserCount from './online-user-count/OnlineUserCount';

const Header: FC = () => {
  return (
    <>
      <header className='bg-main w-full h-[58px] flex justify-center items-center px-2'>
        <div className='container flex items-center sm:gap-10 gap-5'>
          <HeaderIcon />

          <div className='flex gap-10 grow items-center '>
            <Link
              className={'text-white text-[15px] sm:block hidden'}
              href={'https://www.dse00.com/p/core-cutoff.html'}
              target='_blank'
            >
              2024 Cut-off
            </Link>
            <Link className={'text-white text-[15px] sm:block hidden'} href={'/cheatsheet/home'}>
              製作 AI 筆記
            </Link>
            <Link className={'text-white text-[15px] grow'} href={'/guide'}>
              使用教學
            </Link>
          </div>
          <OnlineUserCount />
          <HeaderScoreChartButton />
          <Link href='/user/cheatsheet'>
            <NotebookPen stroke='#fff' />
          </Link>
          <AvatarAndMenu />
        </div>
      </header>
      <LoginDialog />
    </>
  );
};

export default Header;

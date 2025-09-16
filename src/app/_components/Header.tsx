'use client';
import { FC } from 'react';

import LanguageButton from '@/components/LanguageButton';
import LoginDialog from '@/components/LoginDialog';

import AvatarAndMenu from './AvatarAndMenu';
import HeaderIcon from './HeaderIcon';

const Header: FC = () => {
  return (
    <>
      <header className='bg-background/90 backdrop-blur-sm w-full h-[58px] flex justify-center items-center px-2 sticky top-0 z-10 '>
        <div className='container flex items-center justify-between sm:gap-10 gap-5'>
          <HeaderIcon />
          <div className='flex gap-4'>
            <LanguageButton />
            <AvatarAndMenu />
          </div>
        </div>
      </header>
      <LoginDialog />
    </>
  );
};

export default Header;

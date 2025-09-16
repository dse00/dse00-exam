'use client';
import Link from 'next/link';
import { FC } from 'react';

import LanguageButton from '@/components/LanguageButton';
import { Button } from '@/components/ui/button';
import { useUser } from '@/hooks/useUser';

import AvatarAndMenu from './AvatarAndMenu';
import HeaderIcon from './HeaderIcon';

const Header: FC = () => {
  const { isAuthenticated } = useUser();

  return (
    <header className='bg-background/90 backdrop-blur-sm w-full h-[58px] flex justify-center items-center px-2 sticky top-0 z-10 '>
      <div className='container flex items-center justify-between sm:gap-10 gap-5'>
        <HeaderIcon />
        <div className='flex gap-4'>
          <LanguageButton />
          {isAuthenticated ? (
            <AvatarAndMenu />
          ) : (
            <Link href='/login'>
              <Button>登入</Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;

'use client';
import { Leaf } from 'lucide-react';
import Link from 'next/link';

import { useSubscription } from '@/hooks';
import { useIsMobile } from '@/hooks/use-mobile';

const HeaderIcon = () => {
  const { isActiveSubscription } = useSubscription();
  const isMobile = useIsMobile();

  return (
    <Link
      href={'/'}
      className='typo-round text-white font-black text-3xl drop-shadow-[0_0px_6px_rgba(255,255,255,0.7)] grow sm:grow-0'
    >
      <div className='flex gap-4 items-center'>
        <Leaf size={isMobile ? 40 : 32} fill={isActiveSubscription ? '#eab308' : '#9A1111'} />
        <span className='hidden md:block'> {isActiveSubscription ? 'DSE00+ exam' : 'DSE00 exam'}</span>
      </div>
    </Link>
  );
};

export default HeaderIcon;

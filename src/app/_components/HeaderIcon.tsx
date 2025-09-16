'use client';
import { Landmark } from 'lucide-react';
import Link from 'next/link';

import { useSubscription } from '@/hooks';
import { useIsMobile } from '@/hooks/use-mobile';

const HeaderIcon = () => {
  const { isActiveSubscription } = useSubscription();
  const isMobile = useIsMobile();

  return (
    <Link href={'/'} className='typo-round font-black text-3xl drop-shadow-[0_0px_6px_rgba(255,255,255,0.7)] sm:grow-0'>
      <div className='flex gap-4 items-center'>
        <Landmark size={isMobile ? 40 : 32} />
        <span className='hidden lg:block'>HKDSE MC</span>
      </div>
    </Link>
  );
};

export default HeaderIcon;

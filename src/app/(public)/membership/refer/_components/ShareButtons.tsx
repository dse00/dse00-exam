'use client';
import { Mail } from 'lucide-react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';

import { useShare } from './ReferCode';

export default () => {
  const { shareLink } = useShare();

  const shareContent = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'DSE00+ 邀請碼',
          text: '邀請碼加入 DSE00+ 獲得額外 1 個月免費訂閱。',
          url: shareLink, // Automatically gets current URL
        });
      } catch (err) {
        console.log(err);
      }
    } else {
      console.log('Web Share API not supported.');
    }
  };

  return (
    <div className='flex gap-4'>
      <Button onClick={shareContent}>
        <Image src='/icons/whatsapp.svg' width={20} height={20} alt='facebook' />
        <span>WhatsApp</span>
      </Button>
      <Button>
        <Mail />
        <span>Email</span>
      </Button>
    </div>
  );
};

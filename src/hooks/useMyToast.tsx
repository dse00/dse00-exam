import { Leaf } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';

import { useToast } from './use-toast';

export const useMyToast = () => {
  const { toast } = useToast();

  const successToast = (message: string) => {
    toast({
      description: message,
    });
  };

  const promotionToast = () => {
    const endDay = new Date('2025-02-27');

    const diffInDay = Math.floor((endDay.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

    if (diffInDay < 0) return;

    toast({
      title: (
        <div className='flex items-center gap-1'>
          <Leaf size={18} fill='#eab308' stroke='#CA8A0466' />
          <span>考生 $19 訂閱優惠，最後</span>
          <span className='p-2 rounded bg-gray-100 '>{diffInDay}</span>
          <span>天</span>
        </div>
      ) as any,
      className: 'sm:fixed sm:top-10 left-1/2 -translate-x-1/2 sm:w-auto gap-4 sm:gap-8',
      action: (
        <Button asChild>
          <Link href={'/membership'}>訂閱</Link>
        </Button>
      ),
      duration: 10000,
    });
  };
  const errorToast = (message: string) => {
    toast({
      description: message,
      type: 'foreground',
    });
  };

  return { successToast, errorToast, promotionToast };
};

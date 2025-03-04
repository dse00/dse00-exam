'use client';
import { Copy } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useMyToast, useUser } from '@/hooks';

export default () => {
  const { successToast } = useMyToast();

  const { shareLink } = useShare();

  const toCopy = () => {
    navigator.clipboard.writeText(shareLink);
    successToast('已複製');
  };

  return (
    <div className='px-6 py-3 rounded-lg flex items-center gap-4 shadow bg-white'>
      <span className='max-w-[60vw] overflow-hidden'>{shareLink}</span>
      <Button onClick={toCopy} variant={'ghost'}>
        <Copy />
      </Button>
    </div>
  );
};

export const useShare = () => {
  const { userData } = useUser();

  const shareLink = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}/share/${userData?.user ?? ''}`;

  return { shareLink };
};

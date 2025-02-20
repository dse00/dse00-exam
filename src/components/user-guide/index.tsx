import { Leaf } from 'lucide-react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

import { useGuide } from './hook';

export default () => {
  const { open, setOpen, toCancel, toGo } = useGuide();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className='sm:max-w-[425px]'>
        <DialogHeader>
          <DialogTitle>歡迎來到 DSE00 exam</DialogTitle>
          <DialogDescription>在進入前，要先看看如何有效使用此平台打好 DSE 根基？</DialogDescription>
        </DialogHeader>
        <div className='grid gap-4 py-4'>
          <Image src='/images/guide.png' width={500} height={300} alt='' className='rounded-2xl' />
        </div>
        <DialogFooter>
          <Button variant={'secondary'} onClick={toCancel}>
            不用了
          </Button>
          <Button onClick={toGo}>
            GO
            <Leaf />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

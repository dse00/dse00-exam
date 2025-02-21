'use client';
import { RotateCcw } from 'lucide-react';

import { Button } from '@/components/ui/button';

export default () => {
  return (
    <>
      <Button variant={'secondary'} onClick={() => (window.location.href = '?redo=true')}>
        <RotateCcw />
        重做
      </Button>
    </>
  );
};

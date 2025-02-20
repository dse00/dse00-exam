import React from 'react';

import { cn } from '@/lib/utils';

const GuideCard = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...rest }, ref) => (
    <div {...rest} ref={ref} className={cn('flex sm:flex-row flex-col gap-10 justify-between', className)} />
  )
);
GuideCard.displayName = 'GuideCard';

const GuideImage = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...rest }, ref) => <div {...rest} ref={ref} className={cn(' ', className)} />
);
GuideImage.displayName = 'GuideImage';

const GuideTitle = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...rest }, ref) => <h1 {...rest} ref={ref} className={cn('text-2xl font-bold', className)} />
);
GuideTitle.displayName = 'GuideTitle';

const GuideDescription = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...rest }, ref) => (
    <div {...rest} ref={ref} className={cn('leading-8 text-gray-600 grid gap-8', className)} />
  )
);
GuideDescription.displayName = 'GuideDescription';

const GuideBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...rest }, ref) => <div {...rest} ref={ref} className={cn('flex flex-col gap-6 p-10', className)} />
);
GuideBody.displayName = 'GuideBody';

export { GuideBody, GuideCard, GuideDescription, GuideImage, GuideTitle };

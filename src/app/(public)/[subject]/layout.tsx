'use client';
import { useParams, usePathname } from 'next/navigation';

import { BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { LanguageEnum } from '@/constants';
import { usePaperNameMapping } from '@/hooks/usePaperNameMapping';
import { useAppStore } from '@/store';

export type LayoutProps = {
  children: React.ReactNode;
};

export default ({ children }: LayoutProps) => {
  const params = useParams();
  const { displayNameKey, paperNameMappingData } = usePaperNameMapping();

  return (
    <div className='flex flex-col gap-4 sm:gap-0'>
      <div className='container justify-center'>{children}</div>
    </div>
  );
};

const NextBreadcrumb = () => {
  const params = useParams();
  const { language } = useAppStore();
  const pathname = usePathname();
  const { displayNameKey, paperNameMappingData } = usePaperNameMapping();

  switch (true) {
    case !!params.exerciseId:
      return (
        <>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink>Exercise</BreadcrumbLink>
          </BreadcrumbItem>
        </>
      );
    case !!params.topic:
      return (
        <>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink>{paperNameMappingData?.[params.topic as string]?.[displayNameKey]}</BreadcrumbLink>
          </BreadcrumbItem>
        </>
      );
    case !!params.difficulty:
      return (
        <>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink>{paperNameMappingData?.[params.difficulty as string]?.[displayNameKey]}</BreadcrumbLink>
          </BreadcrumbItem>
        </>
      );

    case pathname.includes('questions'):
      return (
        <>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink>{language === LanguageEnum.EN ? 'Questions' : '試題'}</BreadcrumbLink>
          </BreadcrumbItem>
        </>
      );
  }
};

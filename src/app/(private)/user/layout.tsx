'use client';
import { MessageSquareMore, SquareSigma } from 'lucide-react';
import moment from 'moment';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { menuItems } from '@/app/_components/AvatarAndMenu';
import Footer from '@/app/_components/Footer';
import Header from '@/app/_components/Header';
import ChatBot from '@/components/ChatBot';
import { useLanguage } from '@/components/LanguageButton';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { buttonVariants } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { useUserAnswer } from '@/hooks';
import { cn } from '@/lib/utils';

export type LayoutProps = {
  children: React.ReactNode;
};

export default ({ children }: LayoutProps) => {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const pathname = usePathname();

  useLanguage();

  return (
    <div className='flex flex-col items-center gap-6'>
      <Header />
      <div className='container px-2'>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href='/'>DSE00</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink>我的記錄</BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <div className='container justify-center gap-20 flex px-2 items-start min-h-[72vh]'>
        <div className='gap-6 hidden sm:grid'>
          <div className='relative'>
            <Image
              src='/owl3.png'
              alt='Owl'
              width={10}
              height={10}
              className='absolute top-[-30px] right-0  w-[60px]'
            />
          </div>
          <Calendar
            mode='single'
            selected={date}
            onSelect={setDate}
            className='rounded-md border'
            components={{ DayContent: CustomDay }}
          />
          {[
            ...menuItems,
            {
              smallIcon: <MessageSquareMore />,
              title: '我的討論',
              href: '/user/discussion',
            },
            {
              smallIcon: <SquareSigma />,
              title: '練習本',
              href: '/user/notebook',
            },
          ].map((item, index) => (
            <Link
              key={item.title}
              href={item.href}
              className={cn(
                buttonVariants({ variant: pathname === item.href ? 'default' : 'ghost' }),
                'grid grid-cols-3'
              )}
            >
              <span className='mr-2'>{item.smallIcon}</span>
              <span>{item.title}</span>
            </Link>
          ))}
        </div>

        <div className='grow'>{children}</div>
      </div>
      <Footer />
      <ChatBot />
    </div>
  );
};

const CustomDay = ({ date, displayMonth }: { date: Date; displayMonth: Date }) => {
  const { userAnswersData } = useUserAnswer();

  const isSpecialDay = userAnswersData?.find(
    d => moment(d.createdAt).format('YYYY-MM-DD') === moment(date).format('YYYY-MM-DD')
  );

  return <span className={isSpecialDay && 'rounded-full border-green-600 border-b-2 w-6'}>{date.getDate()}</span>;
};

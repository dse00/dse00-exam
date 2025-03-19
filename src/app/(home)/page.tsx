import {
  Atom,
  Banknote,
  BicepsFlexed,
  ClipboardList,
  Cpu,
  Earth,
  History,
  NotebookPen,
  Pyramid,
  Scale,
  Sparkle,
  TreePine,
} from 'lucide-react';
import { cookies } from 'next/headers';
import Image from 'next/image';
import Link from 'next/link';

import ChatBot from '@/components/ChatBot';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import UnderLineText from '@/components/UnderLineText';
import { COOKIES_KEY } from '@/constants';
import { cn, sortFunc } from '@/lib/utils';
import services from '@/services';
import { LastQuestionType } from '@/types/question';

import { AddOilSlogan } from '../_components/AddOilSlogan';
import Header from '../_components/Header';
import LastQuestionContinueCard from '../_components/LastQuestionContinueCard';
import LeaderBoards from '../_components/LeaderBoards';

const subjects = [
  {
    name: '數學',
    key: 'maths',
    icon: <Pyramid />,
    theme: 'default',
    iconStroke: 'stroke-gray-600',
    buttonFill: 'bg-gray-500',
    textColor: 'text-gray-800',
  },
  {
    name: '化學',
    key: 'chem',
    icon: <Atom />,
    theme: 'default',
    iconStroke: 'stroke-rose-600',
    buttonFill: 'bg-rose-500',
    textColor: 'text-rose-800',
  },
  {
    name: '生物',
    key: 'bio',
    icon: <TreePine />,
    theme: 'default',
    iconStroke: 'stroke-emerald-600',
    buttonFill: 'bg-emerald-500',
    textColor: 'text-emerald-800',
  },
  {
    name: '物理',
    key: 'phys',
    icon: <Scale />,
    theme: 'default',
    iconStroke: 'stroke-sky-600',
    buttonFill: 'bg-sky-500',
    textColor: 'text-sky-800',
  },
  {
    name: '經濟',
    key: 'econ',
    icon: <Banknote />,
    theme: 'default',
    iconStroke: 'stroke-yellow-600',
    buttonFill: 'bg-yellow-500',
    textColor: 'text-yellow-800',
  },
  {
    name: 'BAFS',
    key: 'bafs',
    icon: <ClipboardList />,
    theme: 'default',
    iconStroke: 'stroke-stone-600',
    buttonFill: 'bg-stone-500',
    textColor: 'text-stone-800',
  },
  {
    name: 'ICT',
    key: 'ict',
    icon: <Cpu />,
    theme: 'default',
    iconStroke: 'stroke-slate-600',
    buttonFill: 'bg-slate-500',
    textColor: 'text-slate-800',
  },
  {
    name: '地理',
    key: 'geog',
    icon: <Earth />,
    theme: 'default',
    iconStroke: 'stroke-lime-600',
    buttonFill: 'bg-lime-500',
    textColor: 'text-lime-800',
  },
];

const HomePage = async () => {
  const subjectsData = await services.getHomeContent();
  const cookiesStore = await cookies();

  const lastQuestions: LastQuestionType[] = Object.keys(subjectsData)
    .map(subjectKey => JSON.parse(cookiesStore.get(COOKIES_KEY.LAST_QUESTIONS + subjectKey)?.value || '{}'))
    .filter(question => question.href)
    .toSorted((a, b) => sortFunc(b)(a)); // sort the last questions by date

  return (
    <div className='relative overflow-x-hidden'>
      <Image
        src='/owl4.png'
        alt='Owl'
        width={100}
        height={100}
        className='absolute hover:right-[-10px] right-[-35px] sm:top-[400px] top-[250px] z-50 -rotate-[90deg] transition-all'
      />
      <div className='z-10 relative'>
        <Header />
      </div>

      {/* background */}
      <div className='bg-main skew-y-6 h-[700px] z-0 -translate-y-60 absolute top-0 right-0 w-full' />
      <div className='bg-light_brown -skew-y-6 h-[450px] z-0  absolute top-[840px] right-0 w-full' />

      <div className='relative text-white mx-auto container sm:py-20 py-10 grid sm:grid-cols-2 gap-10 px-2'>
        <div className=''>
          {lastQuestions.length ? (
            <div className='grid gap-10 max-w-screen'>
              <h1 className='sm:text-4xl text-2xl font-bold leading-[4.2rem] flex gap-3 items-center'>
                <History size={30} />
                <span>繼續上次...</span>
              </h1>

              <div className='flex opacity-95 gap-4 overflow-x-scroll '>
                {lastQuestions.map((lastQuestion, i) => (
                  <LastQuestionContinueCard key={lastQuestion.href} lastQuestion={lastQuestion} />
                ))}
              </div>
            </div>
          ) : (
            <div className='flex flex-col gap-6 items-start'>
              <h1 className='sm:text-5xl text-4xl font-bold leading-[4.2rem]'>
                <span className='font-mono'>AI</span> 奪星新方法
              </h1>
              <p className='opacity-95 leading-9 sm:pr-20 text-lg tracking-wider'>
                透過
                <UnderLineText text='人工智能' />及
                <UnderLineText text='大量的試題庫' />
                為同學提供不同難度的題目，並分析你的弱項， <UnderLineText text='從錯誤中學習' />
                ，比別人大大提升學習效率，進步更快！
              </p>
              <div className='flex gap-8 flex-col sm:flex-row items-center w-full'>
                <Button variant={'secondary'} asChild size={'xl'} className=''>
                  <Link href='/maths'>
                    <BicepsFlexed />
                    <span>搶先操練</span>
                    <span className='-scale-x-100'>
                      <BicepsFlexed />
                    </span>
                  </Link>
                </Button>
                <AIHomeButton />
              </div>
            </div>
          )}
        </div>

        <div className=' text-black py-4 px-6 rounded-3xl bg-[#ffffffdd] shadow-xl h-[230px]'>
          <LeaderBoards readOnly />
        </div>
      </div>
      <div className='grid grid-cols-2 container mx-auto mt-10 sm:mt-0'>
        {subjects.map((subject, i) => (
          <div className='relative z-10 sm:py-10' key={subject.name}>
            <div
              className={cn('container mx-auto flex items-center h-80 justify-between flex-col sm:flex-row', {
                'sm:flex-row-reverse': i % 2 === 0,
              })}
            >
              <div className='sm:p-20 grid gap-10'>
                <h1 className={cn('text-5xl font-black', subject.textColor)}>{subject.name}</h1>
                <div className='flex'>
                  <Badge variant={'outline'}>共 {subjectsData[subject.key]?.numberOfquestions || 0} 題</Badge>
                </div>
                <Button size='xl' asChild className={subject.buttonFill}>
                  <Link href={subject.key}>
                    <span>開始操練</span>
                    <NotebookPen />
                  </Link>
                </Button>
              </div>

              <>
                {{
                  ...subject.icon,
                  props: {
                    className: cn(subject.iconStroke, 'hidden sm:block hover:scale-105 transition'),
                    size: 210,
                  },
                }}
              </>
            </div>
          </div>
        ))}
        <AddOilSlogan className='text-gray-500 pb-10 px-2' />
      </div>
      {/* <ThankYouSupporters /> */}
      <ChatBot />
    </div>
  );
};
export default HomePage;

export const AIHomeButton = () => (
  <Button size={'xl'} className='bg-gradient-to-r from-cyan-500 to-blue-500'>
    <Link href='/ai' className='flex items-center gap-2'>
      <Sparkle />
      製作 <span className='font-mono'>AI</span> 筆記
      <Sparkle />
    </Link>
  </Button>
);

export const ThankYouSupporters = () => {
  return (
    <div className='p-10 rounded-xl flex flex-col items-center gap-4 relative'>
      {/* background */}
      <div className='bg-light_brown skew-y-6 h-[450px] z-0  absolute top-0  right-0 w-full' />

      <div className='relative'>
        <h1 className='text-3xl font-bold'>感謝以下訂閱者支持</h1>
        <div className='flex gap-4' />
      </div>
    </div>
  );
};

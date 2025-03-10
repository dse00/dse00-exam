'use server';
import { NotebookPen } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import LeaderBoards from '@/app/_components/LeaderBoards';
import TopicCard from '@/app/_components/TopicCard';
import { AIHomeButton } from '@/app/(home)/page';
import { CheatCardDemo } from '@/app/(private)/user/ai/page';
import ScoreStatementSection from '@/app/(private)/user/score-sheet/_components/ScoreStatementSection';
import LanguageButton from '@/components/LanguageButton';
import ScoreSheetButton from '@/components/ScoreSheetButton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import services from '@/services';
import { UserAnswerType } from '@/types/userAnswer';

import QuestionCard from '../[subject]/questions/_components/QuestionCard';
import { Plan1Card, Plan2Card } from '../membership/_component/PlanCard';
import ClientSetCookies from './_components/ClientSetCookies';
import { GuideBody, GuideCard, GuideDescription, GuideImage, GuideTitle } from './_components/guide';
import { difficultyData, menuItems, questionData, subject, userAnswerData } from './data';

export default async () => {
  const [recordItem, menuItem] = [menuItems[0], menuItems[1]];

  const [plan1, plan2] = await services.getPlans();

  return (
    <div className='pb-20'>
      <div className='text-right hidden'>
        <LanguageButton />
      </div>
      <div className='grid gap-20'>
        <p className='text-center text-2xl font-bold py-10'>如何使用DSE00 exam，有系統地打好 DSE 根基？</p>
        <ChooseTopic />
        <ChooseDifficulty />
        <DoQuestion />
        <CheckScoreSheet menuItem={menuItem} />
        <RedoWrongQuestions recordItem={recordItem} />
        <GoAiNote />
        <GoRanking />
        <GoSubscription plan1={plan1} plan2={plan2} />
      </div>
      <ClientSetCookies />
    </div>
  );
};

const ChooseTopic = () => (
  <GuideCard>
    <GuideBody>
      <GuideTitle>1. 挑選一個科目</GuideTitle>
      <GuideDescription>
        <p>DSE00 exam 一共有五個科目，每個科目都有不同的課題和難度等級，你可以根據自己的需要選擇。</p>
        <p>中四五的同學建議先操練課題， 中六的同學操練難度。</p>
      </GuideDescription>
    </GuideBody>
    <GuideImage className='w-80 p-20 grid gap-10 bg-white rounded-xl shadow-[0_0_24px_#44444422] '>
      <h1 className={cn('text-5xl font-black', subject.textColor)}>{subject.name}</h1>
      <div className='flex'>
        <Badge variant={'outline'}>共 540 題</Badge>
      </div>
      <Button size='xl' asChild className={subject.buttonFill}>
        <Link href={subject.key}>
          <span>開始操練</span>
          <NotebookPen />
        </Link>
      </Button>
    </GuideImage>
  </GuideCard>
);

const ChooseDifficulty = () => (
  <GuideCard>
    <GuideBody className='max-w-md'>
      <GuideTitle>2. 挑選一個課題或難度</GuideTitle>
      <GuideDescription>
        <p>每個科目都有不同的課題和難度。</p>
        <p>如何目標是 Lv4 ，可以操練 Easy 和 Medium 的題目。</p>
        <p>如果目標是 Lv5 以上，並具有一定基礎，可以直接混合操練。</p>
      </GuideDescription>
    </GuideBody>
    <div className='flex gap-10'>
      <GuideImage className='flex gap-10'>
        <TopicCard
          exam={{
            path: './maths/NumberFunctionIndices',
            topic: 'NumberFunctionIndices',
            displayName: 'Number, Function, Indices',
            displayNameTc: '數字、函數、指數',
            numberOfquestions: 107,
          }}
        />
      </GuideImage>
      <GuideImage>
        <TopicCard exam={difficultyData} styles={'text-yellow-500'} isFeatured />
      </GuideImage>
    </div>
  </GuideCard>
);

const DoQuestion = () => (
  <GuideCard>
    <GuideBody>
      <GuideTitle>3. 開始操題！</GuideTitle>
      <GuideDescription className='max-w-sm'>
        操題紀錄會自動保存，你可以隨時回來繼續。 在討論中可以看到其他同學的答題情況，並且和他們一起討論。
      </GuideDescription>
    </GuideBody>
    <QuestionCard question={questionData} questionNo={45} />
  </GuideCard>
);

const CheckScoreSheet = ({ menuItem }: { menuItem: { title: string; icon: string; href: string } }) => (
  <GuideCard>
    <GuideBody className='max-w-sm'>
      <GuideTitle>4. 查看成績表</GuideTitle>
      <GuideDescription>
        你可以看到自己的答題情況，打開成績表能看到詳細的答題分佈，並且知道自己哪個課題做得好，哪裡做得不好。
        持續操練，你的成績會逐漸提高。
      </GuideDescription>
    </GuideBody>
    <div className='grow flex flex-col gap-10'>
      <GuideImage className='flex items-center gap-10'>
        <ScoreSheetButton />
        <Link href={menuItem.href} className='flex flex-col items-center gap-2 p-2 bg-gray-100 rounded-lg w-20'>
          <Image src={menuItem.icon} alt='' className='w-10 h-10' width={40} height={40} />
          <span className='text-xs'>{menuItem.title}</span>
        </Link>
      </GuideImage>
      <GuideImage className='bg-white shadow-lg sm:px-8 px-2 grid gap-10 rounded-xl'>
        <ScoreStatementSection answersData={userAnswerData as UserAnswerType[]} />
      </GuideImage>
    </div>
  </GuideCard>
);

const RedoWrongQuestions = ({ recordItem }: { recordItem: { title: string; icon: string; href: string } }) => (
  <GuideCard>
    <GuideBody>
      <GuideTitle className='shrink-0 w-60'>5. 重做錯的題目</GuideTitle>
      <GuideDescription>
        重做錯的題目可以加深印象，並且提高對題目的理解。你可以在「我的記錄」篩選做錯的題目，然後再重覆練習。
      </GuideDescription>
    </GuideBody>
    <div className='grid gap-10 grow'>
      <GuideImage className='flex items-center gap-10'>
        <Link href={recordItem.href} className='flex flex-col items-center gap-2 p-2 bg-gray-100 rounded-lg w-20'>
          <Image src={recordItem.icon} alt='' className='w-10 h-10' width={40} height={40} />
          <span className='text-xs'>{recordItem.title}</span>
        </Link>
      </GuideImage>
      <GuideImage className='relative grow h-full'>
        <Image src={'/images/record.png'} alt='' width={1000} height={1000} />
      </GuideImage>
    </div>
  </GuideCard>
);

const GoAiNote = () => (
  <GuideCard>
    <GuideBody>
      <GuideTitle className='shrink-0 w-60'>6. 用 AI 筆記來温習</GuideTitle>
      <GuideDescription>AI 筆記會按照你做錯的題目生成筆記，節省你翻書本的時間，更有效地溫習。</GuideDescription>
    </GuideBody>
    <div className='grid gap-10 grow'>
      <GuideImage className='flex items-center gap-10'>
        <AIHomeButton />
      </GuideImage>
      <GuideImage className='flex items-center gap-10'>
        <CheatCardDemo />
      </GuideImage>
    </div>
  </GuideCard>
);

const GoRanking = () => (
  <GuideCard>
    <GuideBody className='max-w-md'>
      <GuideTitle className='w-60'>6. 互相競賽，遇強越強</GuideTitle>
      <GuideDescription>你可以看到自己的排名，和其他同學比較，看看自己在哪裡，並且和他們一起進步。</GuideDescription>
    </GuideBody>
    <GuideImage className='grow'>
      <LeaderBoards />
    </GuideImage>
  </GuideCard>
);

const GoSubscription = ({ plan1, plan2 }: { plan1: any; plan2: any }) => (
  <GuideCard>
    <GuideBody className='max-w-md'>
      <GuideTitle className='w-60'>7. 訂閱 DSE00+ 解鎖更多功能</GuideTitle>
      <GuideDescription>
        <p>訂閱 DSE00+ 能解鎖更多題目，無限生成更多自制試卷，更有效地準備考試。</p>
      </GuideDescription>
    </GuideBody>
    <GuideImage className='grid grid-cols-2'>
      <Plan1Card plan={plan1} />
      <Plan2Card plan={plan2} />
    </GuideImage>
  </GuideCard>
);

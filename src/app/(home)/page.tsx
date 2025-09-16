import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import services from '@/services';
import { HomeContentType } from '@/types/question';
import { SubjectType } from '@/types/subject';

import Header from '../_components/Header';
import { useSubject } from './hook';

const HomePage = async () => {
  const subjectsData = await services.getHomeContent();
  const { subjects } = useSubject();

  return (
    <div className='relative overflow-x-hidden'>
      <div className='z-10 relative'>
        <Header />
      </div>

      <HeroBanner />

      <div className='grid grid-cols-2 lg:grid-cols-4 gap-10 container mx-auto mt-10 sm:mt-0'>
        {subjects.map((subject, i) => (
          <SubjectCard key={subject.name} subjectsData={subjectsData} subject={subject} />
        ))}
      </div>
    </div>
  );
};
export default HomePage;

export const ThankYouSupporters = () => {
  return (
    <div className='p-10 rounded-xl flex flex-col items-center gap-4 relative'>
      {/* background */}
      <div className='relative'>
        <h1 className='text-3xl font-bold'>感謝以下訂閱者支持</h1>
        <div className='flex gap-4' />
      </div>
    </div>
  );
};

const SubjectCard = ({ subject, subjectsData }: { subject: SubjectType; subjectsData: HomeContentType }) => {
  return (
    <div className='relative border rounded-3xl'>
      <div className={cn('container mx-auto flex items-center justify-between flex-col sm:flex-row')}>
        <div className='p-10 grid gap-10'>
          <h1 className={cn('text-4xl font-black')}>{subject.name}</h1>
          <div className='flex'>
            <Badge variant={'outline'}>共 {subjectsData[subject.key]?.numberOfquestions || 0} 題</Badge>
          </div>
          <Button size='xl' asChild>
            <Link href={subject.key}>
              <span>開始</span>
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

const HeroBanner = () => {
  return (
    <div className='relative mx-auto container sm:py-20 py-10  px-2 text-center'>
      <h1 className='sm:text-5xl text-4xl font-bold leading-[4.2rem]'>DSE 奪星新方法</h1>
      <p className='text-lg tracking-wider mt-10'>為同學提供不同難度的題目，進步更快！</p>
    </div>
  );
};

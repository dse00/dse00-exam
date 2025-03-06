import CheatCard, { CheatType } from '@/app/(private)/user/cheatsheet/_components/CheatCard';
import { DEMO_CHEATSHEET } from '@/hooks/use-cheatsheet';

export default () => {
  return (
    <div className='bg-white p-10 rounded-lg shadow space-y-20'>
      {DEMO_CHEATSHEET.map((content: CheatType) => (
        <CheatCard content={content} key={content.questionNo} />
      ))}
    </div>
  );
};

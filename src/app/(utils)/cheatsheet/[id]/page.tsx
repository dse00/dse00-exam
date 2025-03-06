import CheatCard, { CheatType } from '@/app/(private)/user/cheatsheet/_components/CheatCard';
import services from '@/services';
import { UrlParams } from '@/types';

export default async ({ params }: UrlParams<'id'>) => {
  const id = (await params).id as string;
  const cheatSheetData = await services.getCheatSheet(id);

  return (
    <div className='bg-white p-10 rounded-lg shadow space-y-20'>
      {JSON.parse(cheatSheetData.content).map((content: CheatType) => (
        <CheatCard content={content} key={content.questionNo} />
      ))}
    </div>
  );
};

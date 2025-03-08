import { ArrowBigRight, Lightbulb, Pencil, Sparkle } from 'lucide-react';

import { Badge } from '@/components/ui/badge';

export default ({ content }: { content: CheatType }) => {
  return (
    <div key={content.questionNo} className='flex flex-col gap-4 items-start break-inside-avoid'>
      <Badge variant={'secondary'}>{content.questionNo}</Badge>
      <h2 className='font-bold flex items-center gap-4'>
        <Pencil fill='oklch(0.897 0.196 126.665)' />
        {content.title}
      </h2>
      <div className='ml-20 border p-3 rounded border-dashed text-sm'>
        <h3 className='font-bold'>Question Summary</h3>
        {content.summary.map((s, i) => (
          <div key={s}>
            <p className='flex items-center gap-4'>
              <ArrowBigRight fill='oklch(0.892 0.058 10.001)' />
              {s}
            </p>
          </div>
        ))}
      </div>
      <div className='ml-10'>
        <h3 className='font-bold text-sm'>Key Concepts</h3>
        <div className='rounded-lg space-y-2'>
          {content.key_concepts.map((k, i) => (
            <p key={k} className='flex items-center gap-4'>
              <Sparkle fill='oklch(0.945 0.129 101.54)' />
              {k}
            </p>
          ))}
        </div>
      </div>
      <div className='ml-10 bg-neutral-50 p-4 rounded-lg space-y-3 max-w-[600px] shadow'>
        {content.takeaway.map((t, i) => (
          <p key={t} className='flex items-center gap-4'>
            <Lightbulb fill='oklch(0.945 0.129 101.54)' className='shrink-0' />
            {t}
          </p>
        ))}
      </div>
    </div>
  );
};

export type CheatType = {
  questionNo: string;
  title: string;
  summary: string[];
  key_concepts: string[];
  takeaway: string[];
};

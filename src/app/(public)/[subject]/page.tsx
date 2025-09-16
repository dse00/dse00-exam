import TopicCard from '@/app/_components/TopicCard';
import services from '@/services';

import FeatureCard from '../../_components/FeatureCard';

export default async function SubjectPage({ params }: { params: Promise<{ subject: string }> }) {
  const p = await params;

  const { paperBySubjects, paperByTopic, paperByDifficulty } = await services.getContent(p.subject);

  return (
    <main className='container mx-auto'>
      <div className='grid gap-10'>
        {/* Featured */}

        <div className='grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4'>
          <FeatureCard exam={paperBySubjects[0]} styles='text-3xl font-black' subject={p.subject} />

          {[...paperByTopic, ...paperByDifficulty].map(subject => (
            <TopicCard key={subject.displayName} exam={subject} mode='topic' />
          ))}
        </div>
      </div>
    </main>
  );
}

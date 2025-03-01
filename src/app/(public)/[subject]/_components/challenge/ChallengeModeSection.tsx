import { Webhook } from 'lucide-react';

import styles from '../../index.module.css';
import ChallengeCard from './ChallengeCard';
import { tasks } from './data';

export default () => {
  return (
    <div className='container'>
      <h1 className={styles.title}>
        <Webhook />
        <span>挑戰模式</span>
      </h1>
      <div className='flex max-w-full overflow-x-auto gap-3 sm:gap-4 py-10'>
        {tasks.map(task => (
          <ChallengeCard key={task.key} task={task} />
        ))}
      </div>
    </div>
  );
};

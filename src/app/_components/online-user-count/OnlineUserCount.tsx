'use client';
import { useQuery } from '@tanstack/react-query';
import { UsersRound } from 'lucide-react';

import { QUERY_KEYS } from '@/constants';
import services from '@/services';

export default () => {
  const { onlineUserData } = useOnlineUserCount();

  if (!onlineUserData) return null;

  return (
    <div className='text-white flex items-center gap-2 group'>
      <div className='flex items-center gap-2 w-0 py-2 rounded-lg sm:group-hover:w-16 group-hover:w-0 transition-all truncate overflow-hidden'>
        線上人數
      </div>
      <UsersRound />
      <span className='font-bold'>{onlineUserData?.total_count}</span>
    </div>
  );
};

const useOnlineUserCount = () => {
  const { data: onlineUserData } = useQuery({
    queryKey: [QUERY_KEYS.ONLINE_USER_COUNT],
    queryFn: () => services.getOnlineUsers(),
  });

  return { onlineUserData };
};

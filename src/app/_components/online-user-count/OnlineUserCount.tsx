'use client';
import { useQuery } from '@tanstack/react-query';
import { UsersRound } from 'lucide-react';

import { QUERY_KEYS } from '@/constants';
import services from '@/services';

export default () => {
  const { onlineUserData } = useOnlineUserCount();

  return (
    <div className='text-white flex items-center gap-2 group'>
      <div className='flex items-center gap-2  px-4 py-2 rounded-lg scale-x-0 group-hover:scale-x-100 transition-transform'>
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

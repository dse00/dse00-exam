'use client';
import { useQuery } from '@tanstack/react-query';
import { LoaderCircle } from 'lucide-react';
import { NextPage } from 'next';
import Image from 'next/image';
import { useParams } from 'next/navigation';

import SubscriptionCard from '@/components/SubscriptionCard';
import services from '@/services';

import ReturnHomeButton from './_components/ReturnHomeButton';

type props = {
  params: Promise<{
    subscriptionId: string;
  }>;
};

const MembershipPaymentSuccessPage: NextPage<props> = ({ params }) => {
  const subscriptionId = useParams().subscriptionId;

  const { data: subscriptionData, isLoading } = useQuery({
    queryKey: ['subscription', subscriptionId],
    queryFn: () => services.getSubscription(subscriptionId as string),
    enabled: !!subscriptionId,
  });

  if (isLoading || !subscriptionData) {
    return (
      <div className='flex items-center justify-center h-[70vh] flex-col gap-10'>
        <LoaderCircle size={50} className='animate-spin' />
        <h1 className='text-xl'>快完成了</h1>
      </div>
    );
  }

  return (
    <div className='container flex flex-col items-center mt-20 gap-10'>
      <div className='flex flex-col items-center justify-between max-w-4xl w-full gap-20'>
        <SubscriptionCard subscription={subscriptionData} />

        <div className='flex flex-col items-center gap-10'>
          <Image src='/owl2.png' alt='Owl' width={100} height={100} />

          <div className='flex flex-col items-center gap-2'>
            <h1 className='text-3xl'>多謝支持</h1>
            <span>付款已記錄</span>
          </div>
          <p className='w-80 text-center text-gray-400 text-sm'>
            我們會在 3 個工作天內處理你的付款，在此之前，你可以開始使用 <span className='type-round'>DSE00 +</span>
          </p>
          <ReturnHomeButton />
        </div>
      </div>
    </div>
  );
};

export default MembershipPaymentSuccessPage;

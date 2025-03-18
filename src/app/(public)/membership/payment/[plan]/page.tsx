import { NextPage } from 'next';
import { cookies } from 'next/headers';
import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import * as R from 'ramda';

import { SearchParams } from '@/app/(public)/[subject]/questions/page';
import { buttonVariants } from '@/components/ui/button';
import services from '@/services';
import { PlanType } from '@/types/plan';

import PaymentConfirmDialog from './_components/PaymentConfirmDialog';

type props = {
  params: Promise<{ plan: string }>;
  searchParams: SearchParams;
};

const MembershipPaymentPage: NextPage<props> = async ({ params, searchParams }) => {
  const param = await params;
  const query = await searchParams;

  const { upgrade: upgradeFrom } = query;

  const [currentPlan, upgradeFromPlan] = await Promise.all([
    services.getPlan(param.plan),
    services.getPlan(upgradeFrom as string),
  ]);

  const cookieStore = await cookies();

  const token = cookieStore.get('token');

  let referer = JSON.parse(cookieStore.get('referer')?.value ?? '{}');

  const user = await services.getUserProfile(token?.value as string);

  if (referer.referer === user.user) {
    referer = {};
  }

  if (!token) {
    return redirect('/');
  }

  console.log('referer', referer, R.isNotEmpty(referer));

  return (
    <div>
      {/* referer */}

      <div className='bg-white rounded-lg shadow-lg sm:my-32 mb-10 flex flex-col lg:flex-row justify-between overflow-hidden'>
        <div className='p-10 grid gap-10'>
          <h1 className='sm:text-3xl text-2xl text-center sm:text-start font-bold'>使用 PayMe 掃描此 PayCode</h1>
          <div className='flex justify-between gap-10 items-stretch flex-col sm:flex-row'>
            <div className='flex justify-center items-center'>
              <Image src={'/images/paycode.jpg'} alt='PayMe QR Code' width={300} height={300} priority />
            </div>
            <div className='border-[0.5px] hidden sm:block' />
            <div className='flex flex-col justify-between gap-4 py-10'>
              <div className='flex'>
                <span className='mr-8'>1.</span>
                <span>打開 PayMe 應用程式，掃描這個 PayCode</span>
              </div>
              <div className='flex'>
                <span className='mr-8'>2.</span>
                <span> 輸入金額</span>
                <span className='ml-1'>${currentPlan?.price}</span>
              </div>
              <div className='flex'>
                <span className='mr-8'>3.</span>
                <p>
                  <span> 在 PayMe 信息中輸入您的</span>
                  <span className='font-bold'> 電子郵件地址</span>
                </p>
              </div>
              <div className='flex'>
                <span className='mr-8'>4.</span>確認付款，並保存截圖以供日後查閱
              </div>
            </div>
          </div>
        </div>
        <div className='bg-light_brown p-10 min-w-80 flex flex-col lg:pb-20 pb-10 gap-10 lg:gap-0 '>
          <div className='grow flex flex-col gap-4'>
            <div className='flex justify-between  font-medium'>
              <h2 className='typo-round'>{currentPlan?.name}</h2>
              <span>${currentPlan?.price}</span>
            </div>
            {R.isNotEmpty(referer) && (
              <div>
                <div className='flex justify-between  font-medium'>
                  <h2 className='typo-round'>1 個月</h2>
                  <span>$0</span>
                </div>
                <span className='text-sm text-neutral-500'>好友邀請： {referer.name}</span>
              </div>
            )}

            {upgradeFromPlan && (
              <div>
                <span className='text-sm text-neutral-500'>原先計劃的延伸</span>

                <div className='flex justify-between  font-medium'>
                  <h2 className='typo-round'>- 升級</h2>
                  <span>-${upgradeFromPlan.price}</span>
                </div>
              </div>
            )}
          </div>
          <div className='flex justify-between font-black'>
            <span> 總付款額</span>
            <span className='text-2xl'>${(currentPlan?.price ?? 0) - (upgradeFromPlan?.price ?? 0)}</span>
          </div>
        </div>
      </div>
      <div className='flex gap-10 justify-end'>
        <Link href={'/membership'} className={buttonVariants({ variant: 'ghost' })}>
          返回
        </Link>
        <PaymentConfirmDialog
          currentPlan={currentPlan as PlanType}
          referer={referer}
          upgradeFromPlan={upgradeFromPlan}
        />
      </div>
    </div>
  );
};

export default MembershipPaymentPage;

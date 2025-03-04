import { Metadata } from 'next';
import Image from 'next/image';

import ReferCode from './_components/ReferCode';
import ShareButtons from './_components/ShareButtons';

export const metadata: Metadata = {
  title: '邀請碼 - DSE00 exam',
};

export default () => {
  return (
    <div className='flex flex-col items-center py-10 gap-14'>
      <h1 className='text-2xl font-bold'>邀請碼</h1>
      <ReferCode />
      <ShareButtons />
      <Benefits />
      <div>
        <Image src='/owl.png' width={80} height={80} alt='owl' />
      </div>
    </div>
  );
};

const Benefits = () => {
  return (
    <div>
      <div className='grid gap-4 text-lg'>
        <p>邀請好友加入 DSE00+，好友成功訂閱後，</p>
        <p>你和好友都會獲得額外 1 個月免費訂閱。</p>
        <p className='text-sm text-neutral-400'>*邀請者本身需為訂閱會員(現在或曾經)</p>
      </div>
    </div>
  );
};

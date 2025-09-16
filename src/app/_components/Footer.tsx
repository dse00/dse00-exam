import { FC } from 'react';

type props = {};
const Footer: FC<props> = () => {
  return (
    <footer className='w-full px-2 py-10'>
      <div className='container mx-auto'>
        <div className='flex gap-7 text-sm text-gray-500 flex-col sm:flex-row'>
          <span>© 2025 DSE QB</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

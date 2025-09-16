'use client';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useUser } from '@/hooks';
import { useAppStore } from '@/store';

export function LoginDialog() {
  const { loginDialogOpen, setLoginDialogOpen } = useAppStore();
  const pathname = usePathname();

  const [credentials, setCredentials] = useState({ email: '', password: '' });

  const { loginUser } = useUser();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    loginUser(credentials);
  }

  const onCredentialsInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    const index = e.target.dataset.index as any;
    setCredentials({ ...credentials, [index]: value });
  };

  return (
    <Dialog open={loginDialogOpen} onOpenChange={setLoginDialogOpen}>
      <DialogContent className='sm:max-w-[440px] p-0'>
        <Card className='border-0 shadow-none'>
          <CardHeader className='pb-4'>
            <CardTitle className='text-xl font-semibold text-center'>登入 DSE</CardTitle>
          </CardHeader>

          <form onSubmit={onSubmit}>
            <CardContent className='space-y-4'>
              <div className='space-y-2'>
                <Label htmlFor='email'>電郵地址</Label>
                <Input
                  id='email'
                  type='email'
                  placeholder='請輸入您的電郵地址'
                  value={credentials.email}
                  onChange={onCredentialsInput}
                  data-index='email'
                  className='h-11'
                />
              </div>
              <div className='space-y-2'>
                <Label htmlFor='password'>密碼</Label>
                <Input
                  id='password'
                  type='password'
                  placeholder='請輸入您的密碼'
                  value={credentials.password}
                  data-index='password'
                  onChange={onCredentialsInput}
                  className='h-11'
                />
              </div>
            </CardContent>

            <CardFooter className='flex flex-col space-y-3 pt-2'>
              <Button type='submit' className='w-full h-11' disabled={!credentials.email || !credentials.password}>
                登入
              </Button>
            </CardFooter>
          </form>
        </Card>
      </DialogContent>
    </Dialog>
  );
}

export default LoginDialog;

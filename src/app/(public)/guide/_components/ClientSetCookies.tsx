'use client';
import Cookies from 'js-cookie';
import { useEffect } from 'react';

export default () => {
  useEffect(() => {
    Cookies.set('guide', 'true', {
      expires: 365,
    });
  }, []);

  return <></>;
};

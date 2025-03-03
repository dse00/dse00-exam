'use client';

import { usePaperNameMapping } from '@/hooks/usePaperNameMapping';

export default ({ name }: { name?: string }) => {
  const { getPaperNameByLang } = usePaperNameMapping();

  if (!name) return '全港';

  return getPaperNameByLang(name);
};

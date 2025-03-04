import moment from 'moment';
import React from 'react';

import { ChartConfig } from '@/components/ui/chart';
import { UserAnswerType } from '@/types/userAnswer';

import { sortFunc } from './utils';

export const useChart = (answersData: UserAnswerType[]) => {
  const chartData = Object.entries(
    Object.groupBy(answersData?.toSorted((a, b) => sortFunc(a)(b)) ?? [], ({ createdAt }) =>
      moment(createdAt).format('YYYY-MM-DD')
    )
  ).map(([key, value]) => ({
    date: key,
    total: value?.length,
    maths: value?.filter(({ question }) => question.subject === 'maths').length,
    chem: value?.filter(({ question }) => question.subject === 'chem').length,
    phys: value?.filter(({ question }) => question.subject === 'phys').length,
    bio: value?.filter(({ question }) => question.subject === 'bio').length,
    econ: value?.filter(({ question }) => question.subject === 'econ').length,
    bafs: value?.filter(({ question }) => question.subject === 'bafs').length,
    user: new Set(value?.map(({ user }) => user)).size,
  }));

  const chartConfig = {
    views: {
      label: '完成',
    },
    total: {
      label: '總數',
      color: 'hsl(var(--chart-1))',
    },
    maths: {
      label: '數學',
      color: 'hsl(var(--chart-2))',
    },
    chem: {
      label: '化學',
      color: 'hsl(var(--chart-3))',
    },
    phys: {
      label: '物理',
      color: 'hsl(var(--chart-4))',
    },
    bio: {
      label: '生物',
      color: 'hsl(var(--chart-5))',
    },
    econ: {
      label: '經濟',
      color: 'hsl(var(--chart-1))',
    },
    bafs: {
      label: '企會',
      color: 'hsl(var(--chart-2))',
    },
    user: {
      label: '用戶',
      color: 'hsl(var(--chart-3))',
    },
  } satisfies ChartConfig;

  const subjects = ['maths', 'chem', 'phys', 'bio', 'econ'];

  const total = React.useMemo(
    () => ({
      total: chartData.reduce((acc, curr) => acc + (curr.total || 0), 0),
      maths: chartData.reduce((acc, curr) => acc + (curr.maths || 0), 0),
      chem: chartData.reduce((acc, curr) => acc + (curr.chem || 0), 0),
      phys: chartData.reduce((acc, curr) => acc + (curr.phys || 0), 0),
      bio: chartData.reduce((acc, curr) => acc + (curr.bio || 0), 0),
      econ: chartData.reduce((acc, curr) => acc + (curr.econ || 0), 0),
      bafs: chartData.reduce((acc, curr) => acc + (curr.bafs || 0), 0),
      user: chartData.reduce((acc, curr) => acc + (curr.user || 0), 0),
    }),
    [chartData]
  );

  return { chartData, chartConfig, total, subjects };
};

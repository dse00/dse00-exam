'use client';

import * as React from 'react';
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { useChart } from '@/lib/get-chart-data';
import { cn } from '@/lib/utils';
import { UserAnswerType } from '@/types/userAnswer';

export const description = 'An interactive bar chart';

export function ScoreDailyChart({
  answersData,
  simpleMode = false,
}: {
  answersData: UserAnswerType[];
  simpleMode?: boolean;
}) {
  const [activeChart, setActiveChart] = React.useState<keyof typeof chartConfig>('total');

  // 只顯示有作答的科目
  const subjects = Object.keys(Object.groupBy(answersData, ({ question }) => question.subject));

  const { chartConfig, chartData, total } = useChart(answersData);

  return (
    <Card className='border-none shadow-none p-0'>
      <CardHeader
        className={cn('flex flex-col items-stretch space-y-0 border-b p-0 sm:flex-row', {
          hidden: simpleMode,
        })}
      >
        <div className='flex flex-1 flex-col justify-center gap-1 py-5 sm:py-6'>
          <CardTitle>進度表</CardTitle>
          <CardDescription>記錄你每天的進步</CardDescription>
        </div>
        <div className='flex'>
          {['total', ...subjects].map(key => {
            const chart = key as keyof typeof chartConfig;

            return (
              <button
                key={chart}
                data-active={activeChart === chart}
                className='relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l data-[active=true]:bg-muted/50 sm:border-l sm:border-t-0 sm:px-8 sm:py-6'
                onClick={() => setActiveChart(chart)}
              >
                <span className='text-xs text-muted-foreground'>{chartConfig[chart]?.label}</span>
                <span className='text-lg font-bold leading-none sm:text-3xl'>
                  {total[key as keyof typeof total]?.toLocaleString()}
                </span>
              </button>
            );
          })}
        </div>
      </CardHeader>
      <CardContent
        className={cn('px-2', {
          'sm:p-6': !simpleMode,
        })}
      >
        <ChartContainer config={chartConfig} className='aspect-auto h-[250px] w-full'>
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey='date'
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={value => {
                const date = new Date(value);

                return date.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                });
              }}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  className='w-[150px]'
                  nameKey='views'
                  labelFormatter={value => {
                    return new Date(value).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    });
                  }}
                />
              }
            />
            <Bar dataKey={activeChart} fill={`var(--color-${activeChart})`} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

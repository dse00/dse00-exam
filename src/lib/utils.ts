import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { UserAnswerType } from '@/types/userAnswer';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const sortFunc = (a: any) => (b: any) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();

export const encodeId = (str: string | string[], redo?: boolean) =>
  btoa(JSON.stringify({ questionIds: Array.isArray(str) ? str.join(',') : str, redo }));

export const getExlicitAnswer = (userAnswersData: UserAnswerType[]): UserAnswerType[] => {
  const explicitData = Object.groupBy(userAnswersData, ans => ans.question._id);

  return Object.entries(explicitData).map(([questionId, answers]) => answers?.[0]) as UserAnswerType[];
};

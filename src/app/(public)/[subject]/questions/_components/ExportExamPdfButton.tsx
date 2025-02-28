'use client';

import { FileText } from 'lucide-react';
import { FC } from 'react';

import { Button } from '@/components/ui/button';
import { FREE_USER_QUOTA } from '@/constants';
import { useSubscription, useUser } from '@/hooks';
import { useUnsubscripbedQuota } from '@/hooks/use-unsubscripbed-quota';
import { useAppStore } from '@/store';
import { QuestionType } from '@/types/question';

type props = {
  questions?: QuestionType[];
  questionsId?: string[];
};

const ExportExamPdfButton: FC<props> = ({ questions, questionsId }) => {
  const { userData } = useUser();
  const { isActiveSubscription } = useSubscription();
  const { setLoginDialogOpen } = useAppStore();
  const { setUnsubscribeDialog } = useUnsubscripbedQuota();

  const href = '/pdf/exam-paper/' + btoa((questionsId || questions?.map(q => q._id))?.join('/') as string);
  const quotaName = '生成試卷 PDF';

  const toExportPdf = async () => {
    window.open(
      href,
      'exam-pdf', // Window name (optional, can be any string)
      'width=900,height=700,top=100,resizable=yes,scrollbars=yes'
    );
  };

  const handleOnClickPdf = () => {
    if (!userData) return setLoginDialogOpen(true);
    if (!isActiveSubscription)
      return setUnsubscribeDialog({
        workerFunction: toExportPdf,
        quotaType: 'exam-pdf',
        quota: FREE_USER_QUOTA.EXPORT_PDF_QUOTA_DAILY,
        quotaName,
        otherLimitMessage:
          !isActiveSubscription && (questions ?? questionsId ?? [])?.length > 10
            ? '查看超過 10 條暫時只供訂閱使用'
            : '',
      });

    return toExportPdf();
  };

  return (
    <>
      <Button onClick={handleOnClickPdf}>
        <FileText />
        {quotaName}
      </Button>
    </>
  );
};

export default ExportExamPdfButton;

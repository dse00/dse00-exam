'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { Sparkle } from 'lucide-react';
import { createContext, useContext, useState } from 'react';
import { ControllerRenderProps, useForm, UseFormReturn } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FREE_USER_QUOTA, LanguageEnum } from '@/constants';
import { useMyToast, useSubscription, useUser, useUserAnswer } from '@/hooks';
import useCheatsheet from '@/hooks/use-cheatsheet';
import { useUnsubscripbedQuota } from '@/hooks/use-unsubscripbed-quota';
import { usePaperNameMapping } from '@/hooks/usePaperNameMapping';
import { cn, getExlicitAnswer } from '@/lib/utils';
import { useAppStore } from '@/store';
import { CreateCheatSheetType } from '@/types/cheatsheet.type';

export default () => {
  return (
    <CreateFormContextProvider>
      <CreateFormDialog />
    </CreateFormContextProvider>
  );
};

const CreateFormDialog = () => {
  const { open, setOpen } = useCreateFormContext();
  const { isMaking } = useCheatsheet();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size={'xl'} className='bg-gradient-to-r from-cyan-500 to-blue-500' onClick={() => setOpen(true)}>
          <Sparkle
            className={cn({
              'animate-pulse': isMaking,
            })}
          />
          {isMaking ? '製作中' : '製作 AI 筆記'}
        </Button>
      </DialogTrigger>
      <DialogContent className=''>
        <DialogHeader>
          <DialogTitle>製作 AI 筆記</DialogTitle>
          <DialogDescription>選擇你想製作的科目，根據你答錯的題目筆記。</DialogDescription>
        </DialogHeader>
        <CreateForm />
      </DialogContent>
    </Dialog>
  );
};

const CreateForm = () => {
  const { form, onSubmit, selectedSubject, wrongAnswerSubjects } = useCreateFormContext();
  const { isMaking } = useCheatsheet();

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className=' space-y-6'>
        <FormLanguageField form={form} />
        <FormSubjectField form={form} wrongAnswerSubjects={wrongAnswerSubjects} />
        <FormTopicFields form={form} selectedSubject={selectedSubject} />
        <EstimateTime form={form} />
        <FormNameField form={form} />
        <Button
          type='submit'
          disabled={form.formState.isSubmitting || form.getValues('topics').length <= 0 || isMaking}
          className='bg-gradient-to-r from-cyan-500 to-blue-500'
        >
          <Sparkle />
          {isMaking ? '製作中' : '立即製作'}
        </Button>
      </form>
    </Form>
  );
};

const FormLanguageField = ({ form }: { form: UseFormReturn<z.infer<typeof FormSchema>, any, undefined> }) => {
  const { setLanguage } = useAppStore();

  const handleOnClick = (value: string, field: ControllerRenderProps<z.infer<typeof FormSchema>>) => {
    field.onChange(value);
    setLanguage(value === 'english' ? LanguageEnum.EN : LanguageEnum.TC);
    form.setValue('language', value);
  };

  return (
    <FormField
      control={form.control}
      name='language'
      render={({ field }) => (
        <FormItem>
          <FormLabel>語言</FormLabel>
          <FormControl>
            <Tabs defaultValue='english'>
              <TabsList>
                {[
                  {
                    value: 'english',
                    label: 'Eng',
                  },
                  {
                    value: '繁體中文',
                    label: '中',
                  },
                ].map(tab => (
                  <TabsTrigger key={tab.value} value={tab.value} onClick={() => handleOnClick(tab.value, field)}>
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

const FormSubjectField = ({
  form,
  wrongAnswerSubjects,
}: {
  form: UseFormReturn<z.infer<typeof FormSchema>, any, undefined>;
  wrongAnswerSubjects: string[];
}) => {
  const { getPaperNameByLang } = usePaperNameMapping();

  return (
    <FormField
      control={form.control}
      name='subject'
      render={({ field }) => (
        <FormItem>
          <FormLabel>科目</FormLabel>
          <FormControl>
            {wrongAnswerSubjects.length <= 0 ? (
              <FormDescription>你還沒有錯誤答案，快去做題目吧。</FormDescription>
            ) : (
              <div className='grid grid-cols-3 gap-3 w-full'>
                {wrongAnswerSubjects.map(subject => (
                  <div
                    key={subject}
                    onClick={() => {
                      field.onChange(subject);
                      form.setValue('name', getPaperNameByLang(subject));
                    }}
                    className={cn('cursor-pointer bg-neutral-50 p-4 items-center flex justify-center rounded shadow', {
                      'bg-neutral-200': field.value === subject,
                    })}
                  >
                    {getPaperNameByLang(subject)}
                  </div>
                ))}
              </div>
            )}
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
const FormTopicFields = ({
  form,
  selectedSubject,
}: {
  form: UseFormReturn<z.infer<typeof FormSchema>, any, undefined>;
  selectedSubject: string;
}) => {
  const { wrongAnswersGroupBySubject } = useUserAnswer();
  const { isActiveSubscription } = useSubscription();
  const { getPaperNameByLang } = usePaperNameMapping();

  if (!selectedSubject) return null;

  return (
    <FormField
      control={form.control}
      name='topics'
      render={() => (
        <FormItem>
          <div className='mb-4'>
            <FormLabel>Topic</FormLabel>
            <FormDescription>選擇主題，右邊是答錯題數。</FormDescription>
          </div>

          <div className=' grid gap-3'>
            {Object.entries(
              Object.groupBy(wrongAnswersGroupBySubject[selectedSubject as string] ?? [], a => a.question.topic)
            ).map(([topic, answers]) => (
              <FormField
                key={topic}
                control={form.control}
                name='topics'
                render={({ field }) => {
                  return (
                    <div>
                      <FormItem key={topic} className='flex flex-row items-start space-x-3 space-y-0'>
                        <FormControl>
                          <Checkbox
                            checked={field.value?.includes(topic)}
                            onCheckedChange={checked => {
                              return checked
                                ? field.onChange([...field.value, topic])
                                : field.onChange(field.value?.filter(value => value !== topic));
                            }}
                          />
                        </FormControl>
                        <FormLabel className='text-sm font-normal flex justify-between w-full'>
                          <span>{getPaperNameByLang(topic)} </span>
                          <span>{answers?.length}</span>
                        </FormLabel>
                      </FormItem>
                      {!isActiveSubscription &&
                        (answers?.length || 0) > FREE_USER_QUOTA.MAXIMUM_AI_NOTE_QUESTIONS &&
                        field.value?.includes(topic) && (
                          <p className='text-xs text-neutral-500 ml-7'>非訂閱會員生成最近10題的筆記</p>
                        )}
                    </div>
                  );
                }}
              />
            ))}
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

const EstimateTime = ({ form }: { form: UseFormReturn<z.infer<typeof FormSchema>, any, undefined> }) => {
  if (form.watch('topics').length <= 0) return null;

  return <p className='text-sm text-neutral-500'>預計時間 {form.getValues('topics').length} 分鐘</p>;
};

const FormNameField = ({ form }: { form: UseFormReturn<z.infer<typeof FormSchema>, any, undefined> }) => {
  return (
    <FormField
      control={form.control}
      name='name'
      render={({ field }) => (
        <FormItem>
          <FormLabel>筆記名字 (選擇填寫)</FormLabel>
          <FormControl>
            <Input {...field} className='input' placeholder='筆記名字' />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

const useCreateForm = () => {
  const { wrongAnswersGroupBySubject, userAnswersData = [] } = useUserAnswer();
  const [open, setOpen] = useState(false);
  const { setLoginDialogOpen } = useAppStore();
  const { userData } = useUser();
  const { isActiveSubscription } = useSubscription();
  const { setUnsubscribeDialog } = useUnsubscripbedQuota();

  const { successToast } = useMyToast();
  const { createCheatssheet } = useCheatsheet();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      subject: '',
      topics: [],
      name: '',
      language: 'english',
    },
  });

  const toCreateCheatssheet = (dto: CreateCheatSheetType) => {
    createCheatssheet(dto);
    successToast('AI 筆記製作中');
    form.reset();
    setOpen(false);
  };

  function onSubmit(data: z.infer<typeof FormSchema>) {
    // format DTO
    const { subject, topics, name, language } = data;

    const totalQuestion = topics
      .map(topic => getExlicitAnswer(userAnswersData).filter(a => a.question.topic === topic))
      .flat();

    const content = totalQuestion.map(a => ({
      question: a.question.text,
      explanation: a.question.explanation,
      questionNo: a.question.year + 'Q' + a.question.questionNo,
    }));

    if (!isActiveSubscription) {
      content.splice(FREE_USER_QUOTA.MAXIMUM_AI_NOTE_QUESTIONS);
    }

    const dto = {
      prompt: `generate content in ${language} ` + JSON.stringify(content),
      subject,
      name,
    };

    if (!userData) return setLoginDialogOpen(true);
    if (!isActiveSubscription)
      return setUnsubscribeDialog({
        quotaType: 'cheatsheet',
        workerFunction: () => toCreateCheatssheet({ ...dto, free: true }),
        quotaName: 'AI 筆記',
        day: 7,
        quota: FREE_USER_QUOTA.WEEKLY_AI_NOTE_QUOTA,
        // otherLimitMessage:
        //   data.topics.length > FREE_USER_QUOTA.MAXIMUM_AI_NOTE_TOPICS ? '未訂閱會員只能選擇一個 Topic' : undefined,
      });

    toCreateCheatssheet(dto);
  }

  const wrongAnswerSubjects = Object.keys(wrongAnswersGroupBySubject);

  const selectedSubject = form.watch('subject');

  return {
    form,
    onSubmit,
    wrongAnswerSubjects,
    selectedSubject,
    wrongAnswersGroupBySubject,
    FormSchema,
    open,
    setOpen,
  };
};

const FormSchema = z.object({
  subject: z.string(),
  topics: z.array(z.string()),
  name: z.string(),
  language: z.string(),
});

const createFormContext = createContext<{
  form: UseFormReturn<z.infer<typeof FormSchema>, any, undefined>;
  onSubmit: (data: z.infer<typeof FormSchema>) => void;
  wrongAnswerSubjects: string[];
  selectedSubject: string;
  wrongAnswersGroupBySubject: Record<string, any>;
  FormSchema: z.ZodObject<any, any, any>;
  open: boolean;
  setOpen: (a: boolean) => void;
} | null>(null);

const CreateFormContextProvider = ({ children }: { children: React.ReactNode }) => {
  const value = useCreateForm();

  if (!value) throw new Error('CreateFormContext must be used within a Provider');

  return <createFormContext.Provider value={{ ...value }}>{children}</createFormContext.Provider>;
};

const useCreateFormContext = () => {
  const context = useContext(createFormContext);
  if (!context) throw new Error('useCreateFormContext must be used within CreateFormContextProvider');

  return context;
};

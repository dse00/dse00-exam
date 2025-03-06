import { BaseDataType } from '.';

export type CreateCheatSheetType = { prompt: string; name: string; subject: string };

export type CheatSheetType = {
  content: string;
  name: string;
  status: string;
  subject: string;
} & BaseDataType;

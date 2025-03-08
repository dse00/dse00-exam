import { BaseDataType } from '.';

export type CreateCheatSheetType = { prompt: string; name: string; subject: string; free?: boolean };

export type CheatSheetType = {
  content: string;
  name: string;
  status: string;
  subject: string;
  free: boolean;
} & BaseDataType;

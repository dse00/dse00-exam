export type BaseDataType = {
  _id: string;
  createdAt: string;
  updatedAt: string;
};

export type UrlParams<T extends string, V = string> = { params: Promise<{ [K in T]: V }> };

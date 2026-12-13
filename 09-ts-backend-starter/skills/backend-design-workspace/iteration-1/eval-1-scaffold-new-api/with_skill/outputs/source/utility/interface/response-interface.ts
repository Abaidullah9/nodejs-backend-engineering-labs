export interface IResponse<T> {
  result: T | null;
  totalCount?: number;
  error?: string;
  errorCode?: number;
  token?: string;
}

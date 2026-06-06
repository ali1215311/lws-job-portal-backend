export interface IResponseData<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: unknown;
}

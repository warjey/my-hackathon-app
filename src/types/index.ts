export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

export interface APIresponse<T> {
  success: boolean;
  data: T;
  error?: string;
}


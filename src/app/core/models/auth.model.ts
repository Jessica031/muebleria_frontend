export type Role = 'Admistrador' | 'Cliente';

export interface LoginResponse {
  message: string;
  access_token: string;
  token_type: string;
  user: {
    id: number;
    email: string;
    name: string;
  };
  role: Role;
}

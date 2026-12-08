export type Role = 'Administrador' | 'Cliente';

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
export interface RegisterResponse {
  message: string;
  user: {
    id: number;
    email: string;
    name: string;
    apellido: string;
    password: string;
  };
  role: Role;
}

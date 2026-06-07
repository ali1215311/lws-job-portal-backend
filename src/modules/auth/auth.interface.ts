import type { Role } from "../../types";

interface IAuthCredentials {
  email: string;
  password: string;
}

export interface IRegisterPayload extends IAuthCredentials {
  role: Role;
}

export interface ILoginPayload extends IAuthCredentials {}

export interface IRegResponse {
  id: string;
  email: string;
  role: Role;
}

export interface IUserWithPassword {
  id: string;
  email: string;
  password: string;
  role: Role;
}

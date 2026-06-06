import type { Role } from "../../types";

export interface IRegPayload {
  email: string;
  password: string;
  role: Role;
}

export interface IRegResponse {
  id: string;
  email: string;
  role: Role;
}

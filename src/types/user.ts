export type UserRole = 'admin' | 'user';
export type TreatmentPreference = 'Sr.' | 'Sra.' | 'Srta.';

export interface User {
  id: number;
  username: string;
  password: string;
  role: UserRole;
  name: string;
}

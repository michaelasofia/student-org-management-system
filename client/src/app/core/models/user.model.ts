export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'officer' | 'student';
  course?: string;
  yearLevel?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}
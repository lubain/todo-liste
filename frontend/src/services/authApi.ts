import { AuthResponse, LoginDto, RegisterDto } from '../types/auth';

const BASE_URL = 'http://localhost:3000/auth';

export const authApi = {
  register: async (dto: RegisterDto): Promise<AuthResponse> => {
    const res = await fetch(`${BASE_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message ?? 'Erreur lors de l\'inscription');
    return data;
  },

  login: async (dto: LoginDto): Promise<AuthResponse> => {
    const res = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dto),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message ?? 'Email ou mot de passe incorrect');
    return data;
  },
};

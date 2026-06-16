import bcrypt from 'bcryptjs';
import { createId } from './storage';
import type { AppUser, UserRole } from '../types';

export const USERS_KEY = 'amg-users';
export const SESSION_KEY = 'amg-session';
export const SESSION_TTL_MS = 1000 * 60 * 60 * 8;

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, passwordHash: string) {
  return bcrypt.compare(password, passwordHash);
}

export async function createUser(input: {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}): Promise<AppUser> {
  return {
    id: createId('user'),
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    passwordHash: await hashPassword(input.password),
    role: input.role ?? 'customer',
    createdAt: new Date().toISOString(),
  };
}

export function createToken() {
  return createId('session');
}

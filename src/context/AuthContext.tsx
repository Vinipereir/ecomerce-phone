import { createContext, useContext, useEffect, useState } from 'react';
import { createUser, hashPassword, SESSION_KEY, SESSION_TTL_MS, USERS_KEY, verifyPassword, createToken } from '../utils/auth';
import { readStorage, removeStorage, writeStorage } from '../utils/storage';
import type { AppUser, SessionRecord, UserRole } from '../types';

type AuthState = {
  user: AppUser | null;
  users: AppUser[];
  ready: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (input: { name: string; email: string; password: string }) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
};

const AuthContext = createContext<AuthState | undefined>(undefined);

async function seedUsersIfNeeded(): Promise<AppUser[]> {
  const existing = readStorage<AppUser[]>(USERS_KEY, []);
  if (existing.length > 0) {
    return existing;
  }

  const admin = await createUser({
    name: 'Administrador AMG',
    email: 'admin@amgstore.com',
    password: 'Admin@123',
    role: 'admin',
  });

  const customer = await createUser({
    name: 'Cliente Demo',
    email: 'cliente@amgstore.com',
    password: 'Cliente@123',
    role: 'customer',
  });

  const seeded = [admin, customer];
  writeStorage(USERS_KEY, seeded);
  return seeded;
}

function readSession(): SessionRecord | null {
  const session = readStorage<SessionRecord | null>(SESSION_KEY, null);
  if (!session) {
    return null;
  }

  if (session.expiresAt < Date.now()) {
    removeStorage(SESSION_KEY);
    return null;
  }

  return session;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [user, setUser] = useState<AppUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function bootstrap() {
      const seededUsers = await seedUsersIfNeeded();
      const session = readSession();

      if (!mounted) {
        return;
      }

      setUsers(seededUsers);
      if (session) {
        const activeUser = seededUsers.find((candidate) => candidate.id === session.userId) ?? null;
        setUser(activeUser);
      }

      setReady(true);
    }

    bootstrap();

    return () => {
      mounted = false;
    };
  }, []);

  const persistUsers = (nextUsers: AppUser[]) => {
    setUsers(nextUsers);
    writeStorage(USERS_KEY, nextUsers);
  };

  async function login(email: string, password: string) {
    const normalizedEmail = email.trim().toLowerCase();
    const found = users.find((candidate) => candidate.email === normalizedEmail);

    if (!found) {
      throw new Error('E-mail ou senha inválidos.');
    }

    const valid = await verifyPassword(password, found.passwordHash);
    if (!valid) {
      throw new Error('E-mail ou senha inválidos.');
    }

    const session: SessionRecord = {
      token: createToken(),
      userId: found.id,
      expiresAt: Date.now() + SESSION_TTL_MS,
    };

    writeStorage(SESSION_KEY, session);
    setUser(found);
  }

  async function register(input: { name: string; email: string; password: string }) {
    const normalizedEmail = input.email.trim().toLowerCase();
    if (users.some((candidate) => candidate.email === normalizedEmail)) {
      throw new Error('Já existe uma conta com esse e-mail.');
    }

    const nextUser = await createUser({
      name: input.name,
      email: normalizedEmail,
      password: input.password,
      role: 'customer',
    });

    persistUsers([...users, nextUser]);
    const session: SessionRecord = {
      token: createToken(),
      userId: nextUser.id,
      expiresAt: Date.now() + SESSION_TTL_MS,
    };

    writeStorage(SESSION_KEY, session);
    setUser(nextUser);
  }

  function logout() {
    removeStorage(SESSION_KEY);
    setUser(null);
  }

  const state: AuthState = {
    user,
    users,
    ready,
    login,
    register,
    logout,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === 'admin',
  };

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth precisa ser usado dentro de AuthProvider.');
  }

  return context;
}

export function canManage(role: UserRole | null | undefined) {
  return role === 'admin';
}

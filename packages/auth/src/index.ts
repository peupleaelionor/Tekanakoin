import { prisma } from "@sozando/database";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: string;
  avatarUrl?: string | null;
}

export interface AuthSession {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
}

export async function authenticateUser(email: string, passwordHash: string): Promise<AuthUser | null> {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return null;
  if (user.passwordHash !== passwordHash) return null;
  return {
    id: user.id,
    email: user.email,
    name: user.name ?? "",
    role: user.role,
    avatarUrl: user.avatarUrl,
  };
}

export async function getUserById(id: string): Promise<AuthUser | null> {
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) return null;
  return {
    id: user.id,
    email: user.email,
    name: user.name ?? "",
    role: user.role,
    avatarUrl: user.avatarUrl,
  };
}

export function isAdmin(user: AuthUser): boolean {
  return user.role === "ADMIN";
}

export function isModerator(user: AuthUser): boolean {
  return user.role === "MODERATOR" || user.role === "ADMIN";
}

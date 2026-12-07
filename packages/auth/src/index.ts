import { prisma } from "@mabeleshop/database";
import { timingSafeEqual, createHash } from "crypto";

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

/**
 * Hash a password using SHA-256.
 * In production, replace with bcrypt or argon2 for stronger security.
 */
export function hashPassword(password: string): string {
  return createHash("sha256").update(password).digest("hex");
}

function secureCompare(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  return timingSafeEqual(Buffer.from(a), Buffer.from(b));
}

export async function authenticateUser(email: string, password: string): Promise<AuthUser | null> {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.passwordHash) return null;
  const inputHash = hashPassword(password);
  if (!secureCompare(user.passwordHash, inputHash)) return null;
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

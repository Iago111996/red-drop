import bcrypt from "bcryptjs";
import crypto from "crypto";
import { JWTPayload as JoseJWTPayload, SignJWT, jwtVerify } from "jose";
import { cookies, headers } from "next/headers";
import { prisma } from "./prisma";

// ========================
// CONFIGURAÇÃO
// ========================

const JWT_SECRET =
  process.env.JWT_SECRET || "your-super-secret-key-change-in-production";
const REFRESH_TOKEN_SECRET =
  process.env.REFRESH_TOKEN_SECRET || "refresh-secret-key-change-in-production";
const secret = new TextEncoder().encode(JWT_SECRET);
const refreshSecret = new TextEncoder().encode(REFRESH_TOKEN_SECRET);

// Duração dos tokens
const ACCESS_TOKEN_EXPIRY = "15m"; // 15 minutos
const REFRESH_TOKEN_EXPIRY_DAYS = 30; // 30 dias
const EMAIL_VERIFY_EXPIRY_HOURS = 24; // 24 horas
const PASSWORD_RESET_EXPIRY_HOURS = 1; // 1 hora

// Rate limiting config
const RATE_LIMIT_CONFIG = {
  login: { maxAttempts: 5, windowMinutes: 15 },
  register: { maxAttempts: 3, windowMinutes: 60 },
  passwordReset: { maxAttempts: 3, windowMinutes: 60 },
  emailVerify: { maxAttempts: 5, windowMinutes: 60 },
};

// Account lockout config
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MINUTES = 30;

// ========================
// TIPOS
// ========================

export interface JWTPayload extends JoseJWTPayload {
  userId: string;
  email: string;
  userType: string;
  fullName: string;
}

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  phone: string | null;
  userType: string;
  isActive: boolean;
  emailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResult {
  success: boolean;
  error?: string;
  user?: AuthUser;
  tokens?: TokenPair;
}

// ========================
// PASSWORD HASHING
// ========================

export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 12;
  return bcrypt.hash(password, saltRounds);
}

export async function verifyPassword(
  password: string,
  hashedPassword: string,
): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

export function validatePasswordStrength(password: string): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push("Password deve ter pelo menos 8 caracteres");
  }
  if (!/[A-Z]/.test(password)) {
    errors.push("Password deve conter pelo menos uma letra maiúscula");
  }
  if (!/[a-z]/.test(password)) {
    errors.push("Password deve conter pelo menos uma letra minúscula");
  }
  if (!/[0-9]/.test(password)) {
    errors.push("Password deve conter pelo menos um número");
  }
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push("Password deve conter pelo menos um caractere especial");
  }

  return { valid: errors.length === 0, errors };
}

// ========================
// TOKEN GENERATION (JWT)
// ========================

export async function createAccessToken(
  payload: Omit<JWTPayload, keyof JoseJWTPayload>,
): Promise<string> {
  return new SignJWT(payload as JoseJWTPayload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(ACCESS_TOKEN_EXPIRY)
    .sign(secret);
}

export async function createRefreshToken(payload: {
  userId: string;
}): Promise<string> {
  return new SignJWT(payload as unknown as JoseJWTPayload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${REFRESH_TOKEN_EXPIRY_DAYS}d`)
    .sign(refreshSecret);
}

export async function verifyAccessToken(
  token: string,
): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as unknown as JWTPayload;
  } catch {
    return null;
  }
}

export async function verifyRefreshToken(
  token: string,
): Promise<{ userId: string } | null> {
  try {
    const { payload } = await jwtVerify(token, refreshSecret);
    return payload as unknown as { userId: string };
  } catch {
    return null;
  }
}

// ========================
// TOKEN PAIR GENERATION
// ========================

export async function generateTokenPair(user: {
  id: string;
  email: string;
  userType: string;
  fullName: string;
}): Promise<TokenPair> {
  const accessToken = await createAccessToken({
    userId: user.id,
    email: user.email,
    userType: user.userType,
    fullName: user.fullName,
  });

  const refreshTokenJWT = await createRefreshToken({ userId: user.id });

  // Guardar refresh token na base de dados
  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || null;
  const ipAddress =
    headersList.get("x-forwarded-for") || headersList.get("x-real-ip") || null;

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + REFRESH_TOKEN_EXPIRY_DAYS);

  await prisma.refreshToken.create({
    data: {
      token: refreshTokenJWT,
      userId: user.id,
      expiresAt,
      userAgent,
      ipAddress,
    },
  });

  return {
    accessToken,
    refreshToken: refreshTokenJWT,
  };
}

// ========================
// SESSION MANAGEMENT
// ========================

export async function getSession(): Promise<JWTPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("access-token")?.value;

  if (!token) {
    return null;
  }

  return verifyAccessToken(token);
}

export async function setSessionCookies(tokens: TokenPair): Promise<void> {
  const cookieStore = await cookies();

  // Access token - curta duração, httpOnly
  cookieStore.set("access-token", tokens.accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 15, // 15 minutos
    path: "/",
  });

  // Refresh token - longa duração, httpOnly
  cookieStore.set("refresh-token", tokens.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * REFRESH_TOKEN_EXPIRY_DAYS,
    path: "/",
  });
}

export async function clearSessionCookies(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete("access-token");
  cookieStore.delete("refresh-token");
}

export async function revokeRefreshToken(token: string): Promise<void> {
  await prisma.refreshToken.updateMany({
    where: { token },
    data: { isRevoked: true },
  });
}

export async function revokeAllUserRefreshTokens(
  userId: string,
): Promise<void> {
  await prisma.refreshToken.updateMany({
    where: { userId },
    data: { isRevoked: true },
  });
}

// ========================
// REFRESH TOKEN ROTATION
// ========================

export async function refreshAccessToken(): Promise<TokenPair | null> {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get("refresh-token")?.value;

  if (!refreshToken) {
    return null;
  }

  // Verificar JWT do refresh token
  const payload = await verifyRefreshToken(refreshToken);
  if (!payload) {
    return null;
  }

  // Verificar se o token existe na base de dados e não foi revogado
  const storedToken = await prisma.refreshToken.findUnique({
    where: { token: refreshToken },
    include: { user: true },
  });

  if (
    !storedToken ||
    storedToken.isRevoked ||
    storedToken.expiresAt < new Date()
  ) {
    return null;
  }

  // Revogar o token antigo (rotation)
  await revokeRefreshToken(refreshToken);

  // Gerar novo par de tokens
  const newTokens = await generateTokenPair({
    id: storedToken.user.id,
    email: storedToken.user.email,
    userType: storedToken.user.userType,
    fullName: storedToken.user.fullName,
  });

  // Definir novos cookies
  await setSessionCookies(newTokens);

  return newTokens;
}

// ========================
// RATE LIMITING
// ========================

export async function checkRateLimit(
  identifier: string,
  action: keyof typeof RATE_LIMIT_CONFIG,
): Promise<{ allowed: boolean; remaining: number; resetAt: Date }> {
  const config = RATE_LIMIT_CONFIG[action];
  const windowStart = new Date();
  windowStart.setMinutes(windowStart.getMinutes() - config.windowMinutes);

  // Limpar entradas expiradas
  await prisma.rateLimitEntry.deleteMany({
    where: { expiresAt: { lt: new Date() } },
  });

  // Buscar ou criar entrada de rate limit
  const entry = await prisma.rateLimitEntry.findUnique({
    where: {
      identifier_action: {
        identifier,
        action,
      },
    },
  });

  const resetAt = new Date();
  resetAt.setMinutes(resetAt.getMinutes() + config.windowMinutes);

  if (!entry || entry.windowStart < windowStart) {
    // Nova janela ou janela expirada
    await prisma.rateLimitEntry.upsert({
      where: {
        identifier_action: {
          identifier,
          action,
        },
      },
      update: {
        count: 1,
        windowStart: new Date(),
        expiresAt: resetAt,
      },
      create: {
        identifier,
        action,
        count: 1,
        windowStart: new Date(),
        expiresAt: resetAt,
      },
    });

    return {
      allowed: true,
      remaining: config.maxAttempts - 1,
      resetAt,
    };
  }

  if (entry.count >= config.maxAttempts) {
    return {
      allowed: false,
      remaining: 0,
      resetAt: entry.expiresAt,
    };
  }

  // Incrementar contador
  await prisma.rateLimitEntry.update({
    where: {
      identifier_action: {
        identifier,
        action,
      },
    },
    data: {
      count: { increment: 1 },
    },
  });

  return {
    allowed: true,
    remaining: config.maxAttempts - entry.count - 1,
    resetAt: entry.expiresAt,
  };
}

export async function resetRateLimit(
  identifier: string,
  action: string,
): Promise<void> {
  await prisma.rateLimitEntry.deleteMany({
    where: { identifier, action },
  });
}

// ========================
// ACCOUNT LOCKOUT
// ========================

export async function recordFailedLogin(
  userId: string,
): Promise<{ locked: boolean; lockedUntil?: Date }> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { failedLoginAttempts: true },
  });

  const newAttempts = (user?.failedLoginAttempts || 0) + 1;

  if (newAttempts >= MAX_FAILED_ATTEMPTS) {
    const lockedUntil = new Date();
    lockedUntil.setMinutes(lockedUntil.getMinutes() + LOCKOUT_DURATION_MINUTES);

    await prisma.user.update({
      where: { id: userId },
      data: {
        failedLoginAttempts: newAttempts,
        lockedUntil,
      },
    });

    return { locked: true, lockedUntil };
  }

  await prisma.user.update({
    where: { id: userId },
    data: {
      failedLoginAttempts: newAttempts,
    },
  });

  return { locked: false };
}

export async function clearFailedLoginAttempts(userId: string): Promise<void> {
  await prisma.user.update({
    where: { id: userId },
    data: {
      failedLoginAttempts: 0,
      lockedUntil: null,
    },
  });
}

export async function isAccountLocked(
  userId: string,
): Promise<{ locked: boolean; lockedUntil?: Date }> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { lockedUntil: true },
  });

  if (!user?.lockedUntil) {
    return { locked: false };
  }

  if (user.lockedUntil > new Date()) {
    return { locked: true, lockedUntil: user.lockedUntil };
  }

  // Lockout expirou, limpar
  await clearFailedLoginAttempts(userId);
  return { locked: false };
}

// ========================
// EMAIL VERIFICATION
// ========================

export function generateVerificationToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

export async function createEmailVerificationToken(
  userId: string,
): Promise<string> {
  const token = generateVerificationToken();
  const expiresAt = new Date();
  expiresAt.setHours(expiresAt.getHours() + EMAIL_VERIFY_EXPIRY_HOURS);

  await prisma.user.update({
    where: { id: userId },
    data: {
      emailVerifyToken: token,
      emailVerifyExpires: expiresAt,
    },
  });

  return token;
}

export async function verifyEmailToken(
  token: string,
): Promise<{ success: boolean; userId?: string; error?: string }> {
  const user = await prisma.user.findUnique({
    where: { emailVerifyToken: token },
  });

  if (!user) {
    return { success: false, error: "Token inválido" };
  }

  if (user.emailVerifyExpires && user.emailVerifyExpires < new Date()) {
    return { success: false, error: "Token expirado" };
  }

  await prisma.user.update({
    where: { id: user.id },
    data: {
      emailVerified: true,
      emailVerifyToken: null,
      emailVerifyExpires: null,
    },
  });

  return { success: true, userId: user.id };
}

export async function resendVerificationEmail(
  email: string,
): Promise<{ success: boolean; token?: string; error?: string }> {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return { success: false, error: "Utilizador não encontrado" };
  }

  if (user.emailVerified) {
    return { success: false, error: "Email já verificado" };
  }

  const token = await createEmailVerificationToken(user.id);
  return { success: true, token };
}

// ========================
// PASSWORD RESET
// ========================

export async function createPasswordResetToken(
  email: string,
): Promise<{
  success: boolean;
  token?: string;
  userId?: string;
  error?: string;
}> {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    // Não revelar se o email existe ou não (segurança)
    return { success: true };
  }

  const token = generateVerificationToken();
  const expiresAt = new Date();
  expiresAt.setHours(expiresAt.getHours() + PASSWORD_RESET_EXPIRY_HOURS);

  await prisma.user.update({
    where: { id: user.id },
    data: {
      passwordResetToken: token,
      passwordResetExpires: expiresAt,
    },
  });

  return { success: true, token, userId: user.id };
}

export async function verifyPasswordResetToken(
  token: string,
): Promise<{ valid: boolean; userId?: string; error?: string }> {
  const user = await prisma.user.findUnique({
    where: { passwordResetToken: token },
  });

  if (!user) {
    return { valid: false, error: "Token inválido" };
  }

  if (user.passwordResetExpires && user.passwordResetExpires < new Date()) {
    return { valid: false, error: "Token expirado" };
  }

  return { valid: true, userId: user.id };
}

export async function resetPassword(
  token: string,
  newPassword: string,
): Promise<{ success: boolean; error?: string }> {
  const verification = await verifyPasswordResetToken(token);

  if (!verification.valid || !verification.userId) {
    return { success: false, error: verification.error };
  }

  // Validar força da password
  const passwordValidation = validatePasswordStrength(newPassword);
  if (!passwordValidation.valid) {
    return { success: false, error: passwordValidation.errors[0] };
  }

  const hashedPassword = await hashPassword(newPassword);

  await prisma.user.update({
    where: { id: verification.userId },
    data: {
      passwordHash: hashedPassword,
      passwordResetToken: null,
      passwordResetExpires: null,
    },
  });

  // Revogar todos os refresh tokens do utilizador (forçar re-login)
  await revokeAllUserRefreshTokens(verification.userId);

  return { success: true };
}

// ========================
// LOGIN SERVICE
// ========================

export async function loginUser(
  email: string,
  password: string,
  ipAddress?: string,
): Promise<AuthResult> {
  // Buscar utilizador
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return { success: false, error: "Credenciais inválidas" };
  }

  // Verificar se conta está bloqueada
  const lockStatus = await isAccountLocked(user.id);
  if (lockStatus.locked) {
    const minutesLeft = Math.ceil(
      (lockStatus.lockedUntil!.getTime() - Date.now()) / 60000,
    );
    return {
      success: false,
      error: `Conta temporariamente bloqueada. Tente novamente em ${minutesLeft} minutos.`,
    };
  }

  // Verificar se utilizador está ativo
  if (!user.isActive) {
    return { success: false, error: "Conta desativada" };
  }

  // Verificar password
  if (!user.passwordHash) {
    return { success: false, error: "Credenciais inválidas" };
  }

  const isValidPassword = await verifyPassword(password, user.passwordHash);

  if (!isValidPassword) {
    // Registar tentativa falhada
    const lockResult = await recordFailedLogin(user.id);
    if (lockResult.locked) {
      return {
        success: false,
        error: `Demasiadas tentativas falhadas. Conta bloqueada por ${LOCKOUT_DURATION_MINUTES} minutos.`,
      };
    }
    return { success: false, error: "Credenciais inválidas" };
  }

  // Login bem-sucedido - limpar tentativas falhadas
  await clearFailedLoginAttempts(user.id);

  // Atualizar último login
  await prisma.user.update({
    where: { id: user.id },
    data: {
      lastLoginAt: new Date(),
      lastLoginIp: ipAddress || null,
    },
  });

  // Gerar tokens
  const tokens = await generateTokenPair({
    id: user.id,
    email: user.email,
    userType: user.userType,
    fullName: user.fullName,
  });

  // Definir cookies
  await setSessionCookies(tokens);

  return {
    success: true,
    user: {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      phone: user.phone,
      userType: user.userType,
      isActive: user.isActive,
      emailVerified: user.emailVerified,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    },
    tokens,
  };
}

// ========================
// REGISTER SERVICE
// ========================

export async function registerUser(data: {
  fullName: string;
  email: string;
  password: string;
  phone?: string;
}): Promise<AuthResult & { verificationToken?: string }> {
  // Verificar se email já existe
  const existingUser = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (existingUser) {
    return { success: false, error: "Este email já está registado" };
  }

  // Validar força da password
  const passwordValidation = validatePasswordStrength(data.password);
  if (!passwordValidation.valid) {
    return { success: false, error: passwordValidation.errors[0] };
  }

  // Hash da password
  const hashedPassword = await hashPassword(data.password);

  // Gerar token de verificação de email
  const verificationToken = generateVerificationToken();
  const verificationExpires = new Date();
  verificationExpires.setHours(
    verificationExpires.getHours() + EMAIL_VERIFY_EXPIRY_HOURS,
  );

  // Criar utilizador
  const user = await prisma.user.create({
    data: {
      fullName: data.fullName,
      email: data.email,
      passwordHash: hashedPassword,
      phone: data.phone,
      userType: "B2C",
      isActive: true,
      emailVerified: false,
      emailVerifyToken: verificationToken,
      emailVerifyExpires: verificationExpires,
      loyaltyPoints: {
        create: {
          pointsBalance: 100,
          totalEarned: 100,
          totalSpent: 0,
          tier: "BRONZE",
        },
      },
    },
  });

  // Gerar tokens
  const tokens = await generateTokenPair({
    id: user.id,
    email: user.email,
    userType: user.userType,
    fullName: user.fullName,
  });

  // Definir cookies
  await setSessionCookies(tokens);

  return {
    success: true,
    user: {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      phone: user.phone,
      userType: user.userType,
      isActive: user.isActive,
      emailVerified: user.emailVerified,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    },
    tokens,
    verificationToken,
  };
}

// ========================
// LOGOUT SERVICE
// ========================

export async function logoutUser(): Promise<void> {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get("refresh-token")?.value;

  if (refreshToken) {
    await revokeRefreshToken(refreshToken);
  }

  await clearSessionCookies();
}

// ========================
// GET CURRENT USER
// ========================

export async function getCurrentUser(): Promise<AuthUser | null> {
  const session = await getSession();

  if (!session) {
    // Tentar refresh
    const refreshed = await refreshAccessToken();
    if (!refreshed) {
      return null;
    }
    const newSession = await getSession();
    if (!newSession) {
      return null;
    }
  }

  const currentSession = await getSession();
  if (!currentSession) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: { id: currentSession.userId },
    select: {
      id: true,
      email: true,
      fullName: true,
      phone: true,
      userType: true,
      isActive: true,
      emailVerified: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return user;
}

// ========================
// CLEANUP EXPIRED TOKENS
// ========================

export async function cleanupExpiredTokens(): Promise<void> {
  // Limpar refresh tokens expirados
  await prisma.refreshToken.deleteMany({
    where: {
      OR: [{ expiresAt: { lt: new Date() } }, { isRevoked: true }],
    },
  });

  // Limpar rate limit entries expiradas
  await prisma.rateLimitEntry.deleteMany({
    where: { expiresAt: { lt: new Date() } },
  });

  // Limpar tokens de verificação de email expirados
  await prisma.user.updateMany({
    where: {
      emailVerifyExpires: { lt: new Date() },
      emailVerified: false,
    },
    data: {
      emailVerifyToken: null,
      emailVerifyExpires: null,
    },
  });

  // Limpar tokens de reset de password expirados
  await prisma.user.updateMany({
    where: {
      passwordResetExpires: { lt: new Date() },
    },
    data: {
      passwordResetToken: null,
      passwordResetExpires: null,
    },
  });
}

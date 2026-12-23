import { prisma } from '../../lib/prisma.js';
import { AppError } from '../../errors/app-error.js';
import type { RegisterInput } from './auth.schemas.js';
import { hashPassword } from './password.js';

export async function register(input: RegisterInput) {
  const existingUser = await prisma.user.findUnique({
    where: { username: input.username },
  });
  if (existingUser) {
    throw new AppError(409, 'USERNAME_TAKEN', 'This username is already taken.');
  }

  const passwordHash = await hashPassword(input.password);

  return prisma.user.create({
    data: { username: input.username, passwordHash },
    select: { id: true, username: true, createdAt: true },
  });
}

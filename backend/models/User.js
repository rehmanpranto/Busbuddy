import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { prisma } from '../config/db.js';

// Create user
export const createUser = async (userData) => {
  const { password, ...rest } = userData;
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  return await prisma.user.create({
    data: {
      ...rest,
      password: hashedPassword
    }
  });
};

// Find user by email
export const findUserByEmail = async (email) => {
  return await prisma.user.findUnique({
    where: { email },
    include: { selectedRoutes: true }
  });
};

// Find user by ID
export const findUserById = async (id) => {
  return await prisma.user.findUnique({
    where: { id },
    include: { selectedRoutes: true }
  });
};

// Find user by verification token
export const findUserByVerificationToken = async (token) => {
  return await prisma.user.findFirst({
    where: {
      verificationToken: token,
      verificationTokenExpires: { gt: new Date() }
    }
  });
};

// Verify user email
export const verifyUserEmail = async (userId) => {
  return await prisma.user.update({
    where: { id: userId },
    data: {
      isVerified: true,
      verificationToken: null,
      verificationTokenExpires: null
    }
  });
};

// Generate verification token
export const generateVerificationToken = async (userId) => {
  const token = crypto.randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

  await prisma.user.update({
    where: { id: userId },
    data: {
      verificationToken: token,
      verificationTokenExpires: expires
    }
  });

  return token;
};

// Compare password
export const comparePassword = async (candidatePassword, hashedPassword) => {
  return await bcrypt.compare(candidatePassword, hashedPassword);
};

// Update user
export const updateUser = async (id, data) => {
  return await prisma.user.update({
    where: { id },
    data,
    include: { selectedRoutes: true }
  });
};

// Add selected route
export const addSelectedRoute = async (userId, routeId) => {
  return await prisma.user.update({
    where: { id: userId },
    data: {
      selectedRoutes: {
        connect: { id: routeId }
      }
    },
    include: { selectedRoutes: true }
  });
};

// Remove selected route
export const removeSelectedRoute = async (userId, routeId) => {
  return await prisma.user.update({
    where: { id: userId },
    data: {
      selectedRoutes: {
        disconnect: { id: routeId }
      }
    },
    include: { selectedRoutes: true }
  });
};

// Get user count
export const getUserCount = async (role) => {
  const where = role ? { role } : {};
  return await prisma.user.count({ where });
};

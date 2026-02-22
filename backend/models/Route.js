import { prisma } from '../config/db.js';

// Get all routes
export const getAllRoutes = async (where = {}) => {
  return await prisma.route.findMany({
    where,
    orderBy: { createdAt: 'desc' }
  });
};

// Get route by ID
export const getRouteById = async (id) => {
  return await prisma.route.findUnique({
    where: { id },
    include: { users: true }
  });
};

// Create route
export const createRoute = async (data) => {
  return await prisma.route.create({
    data: {
      ...data,
      stops: data.stops || [],
      schedule: data.schedule || {}
    }
  });
};

// Update route
export const updateRoute = async (id, data) => {
  const { stops, schedule, ...rest } = data;
  
  return await prisma.route.update({
    where: { id },
    data: {
      ...rest,
      ...(stops !== undefined && { stops }),
      ...(schedule !== undefined && { schedule })
    }
  });
};

// Delete route
export const deleteRoute = async (id) => {
  // First disconnect all users
  await prisma.user.updateMany({
    where: { selectedRoutes: { some: { id } } },
    data: { selectedRoutes: { disconnect: { id } } }
  });

  // Delete associated schedules
  await prisma.schedule.deleteMany({
    where: { routeId: id }
  });

  // Delete the route
  return await prisma.route.delete({
    where: { id }
  });
};

// Get route count
export const getRouteCount = async (isActive) => {
  const where = isActive !== undefined ? { isActive } : {};
  return await prisma.route.count({ where });
};

// Get routes with student counts
export const getRoutesWithStudentCounts = async () => {
  const routes = await prisma.route.findMany({
    include: {
      users: true
    },
    orderBy: { createdAt: 'desc' }
  });

  return routes.map(route => ({
    routeName: route.routeName,
    routeNumber: route.routeNumber,
    studentCount: route.users.length
  }));
};

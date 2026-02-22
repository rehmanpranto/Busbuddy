import { prisma } from '../config/db.js';

// Get schedules by route
export const getSchedulesByRoute = async (routeId, date) => {
  const where = { routeId };
  if (date) {
    where.date = new Date(date);
  }

  return await prisma.schedule.findMany({
    where,
    orderBy: { date: 'asc' }
  });
};

// Get today's schedules for user routes
export const getTodaySchedules = async (routeIds) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayOfWeek = dayNames[today.getDay()];

  return await prisma.schedule.findMany({
    where: {
      routeId: { in: routeIds },
      date: { gte: today, lt: tomorrow },
      dayOfWeek
    },
    include: {
      route: true
    }
  });
};

// Create or update schedule
export const createOrUpdateSchedule = async (data) => {
  const { routeId, date, dayOfWeek, trips, notes } = data;

  const existing = await prisma.schedule.findFirst({
    where: {
      routeId,
      date: new Date(date),
      dayOfWeek
    }
  });

  if (existing) {
    return await prisma.schedule.update({
      where: { id: existing.id },
      data: {
        trips: trips || existing.trips,
        notes: notes || existing.notes
      },
      include: { route: true }
    });
  }

  return await prisma.schedule.create({
    data: {
      routeId,
      date: new Date(date),
      dayOfWeek,
      trips: trips || [],
      notes
    },
    include: { route: true }
  });
};

// Delete schedule
export const deleteSchedule = async (id) => {
  return await prisma.schedule.delete({
    where: { id }
  });
};

import { getAllRoutes, createRoute, updateRoute, deleteRoute, getRouteById, getRouteCount, getRoutesWithStudentCounts } from '../models/Route.js';
import { createOrUpdateSchedule } from '../models/Schedule.js';
import { getUserCount } from '../models/User.js';
import { prisma } from '../config/db.js';

export const getAllAdminRoutes = async (req, res) => {
  try {
    const routes = await getAllRoutes();

    res.json({
      success: true,
      count: routes.length,
      data: routes
    });
  } catch (error) {
    console.error('Get all routes error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get routes'
    });
  }
};

export const createNewRoute = async (req, res) => {
  try {
    const route = await createRoute(req.body);

    res.status(201).json({
      success: true,
      message: 'Route created successfully',
      data: route
    });
  } catch (error) {
    console.error('Create route error:', error);
    if (error.code === 'P2002') {
      return res.status(400).json({
        success: false,
        message: 'Route name or number already exists'
      });
    }
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to create route'
    });
  }
};

export const updateExistingRoute = async (req, res) => {
  try {
    const route = await updateRoute(req.params.id, req.body);

    if (!route) {
      return res.status(404).json({
        success: false,
        message: 'Route not found'
      });
    }

    res.json({
      success: true,
      message: 'Route updated successfully',
      data: route
    });
  } catch (error) {
    console.error('Update route error:', error);
    if (error.code === 'P2002') {
      return res.status(400).json({
        success: false,
        message: 'Route name or number already exists'
      });
    }
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to update route'
    });
  }
};

export const deleteExistingRoute = async (req, res) => {
  try {
    await deleteRoute(req.params.id);

    res.json({
      success: true,
      message: 'Route deleted successfully'
    });
  } catch (error) {
    console.error('Delete route error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to delete route'
    });
  }
};

export const getRouteStatistics = async (req, res) => {
  try {
    const route = await getRouteById(req.params.id);

    if (!route) {
      return res.status(404).json({
        success: false,
        message: 'Route not found'
      });
    }

    const studentCount = route.users?.length || 0;

    res.json({
      success: true,
      data: {
        routeId: route.id,
        routeName: route.routeName,
        studentCount,
        isActive: route.isActive,
        busCapacity: route.busCapacity
      }
    });
  } catch (error) {
    console.error('Get route stats error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get stats'
    });
  }
};

export const getAllStudents = async (req, res) => {
  try {
    const students = await prisma.user.findMany({
      where: { role: 'student' },
      include: { selectedRoutes: true }
    });

    res.json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get students'
    });
  }
};

export const getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await getUserCount('student');
    const totalRoutes = await getRouteCount();
    const activeRoutes = await getRouteCount(true);
    const routeStats = await getRoutesWithStudentCounts();

    res.json({
      success: true,
      data: {
        totalStudents,
        totalRoutes,
        activeRoutes,
        routeStats
      }
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get stats'
    });
  }
};

export const createOrUpdateScheduleHandler = async (req, res) => {
  try {
    const schedule = await createOrUpdateSchedule(req.body);

    res.json({
      success: true,
      message: 'Schedule saved successfully',
      data: schedule
    });
  } catch (error) {
    console.error('Create schedule error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to save schedule'
    });
  }
};

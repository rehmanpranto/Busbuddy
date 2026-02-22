import { getTodaySchedules, getSchedulesByRoute } from '../models/Schedule.js';
import { getAllRoutes, getRouteById } from '../models/Route.js';

export const getSchedulesByRouteId = async (req, res) => {
  try {
    const { routeId } = req.params;
    const { date } = req.query;

    const schedules = await getSchedulesByRoute(routeId, date);

    res.json({
      success: true,
      count: schedules.length,
      data: schedules
    });
  } catch (error) {
    console.error('Get schedules error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get schedules'
    });
  }
};

export const getTodaySchedulesForUser = async (req, res) => {
  try {
    const user = req.user;
    const routeIds = user.selectedRoutes?.map(r => r.id) || [];

    if (routeIds.length === 0) {
      return res.json({
        success: true,
        data: []
      });
    }

    const schedules = await getTodaySchedules(routeIds);

    res.json({
      success: true,
      data: schedules
    });
  } catch (error) {
    console.error('Get today schedules error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get today schedules'
    });
  }
};

export const getCountdown = async (req, res) => {
  try {
    const user = req.user;
    const routeIds = user.selectedRoutes?.map(r => r.id) || [];

    if (routeIds.length === 0) {
      return res.json({
        success: true,
        data: {
          message: 'No routes selected',
          routes: []
        }
      });
    }

    const routes = await Promise.all(routeIds.map(id => getRouteById(id)));
    
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    const timeToMinutes = (timeStr) => {
      if (!timeStr) return null;
      const [hours, minutes] = timeStr.split(':').map(Number);
      return hours * 60 + minutes;
    };

    const minutesToTime = (minutes) => {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      const period = hours >= 12 ? 'PM' : 'AM';
      const displayHours = hours > 12 ? hours - 12 : (hours === 0 ? 12 : hours);
      return `${displayHours}:${mins.toString().padStart(2, '0')} ${period}`;
    };

    const routeCountdowns = routes.map(route => {
      if (!route) return null;

      const schedule = route.schedule || {};
      let nextBus = null;
      let period = null;

      ['morning', 'afternoon', 'evening'].forEach(p => {
        if (schedule[p]?.startTime && schedule[p]?.endTime) {
          const start = timeToMinutes(schedule[p].startTime);
          const end = timeToMinutes(schedule[p].endTime);
          const freq = schedule[p].frequency || 30;

          let nextTime = start;
          while (nextTime <= end && nextTime <= currentTime) {
            nextTime += freq;
          }

          if (nextTime <= end && (!nextBus || nextTime < nextBus)) {
            nextBus = nextTime;
            period = p;
          }
        }
      });

      let countdown = null;
      let nextBusTime = null;
      let secondsUntilNext = 0;

      if (nextBus !== null) {
        const diffMinutes = nextBus - currentTime;
        const hours = Math.floor(diffMinutes / 60);
        const minutes = diffMinutes % 60;
        countdown = `${hours}h ${minutes}m`;
        nextBusTime = minutesToTime(nextBus);
        secondsUntilNext = diffMinutes * 60;
      }

      return {
        routeId: route.id,
        routeName: route.routeName,
        routeNumber: route.routeNumber,
        nextBusTime,
        period,
        countdown,
        secondsUntilNext
      };
    }).filter(r => r !== null);

    const earliestBus = routeCountdowns
      .filter(r => r.secondsUntilNext > 0)
      .sort((a, b) => a.secondsUntilNext - b.secondsUntilNext)[0];

    res.json({
      success: true,
      data: {
        nextBus: earliestBus || null,
        routes: routeCountdowns
      }
    });
  } catch (error) {
    console.error('Get countdown error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get countdown'
    });
  }
};

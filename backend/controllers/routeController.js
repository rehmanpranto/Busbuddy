import { getAllRoutes, getRouteById } from '../models/Route.js';

export const getRoutes = async (req, res) => {
  try {
    const routes = await getAllRoutes({ isActive: true });

    res.json({
      success: true,
      count: routes.length,
      data: routes
    });
  } catch (error) {
    console.error('Get routes error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get routes'
    });
  }
};

export const getRoute = async (req, res) => {
  try {
    const route = await getRouteById(req.params.id);

    if (!route) {
      return res.status(404).json({
        success: false,
        message: 'Route not found'
      });
    }

    res.json({
      success: true,
      data: route
    });
  } catch (error) {
    console.error('Get route error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get route'
    });
  }
};

export const getNextBus = async (req, res) => {
  try {
    const route = await getRouteById(req.params.id);

    if (!route) {
      return res.status(404).json({
        success: false,
        message: 'Route not found'
      });
    }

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

    const schedule = route.schedule || {};
    let nextBus = null;
    let period = null;

    ['morning', 'afternoon', 'evening'].forEach(p => {
      if (schedule[p]?.startTime && schedule[p]?.endTime) {
        const start = timeToMinutes(schedule[p].startTime);
        const end = timeToMinutes(schedule[p].endTime);
        const freq = schedule[p].frequency || 30;

        if (currentTime <= end) {
          let nextTime = start;
          while (nextTime <= end && nextTime <= currentTime) {
            nextTime += freq;
          }
          if (nextTime <= end && (!nextBus || nextTime < nextBus)) {
            nextBus = nextTime;
            period = p;
          }
        }
      }
    });

    let countdown = null;
    let nextBusTime = null;

    if (nextBus !== null) {
      const diffMinutes = nextBus - currentTime;
      const hours = Math.floor(diffMinutes / 60);
      const minutes = diffMinutes % 60;
      countdown = `${hours}h ${minutes}m`;
      nextBusTime = minutesToTime(nextBus);
    }

    res.json({
      success: true,
      data: {
        routeId: route.id,
        routeName: route.routeName,
        nextBusTime,
        period,
        countdown,
        schedule: route.schedule
      }
    });
  } catch (error) {
    console.error('Get next bus error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get next bus'
    });
  }
};

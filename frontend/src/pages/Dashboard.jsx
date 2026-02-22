import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { scheduleAPI, routeAPI, userAPI } from '../api';
import Spinner from '../components/Spinner';
import CountdownTimer from '../components/CountdownTimer';
import RouteCard from '../components/RouteCard';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [countdown, setCountdown] = useState(null);
  const [routes, setRoutes] = useState([]);
  const [selectedRoutes, setSelectedRoutes] = useState([]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [countdownRes, routesRes] = await Promise.all([
        scheduleAPI.getCountdown(),
        routeAPI.getAll()
      ]);

      setCountdown(countdownRes.data.data);
      setRoutes(routesRes.data.data);
      setSelectedRoutes(user.selectedRoutes || []);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectRoute = async (routeId) => {
    if (selectedRoutes.length >= 2) {
      toast.error('You can only select up to 2 routes');
      return;
    }

    try {
      await userAPI.addRoute(routeId);
      setSelectedRoutes(prev => [...prev, routeId]);
      updateUser({ selectedRoutes: [...selectedRoutes, routeId] });
      toast.success('Route added successfully');
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add route');
    }
  };

  const handleRemoveRoute = async (routeId) => {
    try {
      await userAPI.removeRoute(routeId);
      setSelectedRoutes(prev => prev.filter(id => id !== routeId));
      updateUser({ selectedRoutes: selectedRoutes.filter(id => id !== routeId) });
      toast.success('Route removed successfully');
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to remove route');
    }
  };

  const getRouteById = (id) => {
    return routes.find(r => r._id === id);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="large" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Welcome back, {user.firstName}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Here's your bus schedule for today
          </p>
        </div>

        {/* Next Bus Countdown */}
        {countdown?.nextBus && (
          <div className="card p-6 mb-8 bg-gradient-to-r from-primary-600 to-primary-500 text-white">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-lg font-medium text-primary-100 mb-2">Next Bus</h2>
                <p className="text-2xl font-bold">{countdown.nextBus.routeName}</p>
                <p className="text-primary-100">
                  {countdown.nextBus.period} bus at {countdown.nextBus.nextBusTime}
                </p>
              </div>
              <div className="mt-4 md:mt-0">
                <CountdownTimer targetTime={countdown.nextBus} />
              </div>
            </div>
          </div>
        )}

        {/* Selected Routes */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Your Routes ({selectedRoutes.length}/2)
          </h2>
          
          {selectedRoutes.length === 0 ? (
            <div className="card p-8 text-center">
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                You haven't selected any routes yet.
              </p>
              <p className="text-gray-500 dark:text-gray-500 text-sm">
                Select up to 2 routes from the list below to track them here.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {selectedRoutes.map(routeId => {
                const route = getRouteById(routeId);
                if (!route) return null;
                return (
                  <RouteCard
                    key={route._id}
                    route={route}
                    isSelected={true}
                    onRemove={handleRemoveRoute}
                    showActions={true}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* All Available Routes */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Available Routes
          </h2>
          
          {routes.length === 0 ? (
            <div className="card p-8 text-center">
              <p className="text-gray-600 dark:text-gray-400">
                No routes available at the moment.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {routes.map(route => (
                <RouteCard
                  key={route._id}
                  route={route}
                  isSelected={selectedRoutes.includes(route._id)}
                  onSelect={handleSelectRoute}
                  onRemove={handleRemoveRoute}
                  showActions={true}
                />
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/routes" className="btn-outline">
            View All Routes
          </Link>
          <Link to="/profile" className="btn-secondary">
            Edit Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

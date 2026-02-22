import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../api';
import Spinner from '../../components/Spinner';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await adminAPI.getStats();
      setStats(response.data.data);
    } catch (error) {
      toast.error('Failed to load dashboard stats');
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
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
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Admin Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Manage routes, schedules, and view analytics
            </p>
          </div>
          <Link to="/admin/routes" className="btn-primary mt-4 md:mt-0">
            Manage Routes
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="card p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <h3 className="text-lg font-medium text-blue-100">Total Students</h3>
            <p className="text-4xl font-bold mt-2">{stats?.totalStudents || 0}</p>
            <p className="text-blue-100 text-sm mt-2">Registered users</p>
          </div>

          <div className="card p-6 bg-gradient-to-br from-green-500 to-green-600 text-white">
            <h3 className="text-lg font-medium text-green-100">Total Routes</h3>
            <p className="text-4xl font-bold mt-2">{stats?.totalRoutes || 0}</p>
            <p className="text-green-100 text-sm mt-2">{stats?.activeRoutes || 0} active</p>
          </div>

          <div className="card p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <h3 className="text-lg font-medium text-purple-100">Most Popular Route</h3>
            <p className="text-2xl font-bold mt-2">
              {stats?.routeStats?.[0]?.routeName || 'N/A'}
            </p>
            <p className="text-purple-100 text-sm mt-2">
              {stats?.routeStats?.[0]?.studentCount || 0} students
            </p>
          </div>
        </div>

        {/* Route Statistics */}
        <div className="card p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            Route Statistics
          </h2>

          {stats?.routeStats && stats.routeStats.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-dark-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                      Route
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                      Route Number
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                      Students
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                      Usage
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {stats.routeStats.map((route, index) => {
                    const maxStudents = stats.routeStats[0]?.studentCount || 1;
                    const usagePercent = (route.studentCount / maxStudents) * 100;
                    
                    return (
                      <tr key={index} className="border-b border-gray-100 dark:border-dark-border">
                        <td className="py-3 px-4 text-gray-900 dark:text-gray-100">
                          {route.routeName}
                        </td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                          {route.routeNumber}
                        </td>
                        <td className="py-3 px-4 text-gray-900 dark:text-gray-100">
                          {route.studentCount}
                        </td>
                        <td className="py-3 px-4">
                          <div className="w-full bg-gray-200 dark:bg-dark-border rounded-full h-2">
                            <div
                              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${usagePercent}%` }}
                            ></div>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-600 dark:text-gray-400 text-center py-8">
              No route statistics available
            </p>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link to="/admin/routes" className="card p-6 hover:shadow-xl transition-shadow text-center">
            <div className="text-3xl mb-2">🚌</div>
            <h3 className="font-bold text-gray-900 dark:text-gray-100">Manage Routes</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Add, edit, or delete routes</p>
          </Link>

          <Link to="/admin/students" className="card p-6 hover:shadow-xl transition-shadow text-center">
            <div className="text-3xl mb-2">👥</div>
            <h3 className="font-bold text-gray-900 dark:text-gray-100">View Students</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">See all registered students</p>
          </Link>

          <Link to="/admin/schedules" className="card p-6 hover:shadow-xl transition-shadow text-center">
            <div className="text-3xl mb-2">📅</div>
            <h3 className="font-bold text-gray-900 dark:text-gray-100">Schedules</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Manage bus schedules</p>
          </Link>

          <Link to="/dashboard" className="card p-6 hover:shadow-xl transition-shadow text-center">
            <div className="text-3xl mb-2">📊</div>
            <h3 className="font-bold text-gray-900 dark:text-gray-100">Student View</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">View as student</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

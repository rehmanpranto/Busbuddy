import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { userAPI, routeAPI } from '../api';
import Spinner from '../components/Spinner';
import RouteCard from '../components/RouteCard';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    phone: user?.phone || ''
  });
  const [errors, setErrors] = useState({});
  const [routes, setRoutes] = useState([]);
  const [selectedRoutes, setSelectedRoutes] = useState([]);

  useEffect(() => {
    fetchRoutes();
  }, []);

  const fetchRoutes = async () => {
    try {
      const response = await routeAPI.getAll();
      setRoutes(response.data.data);
      setSelectedRoutes(user.selectedRoutes || []);
    } catch (error) {
      console.error('Error fetching routes:', error);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName) {
      newErrors.firstName = 'First name is required';
    } else if (formData.firstName.length < 2) {
      newErrors.firstName = 'First name must be at least 2 characters';
    }

    if (!formData.lastName) {
      newErrors.lastName = 'Last name is required';
    } else if (formData.lastName.length < 2) {
      newErrors.lastName = 'Last name must be at least 2 characters';
    }

    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,4}[-\s\.]?[0-9]{1,9}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    try {
      const response = await userAPI.updateProfile(formData);
      updateUser(response.data.data);
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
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
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to remove route');
    }
  };

  const getRouteById = (id) => {
    return routes.find(r => r._id === id);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-bg py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-8">
          My Profile
        </h1>

        {/* Profile Information */}
        <div className="card p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            Personal Information
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  First Name
                </label>
                <input
                  name="firstName"
                  type="text"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={`input-field ${errors.firstName ? 'border-red-500' : ''}`}
                />
                {errors.firstName && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.firstName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Last Name
                </label>
                <input
                  name="lastName"
                  type="text"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={`input-field ${errors.lastName ? 'border-red-500' : ''}`}
                />
                {errors.lastName && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.lastName}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="input-field bg-gray-100 dark:bg-gray-800 cursor-not-allowed"
              />
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Email cannot be changed
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Phone Number
              </label>
              <input
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                className={`input-field ${errors.phone ? 'border-red-500' : ''}`}
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.phone}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
            >
              {loading ? <Spinner size="small" /> : 'Update Profile'}
            </button>
          </form>
        </div>

        {/* Selected Routes */}
        <div className="card p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            My Routes ({selectedRoutes.length}/2)
          </h2>

          {selectedRoutes.length === 0 ? (
            <p className="text-gray-600 dark:text-gray-400">
              You haven't selected any routes yet.
            </p>
          ) : (
            <div className="grid md:grid-cols-2 gap-4 mb-6">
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

          <div className="border-t border-gray-200 dark:border-dark-border pt-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
              Add More Routes
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {routes
                .filter(route => !selectedRoutes.includes(route._id))
                .map(route => (
                  <RouteCard
                    key={route._id}
                    route={route}
                    isSelected={false}
                    onSelect={handleSelectRoute}
                    showActions={true}
                  />
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

import { useState, useEffect } from 'react';
import { adminAPI } from '../../api';
import Spinner from '../../components/Spinner';
import toast from 'react-hot-toast';

const AdminRoutes = () => {
  const [loading, setLoading] = useState(true);
  const [routes, setRoutes] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingRoute, setEditingRoute] = useState(null);
  const [formData, setFormData] = useState({
    routeName: '',
    routeNumber: '',
    startPoint: '',
    endPoint: '',
    description: '',
    busCapacity: 50,
    isActive: true,
    schedule: {
      morning: { startTime: '', endTime: '', frequency: 30 },
      afternoon: { startTime: '', endTime: '', frequency: 30 },
      evening: { startTime: '', endTime: '', frequency: 30 }
    },
    stops: []
  });
  const [stopForm, setStopForm] = useState({
    name: '',
    location: '',
    arrivalTime: { morning: '', afternoon: '', evening: '' }
  });

  useEffect(() => {
    fetchRoutes();
  }, []);

  const fetchRoutes = async () => {
    try {
      const response = await adminAPI.getRoutes();
      setRoutes(response.data.data);
    } catch (error) {
      toast.error('Failed to load routes');
    } finally {
      setLoading(false);
    }
  };

  const openModal = (route = null) => {
    if (route) {
      setEditingRoute(route);
      setFormData({
        routeName: route.routeName,
        routeNumber: route.routeNumber,
        startPoint: route.startPoint,
        endPoint: route.endPoint,
        description: route.description || '',
        busCapacity: route.busCapacity || 50,
        isActive: route.isActive,
        schedule: route.schedule || {
          morning: { startTime: '', endTime: '', frequency: 30 },
          afternoon: { startTime: '', endTime: '', frequency: 30 },
          evening: { startTime: '', endTime: '', frequency: 30 }
        },
        stops: route.stops || []
      });
    } else {
      setEditingRoute(null);
      setFormData({
        routeName: '',
        routeNumber: '',
        startPoint: '',
        endPoint: '',
        description: '',
        busCapacity: 50,
        isActive: true,
        schedule: {
          morning: { startTime: '', endTime: '', frequency: 30 },
          afternoon: { startTime: '', endTime: '', frequency: 30 },
          evening: { startTime: '', endTime: '', frequency: 30 }
        },
        stops: []
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingRoute(null);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleScheduleChange = (period, field, value) => {
    setFormData(prev => ({
      ...prev,
      schedule: {
        ...prev.schedule,
        [period]: {
          ...prev.schedule[period],
          [field]: value
        }
      }
    }));
  };

  const handleAddStop = () => {
    if (!stopForm.name || !stopForm.location) {
      toast.error('Please fill in stop name and location');
      return;
    }

    setFormData(prev => ({
      ...prev,
      stops: [...prev.stops, { ...stopForm, id: Date.now() }]
    }));

    setStopForm({
      name: '',
      location: '',
      arrivalTime: { morning: '', afternoon: '', evening: '' }
    });
  };

  const handleRemoveStop = (stopId) => {
    setFormData(prev => ({
      ...prev,
      stops: prev.stops.filter(stop => stop.id !== stopId)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingRoute) {
        await adminAPI.updateRoute(editingRoute._id, formData);
        toast.success('Route updated successfully');
      } else {
        await adminAPI.createRoute(formData);
        toast.success('Route created successfully');
      }
      handleCloseModal();
      fetchRoutes();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this route?')) return;

    try {
      await adminAPI.deleteRoute(id);
      toast.success('Route deleted successfully');
      fetchRoutes();
    } catch (error) {
      toast.error('Failed to delete route');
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
              Route Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Add, edit, or delete bus routes
            </p>
          </div>
          <button onClick={() => openModal()} className="btn-primary mt-4 md:mt-0">
            + Add New Route
          </button>
        </div>

        {/* Routes Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-dark-card">
                <tr className="border-b border-gray-200 dark:border-dark-border">
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-500 dark:text-gray-400">
                    Route Name
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-500 dark:text-gray-400">
                    Number
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-500 dark:text-gray-400">
                    Route
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-500 dark:text-gray-400">
                    Status
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-medium text-gray-500 dark:text-gray-400">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {routes.map((route) => (
                  <tr key={route._id} className="border-b border-gray-100 dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-card">
                    <td className="py-4 px-6">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-gray-100">{route.routeName}</p>
                        {route.description && (
                          <p className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">
                            {route.description}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-600 dark:text-gray-400">
                      {route.routeNumber}
                    </td>
                    <td className="py-4 px-6 text-gray-600 dark:text-gray-400">
                      <span className="text-green-500">📍</span> {route.startPoint}
                      <br />
                      <span className="text-red-500">🏁</span> {route.endPoint}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        route.isActive
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                      }`}>
                        {route.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => openModal(route)}
                          className="text-primary-600 hover:text-primary-700 dark:text-primary-400"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(route._id)}
                          className="text-red-600 hover:text-red-700 dark:text-red-400"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="bg-white dark:bg-dark-card rounded-xl shadow-2xl max-w-4xl w-full my-8 max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {editingRoute ? 'Edit Route' : 'Add New Route'}
                  </h2>
                  <button
                    onClick={handleCloseModal}
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 text-2xl"
                  >
                    ×
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Basic Info */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Route Name
                      </label>
                      <input
                        name="routeName"
                        type="text"
                        value={formData.routeName}
                        onChange={handleInputChange}
                        className="input-field"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Route Number
                      </label>
                      <input
                        name="routeNumber"
                        type="text"
                        value={formData.routeNumber}
                        onChange={handleInputChange}
                        className="input-field"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Start Point
                      </label>
                      <input
                        name="startPoint"
                        type="text"
                        value={formData.startPoint}
                        onChange={handleInputChange}
                        className="input-field"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        End Point
                      </label>
                      <input
                        name="endPoint"
                        type="text"
                        value={formData.endPoint}
                        onChange={handleInputChange}
                        className="input-field"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Description
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      className="input-field"
                      rows="3"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Bus Capacity
                      </label>
                      <input
                        name="busCapacity"
                        type="number"
                        value={formData.busCapacity}
                        onChange={handleInputChange}
                        className="input-field"
                      />
                    </div>
                    <div className="flex items-center mt-8">
                      <input
                        name="isActive"
                        type="checkbox"
                        checked={formData.isActive}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <label className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                        Active Route
                      </label>
                    </div>
                  </div>

                  {/* Schedule */}
                  <div className="border-t border-gray-200 dark:border-dark-border pt-6">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
                      Schedule
                    </h3>
                    <div className="space-y-4">
                      {['morning', 'afternoon', 'evening'].map((period) => (
                        <div key={period} className="grid md:grid-cols-3 gap-4 p-4 bg-gray-50 dark:bg-dark-card rounded-lg">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 capitalize">
                              {period} Start
                            </label>
                            <input
                              type="time"
                              value={formData.schedule[period].startTime}
                              onChange={(e) => handleScheduleChange(period, 'startTime', e.target.value)}
                              className="input-field"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 capitalize">
                              {period} End
                            </label>
                            <input
                              type="time"
                              value={formData.schedule[period].endTime}
                              onChange={(e) => handleScheduleChange(period, 'endTime', e.target.value)}
                              className="input-field"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 capitalize">
                              Frequency (min)
                            </label>
                            <input
                              type="number"
                              value={formData.schedule[period].frequency}
                              onChange={(e) => handleScheduleChange(period, 'frequency', parseInt(e.target.value))}
                              className="input-field"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stops */}
                  <div className="border-t border-gray-200 dark:border-dark-border pt-6">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-4">
                      Stops
                    </h3>
                    
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Stop Name
                        </label>
                        <input
                          type="text"
                          value={stopForm.name}
                          onChange={(e) => setStopForm(prev => ({ ...prev, name: e.target.value }))}
                          className="input-field"
                          placeholder="e.g., Main Gate"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Location
                        </label>
                        <input
                          type="text"
                          value={stopForm.location}
                          onChange={(e) => setStopForm(prev => ({ ...prev, location: e.target.value }))}
                          className="input-field"
                          placeholder="e.g., Building A"
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddStop}
                      className="btn-secondary mb-4"
                    >
                      Add Stop
                    </button>

                    {formData.stops.length > 0 && (
                      <div className="space-y-2">
                        {formData.stops.map((stop, index) => (
                          <div key={stop.id} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-dark-card rounded-lg">
                            <div>
                              <p className="font-medium text-gray-900 dark:text-gray-100">{stop.name}</p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">{stop.location}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveStop(stop.id)}
                              className="text-red-600 hover:text-red-700 dark:text-red-400"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex justify-end space-x-4 pt-6">
                    <button type="button" onClick={handleCloseModal} className="btn-secondary">
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary">
                      {editingRoute ? 'Update Route' : 'Create Route'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminRoutes;

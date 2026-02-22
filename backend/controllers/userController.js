import { findUserById, updateUser, addSelectedRoute, removeSelectedRoute } from '../models/User.js';

export const getProfile = async (req, res) => {
  try {
    const user = await findUserById(req.user.id);

    res.json({
      success: true,
      data: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        selectedRoutes: user.selectedRoutes
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get profile'
    });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { firstName, lastName, phone } = req.body;
    const user = await updateUser(req.user.id, { firstName, lastName, phone });

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to update profile'
    });
  }
};

export const addRoute = async (req, res) => {
  try {
    const { routeId } = req.params;
    const user = await findUserById(req.user.id);

    if (user.selectedRoutes.length >= 2) {
      return res.status(400).json({
        success: false,
        message: 'You can only select up to 2 routes'
      });
    }

    if (user.selectedRoutes.some(r => r.id === routeId)) {
      return res.status(400).json({
        success: false,
        message: 'Route already selected'
      });
    }

    const updatedUser = await addSelectedRoute(req.user.id, routeId);

    res.json({
      success: true,
      message: 'Route added successfully',
      data: updatedUser.selectedRoutes
    });
  } catch (error) {
    console.error('Add route error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to add route'
    });
  }
};

export const removeRoute = async (req, res) => {
  try {
    const { routeId } = req.params;
    const updatedUser = await removeSelectedRoute(req.user.id, routeId);

    res.json({
      success: true,
      message: 'Route removed successfully',
      data: updatedUser.selectedRoutes
    });
  } catch (error) {
    console.error('Remove route error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to remove route'
    });
  }
};

export const getMySchedules = async (req, res) => {
  try {
    const user = await findUserById(req.user.id);

    res.json({
      success: true,
      data: user.selectedRoutes
    });
  } catch (error) {
    console.error('Get schedules error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to get schedules'
    });
  }
};

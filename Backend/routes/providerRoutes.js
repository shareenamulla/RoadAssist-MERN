const express = require('express');
const router = express.Router();
const {
    getAllProviders,
    getProviderById,
    getProviderDashboard,
    updateProviderProfile,
    toggleAvailability,
    getProviderRequests,
    getProviderNotifications,
    markProviderNotificationsRead
} = require('../controllers/providerController');
const {protect}=require('../middleware/authMiddleware');

//public routes
router.get('/',getAllProviders);
//private routes
router.get('/dashboard', protect, getProviderDashboard);
router.put('/profile', protect, updateProviderProfile);
router.put('/availability', protect, toggleAvailability);
router.get('/my-request', protect, getProviderRequests);
router.get('/notifications', protect, getProviderNotifications);
router.put('/notifications/read', protect, markProviderNotificationsRead);

//public routes with parameters
router.get('/:id', getProviderById);

module.exports=router;
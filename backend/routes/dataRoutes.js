import express from 'express';
import {
  getFilteredData,
  getFilterOptions,
  getAnalytics,
  getAllData,
  addNewData,
  getSummaryStats
} from '../controllers/dataController.js';

const router = express.Router();

// GET routes
router.get('/', getAllData);
router.get('/filters', getFilterOptions);
router.get('/analytics', getAnalytics);
router.get('/summary', getSummaryStats);

// POST routes
router.post('/data', addNewData);

// Legacy route (for backward compatibility)
router.get('/filtered', getFilteredData);

export default router;




























// import express from 'express';
// import {
//   getFilteredData,
//   getFilterOptions,
//   getAnalytics,
//   addNewData
// } from '../controllers/dataController.js';

// const router = express.Router();

// router.get('/', getFilteredData);
// router.get('/filters', getFilterOptions);
// router.get('/analytics', getAnalytics);
// router.post('/', addNewData);

// export default router;

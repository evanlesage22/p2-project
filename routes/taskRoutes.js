const express      = require('express');
const router       = express.Router();
const tasks        = require('../controllers/taskController');
const { requireAuth } = require('../middleware/authMiddleware');

router.get('/',                                    tasks.getIndex);
router.get('/tasks/new',      requireAuth,         tasks.getNewTask);
router.post('/tasks/new',     requireAuth,         tasks.postNewTask);
router.get('/tasks/dashboard',requireAuth,         tasks.getDashboard);
router.post('/tasks/:taskId/dismiss/:volunteerId', requireAuth, tasks.dismissVolunteer);
router.post('/tasks/:taskId/deactivate',           requireAuth, tasks.deactivateTask);

module.exports = router;

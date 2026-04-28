const Task      = require('../models/Task');
const Volunteer = require('../models/Volunteer');

exports.getStats = async (req, res) => {
  const tasks = await Task.find({ isActive: true }).lean();

  const stats = await Promise.all(tasks.map(async task => {
    const count = await Volunteer.countDocuments({ task: task._id, status: 'subscribed' });
    return { title: task.title, description: task.description, count };
  }));

  res.render('stats', { stats, session: req.session });
};

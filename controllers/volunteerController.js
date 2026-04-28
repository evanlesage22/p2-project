const Task      = require('../models/Task');
const Volunteer = require('../models/Volunteer');
const observer  = require('../observers/volunteerObserver');

exports.subscribe = async (req, res) => {
  const { identifier, taskId } = req.body;
  if (!identifier || !taskId) return res.redirect('/');

  const task = await Task.findById(taskId);
  if (!task || !task.isActive) return res.redirect('/');

  try {
    const existing = await Volunteer.findOne({ identifier: identifier.toLowerCase(), task: taskId });
    if (existing) {
      if (existing.status === 'dismissed') {
        existing.status = 'subscribed';
        await existing.save();
      }
    } else {
      await Volunteer.create({ identifier, task: taskId });
    }

    observer.notify('volunteer:subscribed', { identifier, taskTitle: task.title });
  } catch {
  }

  res.redirect(`/volunteer/subscriptions?identifier=${encodeURIComponent(identifier)}`);
};

exports.getLookup = (req, res) => {
  res.render('volunteer/lookup', { session: req.session });
};

exports.getSubscriptions = async (req, res) => {
  const { identifier } = req.query;
  if (!identifier) return res.redirect('/volunteer/lookup');

  const records = await Volunteer.find({
    identifier: identifier.toLowerCase(),
    status: 'subscribed'
  }).populate({
    path: 'task',
    match: { isActive: true },
    select: 'title description'
  }).lean();

  const subscriptions = records.filter(r => r.task !== null);

  res.render('volunteer/subscriptions', { subscriptions, identifier, session: req.session });
};

const Task      = require('../models/Task');
const Volunteer = require('../models/Volunteer');
const observer  = require('../observers/volunteerObserver');

exports.getIndex = async (req, res) => {
  const tasks = await Task.find({ isActive: true }).populate('owner', 'username').lean();
  res.render('index', { tasks, session: req.session });
};

exports.getNewTask = (req, res) => {
  res.render('tasks/new', { error: null, session: req.session });
};

exports.postNewTask = async (req, res) => {
  const { title, description } = req.body;
  try {
    await Task.create({ title, description, owner: req.session.userId });
    res.redirect('/tasks/dashboard');
  } catch {
    res.render('tasks/new', { error: 'Could not create task.', session: req.session });
  }
};

exports.getDashboard = async (req, res) => {
  const tasks = await Task.find({ owner: req.session.userId, isActive: true }).lean();
  const taskIds = tasks.map(t => t._id);
  const volunteers = await Volunteer.find({
    task: { $in: taskIds },
    status: 'subscribed'
  }).populate('task', 'title').lean();

  const volunteerMap = {};
  for (const v of volunteers) {
    const key = v.task._id.toString();
    if (!volunteerMap[key]) volunteerMap[key] = [];
    volunteerMap[key].push(v);
  }

  res.render('tasks/dashboard', { tasks, volunteerMap, session: req.session });
};

exports.dismissVolunteer = async (req, res) => {
  const vol = await Volunteer.findById(req.params.volunteerId).populate('task');
  if (!vol) return res.redirect('/tasks/dashboard');

  if (vol.task.owner.toString() !== req.session.userId) {
    return res.redirect('/tasks/dashboard');
  }

  vol.status = 'dismissed';
  await vol.save();

  observer.notify('volunteer:dismissed', {
    identifier: vol.identifier,
    taskTitle:  vol.task.title
  });

  res.redirect('/tasks/dashboard');
};

exports.deactivateTask = async (req, res) => {
  const task = await Task.findOne({ _id: req.params.taskId, owner: req.session.userId });
  if (task) {
    task.isActive = false;
    await task.save();
  }
  res.redirect('/tasks/dashboard');
};

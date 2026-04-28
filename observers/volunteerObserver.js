const { EventEmitter } = require('events');

class VolunteerObserver extends EventEmitter {
  constructor() {
    super();
    this._registerDefaultListeners();
  }

  _registerDefaultListeners() {
    this.on('volunteer:subscribed', ({ identifier, taskTitle }) => {
      console.log(`[Observer] ${identifier} subscribed to "${taskTitle}"`);
    });

    this.on('volunteer:dismissed', ({ identifier, taskTitle }) => {
      console.log(`[Observer] ${identifier} was dismissed from "${taskTitle}"`);
    });
  }

  subscribe(event, handler) {
    this.on(event, handler);
  }

  notify(event, data) {
    this.emit(event, data);
  }
}

module.exports = new VolunteerObserver();

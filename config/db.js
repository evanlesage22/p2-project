const mongoose = require('mongoose');

class Database {
  constructor() {
    if (Database._instance) {
      return Database._instance;
    }
    this.connection = null;
    Database._instance = this;
  }

  static getInstance() {
    if (!Database._instance) {
      new Database();
    }
    return Database._instance;
  }

  async connect() {
    if (this.connection) {
      return this.connection;
    }
    this.connection = await mongoose.connect(process.env.MONGODB_URI, { family: 4 });
    console.log('MongoDB connected (Singleton)');
    return this.connection;
  }
}

Database._instance = null;

module.exports = Database;

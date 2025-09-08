const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/myapi')


const db = mongoose.connection;

db.once('open', () => {
  console.log('Database connected successfully');
});




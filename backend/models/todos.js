const mongoose = require('mongoose');

const TodoSchema = new mongoose.Schema({
  text: {
    type: String,
    required: True
  }
});

module.exports = mongoose.model('Todo', TodoSchema);

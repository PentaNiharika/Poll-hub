const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  createdPolls: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Poll'
  }],
  votedPolls: [{
    poll: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Poll'
    },
    choice: String,
    votedAt: {
      type: Date,
      default: Date.now
    }
  }],
  bookmarkedPolls: [{
    poll: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Poll'
    },
    bookmarkedAt: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});

UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

UserSchema.methods.generateAuthToken = function() {
  return jwt.sign(
    { userId: this._id, username: this.username },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

module.exports = mongoose.model('User', UserSchema);
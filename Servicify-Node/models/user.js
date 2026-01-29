const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    firebaseUid: { type: String, required: true, unique: true }
});

// Remove the pre-save hook since we're hashing in the route handler
userSchema.pre('save', function(next) {
    next();
});

module.exports = mongoose.model('User', userSchema);

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    address: { type: String, default: '' },
   phoneNumber: { type: String, default: '' },
    gender: { type: Boolean, default: false },
    image: { type: String, default: '' },
    roleId: { type: String, default: '' },
    positionId: { type: String, default: '' },
  },
  { timestamps: true, collection: 'User' }
);

module.exports = mongoose.models.User || mongoose.model('User', userSchema);

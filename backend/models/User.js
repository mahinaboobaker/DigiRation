const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    required: true,
    unique: true
  },

  role: {
    type: String,
    default: "user"
  },

  otp: {
    type: String,
    default: ""
  },

  cardNumber: {
    type: String,
    default: ""
  },

  cardType: {
    type: String,
    default: "BPL"
  },

  location: {
    type: String,
    default: ""
  },

  familyMembers: {
    type: Number,
    default: 1
  }

});

module.exports = mongoose.model("User", userSchema);
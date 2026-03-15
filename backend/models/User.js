const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  name:String,
  email:String,
  password:String,

  plan:{
    type:String,
    default:"free"
  },

  resumesCreated:{
    type:Number,
    default:0
  }

});

module.exports = mongoose.model("User", userSchema);
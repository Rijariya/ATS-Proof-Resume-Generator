const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({

  userId:String,

  originalResume:String,

  optimizedResume:String,

  jobDescription:String,

  atsScore:Number,

  createdAt:{
    type:Date,
    default:Date.now
  }

});

module.exports = mongoose.model("Resume", resumeSchema);
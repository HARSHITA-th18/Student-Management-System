const mongoose = require('mongoose');
const courseSchema = new mongoose.Schema({
    courseName :{type:String,required:true},
    courseCode :{type:String,required:true,unique:true},
    description :{type:String,required:true},
    semester :{type:Number,required:true},
})
module.exports = mongoose.model("Course", courseSchema);
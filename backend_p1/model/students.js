const mongoose = require('mongoose');
const studentSchema = new mongoose.Schema({
    name: { type: String, required: true , trim:true},
    email: { type: String, required: true, unique: true,trim:true },
        password:{type:String,required:true, select: false},
    phone: { type: Number, required: true, select: false },
    DOB: { type: Date, required: true },
    gender:{type:String,
        enum:['male','female','other'],
        required:true},
    address:{type:String,required:true},    
    enrollmentNumber:{type:String,required:true,unique:true},
    department:{type:String,required:true},
    semester:{type:Number,required:true},   
    admissionDate:{type:Date,required:true},
    status:{type:String,
        enum:['active','inactive'],
        default:'active',
        required:true},

})
module.exports = mongoose.model("Student", studentSchema);
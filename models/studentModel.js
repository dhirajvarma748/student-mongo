const mongoose=require('mongoose');

const StudentSchema=new mongoose.Schema({
  name:{
    type:String,
    required:[true,'please add a name']
  },
  age:{
    type:Number,
    required:[true,'please add your age']
  },
  course:{
    type:String,
    required:[true,'please add your course']
  }
   },
 {
  timestamps: true 
});

module.exports=mongoose.model('Student',StudentSchema)
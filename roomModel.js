const mongoose = require('mongoose')
const roomSchema = new mongoose.Schema({
    num:{
        type:String,
        required:true,
        
    },
      name:{
        type:String,
        required:true,
       
    }  ,
     desc:{
        type:String,
        required:true,
       
    },
      price:{
        type:String,
        required:true,
    } ,
     type:{
        type:String,
        required:true,
    },
      amentities:{
        type:[String],
        required:true,
         default: []
    },
       availability:{
        type:String,
        required:true,
    },
       image:{
        type:String,
        required:true,
    },
})
const room = mongoose.model("room",roomSchema)
module.exports = room
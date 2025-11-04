const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    name:{
        type: String,
        require:true,
        unique:true
    },
    description:{
        type:String,
        require:true
    },
    
    price:{
        type:Number,
        require:true
    },
    image:{
        type:Array,
        require:true

    },
    category:{
        type:String,
        require:true
    },
    
subCategory:{
        type:String,
        require:true
     },
     sizes:{
        type:Array,
        require:true
     },
     bestSeller:{
        type:Boolean,
        require:true,
        default:false
     },   
    
    quantity:{
        type:Number,
        require:true
    },
    date:{
        type:Date,
        require:true,
        
 }

})

module.exports = mongoose.models.Product || mongoose.model("Product",productSchema)
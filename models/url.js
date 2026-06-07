const mongoose=require('mongoose');


const urlSChema=new mongoose.Schema ({
    shortId:{
        type:String,
        required: true,
        unique: true,
    },
    redirectURL:{
        type:String,
        required:true,
    },
    visithistory:[{
          timestamp:{type:Number}
    }],

}
,
{timestamp:true}
); 

const URL=mongoose.model('url',urlSChema);

module.exports=URL;
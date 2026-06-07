const express=require('express');
const {handleGenerateUrl,handleAnalytics}= require("../controller/url")

const router=express.Router();

 router.post('/',handleGenerateUrl);
 router.get('/analtics/:shortid',handleAnalytics);
        
 module.exports=router;
const express =require('express');
const {connectToMongodb}=require('./connect')
const URL=require('./models/url')
const router = require('./routes/url');
const urlRoutes =require("./routes/url");
const { connect } = require('mongoose');
  const app=express();
  
  const PORT=8001;

  connectToMongodb('mongodb://localhost:27017/short-url')
  .then(()=>console.log('mongodb  connected')
);

    app.use(express.json());
  app.use('/url',urlRoutes);
  app.get('./:shortid',async(req,res)=>{
      const shortid=req.params.shortid;
      const entry= await URL.findOneAndUpdate({
        shortid
      },{$push:{
        visithistory:{timestamp:Date.now(),

        }
      }})
      res.redirect(entry.redirectURL);
  })

  app.listen(PORT,()=>console.log(`server started at PORT 8001 : ${PORT}`))
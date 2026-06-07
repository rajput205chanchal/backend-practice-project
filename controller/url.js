const shortid=require("shortid");
const URL=require('../models/url')

async function handleGenerateUrl(req,res) {
    const body=req.body;
    if(!body.url) return res.status(400).json({error:'url is required'})

const shortId=shortid();
const shortID = shortid.generate();
await URL.create({
  shortId: shortID,
  redirectURL: body.url,
  visithistory:[],
});
return res.json({id:shortID});
    
}
async function handleAnalytics(req,res){
    const shortId=req.params.shortid;
    const entry=await URL.findOne({
        shortId
});
return res.json({totalclicks: entry.visithistory.length, analytics:entry.visithistory,

}) ;
} 
module.exports={
    handleGenerateUrl,
    handleAnalytics,
}
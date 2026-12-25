let id=15000;
module.exports={buildPet(req,ctx,events,next){
 req.json={id:++id,name:'QA-14',photoUrls:[],status:'available'};
 return next();
}};

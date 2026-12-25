const http=require('node:http'), fs=require('node:fs'),path=require('node:path');
const dist=require('swagger-ui-dist').getAbsoluteFSPath();
const pets=new Map([[41,{id:41,name:'Test1234',photoUrls:[],status:'sold'}],[42,{id:42,name:'Луна',photoUrls:['https://example.org/luna.png'],status:'sold',tags:[{id:14,name:'cat'}]}]]);
const param={name:'petId',in:'path',required:true,schema:{type:'integer'},example:14001};
const body={required:true,content:{'application/json':{schema:{type:'object',required:['id','name','photoUrls'],properties:{id:{type:'integer'},name:{type:'string'},photoUrls:{type:'array',items:{type:'string'}},status:{type:'string'}}},example:{id:14001,name:'Mriia-14',photoUrls:[],status:'available'}}}};
const op=(operationId,extra={})=>({operationId,summary:operationId,tags:['pet'],responses:{200:{description:'OK'},400:{description:'Invalid request'},404:{description:'Not found'}},...extra});
const spec={openapi:'3.0.3',info:{title:'Petstore • Локальний навчальний стенд',version:'1.0'},servers:[{url:'/v2'}],paths:{'/pet':{post:op('createPet',{requestBody:body}),put:op('updatePet',{requestBody:body})},'/pet/{petId}':{get:op('getPet',{parameters:[param]}),delete:op('removePet',{parameters:[param]})},'/pet/findByStatus':{get:op('byStatus',{parameters:[{name:'status',in:'query',required:true,schema:{type:'string',enum:['sold','available']}}]})}}};
const server=http.createServer(async(req,res)=>{
 const {pathname:p,searchParams:q}=new URL(req.url,'http://127.0.0.1');const m=req.method;
 const send=(code,data,type='application/json')=>{res.writeHead(code,{'Content-Type':type+'; charset=utf-8'});res.end(typeof data==='string'?data:JSON.stringify(data))};
 if(p==='/')return send(200,'<!doctype html><meta charset=utf-8><link rel=stylesheet href="/swagger-ui.css"><div id="app"></div><script src="/swagger-ui-bundle.js"></script><script>SwaggerUIBundle({url:"/spec",dom_id:"#app",validatorUrl:null,defaultModelsExpandDepth:-1})</script>','text/html');
 if(p==='/spec')return send(200,spec);
 if(['/swagger-ui.css','/swagger-ui-bundle.js'].includes(p))return send(200,fs.readFileSync(path.join(dist,p.slice(1)),'utf8'),p.endsWith('css')?'text/css':'text/javascript');
 if(p==='/v2/pet/findByStatus'&&m==='GET')return send(200,[...pets.values()].filter(x=>x.status===q.get('status')));
 if(p==='/v2/pet'&&['POST','PUT'].includes(m)){
 let raw='';for await(const chunk of req)raw+=chunk;
 let pet;try{pet=JSON.parse(raw)}catch{return send(400,{error:'Invalid JSON'})}
 if(!Number.isSafeInteger(pet?.id)||!pet.name?.trim?.()||!Array.isArray(pet.photoUrls)||!pet.photoUrls.every(s=>typeof s==='string'))return send(400,{error:'Expected id, name and photoUrls'});
 if(m==='PUT'&&!pets.has(pet.id))return send(404,{error:'Pet not found'});
 pets.set(pet.id,pet);return send(200,pet)}
 if(p.startsWith('/v2/pet/')){
 const id=Number(p.slice(8));if(!Number.isSafeInteger(id))return send(400,{error:'Integer id required'});
 if(!pets.has(id))return send(404,{error:'Pet not found'});
 if(m==='GET')return send(200,pets.get(id));
 if(m==='DELETE'){pets.delete(id);return send(200,{deleted:id})}}
 send(404,{error:'Not found'})
});
server.listen(Number(process.env.LOCAL_PORT||43114),'127.0.0.1',()=>console.log('Swagger UI http://127.0.0.1:43114/'));module.exports=server;


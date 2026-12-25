const server=require('./server');
const {spawn}=require('node:child_process'),fs=require('node:fs');
const report=async label=>new Promise((resolve,reject)=>{
 const f=fs.openSync(label+'.log','w');
 const args=['node_modules/artillery/bin/run','run','--output',label+'.json'];
 if(label==='stress')args.push('-e','stress');
 args.push('load-test.yml');
 const child=spawn(process.execPath,args,{env:{...process.env,ARTILLERY_DISABLE_TELEMETRY:'true',NO_COLOR:'1'},stdio:['ignore',f,f]});
 child.on('exit',code=>{fs.closeSync(f);if(code)return reject(Error('check '+label+'.log'));const a=JSON.parse(fs.readFileSync(label+'.json')).aggregate;console.log(label,a.counters,a.summaries['http.response_time']);if(a.counters['http.codes.200']!==a.counters['http.requests'])return reject(Error('check status'));resolve()})
});
(async()=>{try{await report('warm');await report('stress')}finally{server.close()}})();

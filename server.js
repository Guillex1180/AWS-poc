const http=require('http'),fs=require('fs'),path=require('path');
const files={'/':'index.html','/index.html':'index.html','/app.js':'app.js','/data.js':'data.js'};
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8'};
http.createServer((req,res)=>{
 const name=files[new URL(req.url,'http://x').pathname];
 res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'");
 res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Frame-Options','DENY');
 res.setHeader('Referrer-Policy','no-referrer');res.setHeader('Permissions-Policy','camera=(), microphone=(), geolocation=()');
 res.setHeader('Cache-Control','no-store');
 if(!name){res.writeHead(404);return res.end('No encontrado')}
 res.writeHead(200,{'Content-Type':types[path.extname(name)]});
 fs.createReadStream(path.join(__dirname,name)).pipe(res);
}).listen(process.env.PORT||3000,()=>console.log('AWS POC lista'));

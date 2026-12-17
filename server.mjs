import http from'node:http';import{readFile}from'node:fs/promises';import path from'node:path';import{fileURLToPath}from'node:url';import{apiReply}from'./assets/demo-api.mjs';
const root=path.dirname(fileURLToPath(import.meta.url)),port=Number(process.env.PORT||8796);
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.txt':'text/plain','.css':'text/css','.zip':'application/zip','.md':'text/plain'};
http.createServer(async(req,res)=>{try{const url=new URL(req.url,'http://localhost'),method=req.method;res.setHeader('X-Content-Type-Options','nosniff');
 if(url.pathname.endsWith('/api/demo.php')){
  let text='';for await(const chunk of req){text+=chunk;if(Buffer.byteLength(text)>8192){res.writeHead(413,{'Content-Type':'application/json'});res.end('{"error":"Body too large"}');return;}}
  const answer=apiReply(url,method,new Headers(req.headers),text,JSON.parse(await readFile(path.join(root,'samples/products.json'),'utf8')));if(answer.delay)await new Promise(r=>setTimeout(r,answer.delay));res.writeHead(answer.status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(method==='HEAD'||answer.status===204?'':JSON.stringify(answer.data));return;
 }
 if(!['GET','HEAD'].includes(method)){res.writeHead(405);res.end('Read-only static files');return;}
 let name=decodeURIComponent(url.pathname);if(name.endsWith('/'))name+='index.html';const filename=path.resolve(root,'.'+name);if(!filename.startsWith(root+path.sep)){res.writeHead(403);res.end('Forbidden');return;}
 const data=await readFile(filename);res.writeHead(200,{'Content-Type':mime[path.extname(filename)]||'application/octet-stream','Content-Length':data.length,'Cache-Control':'no-store'});res.end(method==='HEAD'?'':data);
 }catch{res.writeHead(404,{'Content-Type':'text/html'});res.end('<h1>Not found</h1>');}
}).listen(port,'127.0.0.1',()=>console.log(`JSON & Fetch Workshop: http://localhost:${port}/`));

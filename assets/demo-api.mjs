// Stateless training API contract, shared by Node server and controlled test fixtures.
export function apiReply(url,method,headers,body,products){
 const mode=url.searchParams.get('mode'),reply=(status,data,delay=0)=>({status,data,delay});
 if(!['GET','HEAD','POST'].includes(method))return reply(405,{error:'Method not allowed'});
 if(mode==='echo'||mode==='validate'){
  if(method!=='POST')return reply(405,{error:'Use POST'});
  if(!(headers.get('content-type')||'').toLowerCase().startsWith('application/json'))return reply(415,{error:'Use application/json'});
  let data;try{data=JSON.parse(body);}catch{return reply(400,{error:'Invalid JSON'});}
  if(!data||typeof data!=='object'||Array.isArray(data))return reply(422,{error:'Use a JSON object'});
  if(mode==='validate')return Number.isInteger(data.quantity)&&data.quantity>=1&&data.quantity<=20?reply(200,{valid:true}):reply(422,{error:'quantity must be an integer from 1 to 20'});
  return reply(200,{method,received:data});
 }
 if(method==='POST')return reply(405,{error:'This route uses GET'});
 if(mode==='search'){const q=(url.searchParams.get('q')||'').trim().toLowerCase();return reply(200,{items:products.filter(p=>p.title.toLowerCase().includes(q))});}
 if(mode==='page'){const page=Number(url.searchParams.get('page')||1),size=Number(url.searchParams.get('size')||2);if(!Number.isInteger(page)||page<1||page>100||!Number.isInteger(size)||size<1||size>10)return reply(400,{error:'Use page 1–100 and size 1–10'});return reply(200,{items:products.slice((page-1)*size,page*size),total:products.length,nextPage:page*size<products.length?page+1:null});}
 if(mode==='retry'){const attempt=Number(url.searchParams.get('attempt'));return attempt>=2?reply(200,{message:'Recovered on attempt 2'}):reply(503,{error:'Temporary training failure'});}
 if(mode==='delay')return reply(200,{message:'Delayed response'},Math.min(250,Math.max(0,Number(url.searchParams.get('ms'))||0)));
 if(mode==='status'){const code=Number(url.searchParams.get('code'));if(![200,204,400,404,422,429,500,503].includes(code))return reply(400,{error:'Unsupported training status'});return reply(code,code===204?null:{message:'Training status '+code});}
 return reply(400,{error:'Choose a documented demo mode'});
}

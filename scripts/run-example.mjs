import{readFile}from'node:fs/promises';import{safeValue}from'../assets/runtime.mjs';
const id=String(Number(process.argv[2]||1)),starter=process.argv.includes('--starter'),index=JSON.parse(await readFile(new URL('../examples/index.json',import.meta.url),'utf8'));
if(!index[id])throw Error('Choose exercise 1–50.');const dir='../examples/'+index[id]+'/',input=JSON.parse(await readFile(new URL(dir+'input.json',import.meta.url),'utf8'));
const base=process.env.LAB_BASE_URL||'http://localhost:8796/',nativeFetch=globalThis.fetch;
globalThis.fetch=(info,init)=>nativeFetch(info instanceof Request?info:new URL(String(info),base),init);
try{const{exercise}=await import(new URL(dir+(starter?'starter':'solution')+'.mjs',import.meta.url));console.log(JSON.stringify(safeValue(await exercise(input)),null,2));}catch(error){console.error(error.name+': '+error.message);process.exitCode=1;}finally{globalThis.fetch=nativeFetch;}
